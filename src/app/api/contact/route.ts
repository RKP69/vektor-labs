import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { contactSchema } from "@/lib/validation";
import { sanitizeText } from "@/lib/utils";

export const runtime = "nodejs";

// Simple in-memory sliding-window rate limiter (5 requests / 10 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map<string, number[]>();

function getClientKey(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip")?.trim() || "local-client";
}

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(clientKey) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(clientKey, timestamps);
  // Prevent unbounded map growth in long-running processes
  if (rateBuckets.size > 1000) {
    for (const [key, list] of rateBuckets.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, fresh);
    }
  }
  return false;
}

function isAllowedOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // allow direct server-side / curl tests
  const host = req.headers.get("host");
  if (!host) return false;
  try {
    const parsed = new URL(origin);
    return parsed.host === host;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!isAllowedOrigin(req)) {
      return NextResponse.json(
        { ok: false, error: "Request origin is not permitted." },
        { status: 403 }
      );
    }

    const clientKey = getClientKey(req);
    if (isRateLimited(clientKey)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiries submitted recently. Please wait a few minutes before trying again.",
        },
        { status: 429 }
      );
    }

    const contentType = req.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { ok: false, error: "Unsupported content type. Expected JSON." },
        { status: 415 }
      );
    }

    const rawBody = await req.json().catch(() => null);
    if (!rawBody || typeof rawBody !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // Silent honeypot drop for bots
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: `VKT-${randomUUID().slice(0, 8).toUpperCase()}`,
        receivedAt: new Date().toISOString(),
        persisted: false,
      });
    }

    const referenceId = `VKT-${randomUUID().slice(0, 8).toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const record = {
      referenceId,
      receivedAt,
      fullName: sanitizeText(parsed.data.fullName, 100),
      email: sanitizeText(parsed.data.email, 160),
      company: sanitizeText(parsed.data.company || "", 120),
      service: sanitizeText(parsed.data.service, 100),
      budget: sanitizeText(parsed.data.budget, 80),
      consultationType: sanitizeText(parsed.data.consultationType, 80),
      preferredDate: sanitizeText(parsed.data.preferredDate || "", 40),
      message: sanitizeText(parsed.data.message, 2500),
      consent: true,
    };

    let persisted = false;
    const shouldLog = process.env.CONTACT_LOG_ENABLED !== "false";
    if (shouldLog) {
      try {
        const dataDir = path.join(process.cwd(), "data");
        const logPath = path.join(dataDir, "enquiries.json");
        await mkdir(dataDir, { recursive: true });
        let existing: unknown[] = [];
        try {
          const content = await readFile(logPath, "utf8");
          const parsedLog = JSON.parse(content);
          if (Array.isArray(parsedLog)) existing = parsedLog;
        } catch {
          existing = [];
        }
        existing.push(record);
        await writeFile(logPath, JSON.stringify(existing, null, 2), "utf8");
        persisted = true;
      } catch (err) {
        // Read-only serverless filesystems gracefully fall back without breaking UX
        console.warn("Contact enquiry local persistence skipped:", err);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt,
        persisted,
        summary: {
          service: record.service,
          consultationType: record.consultationType,
          preferredDate: record.preferredDate || "Next available slot",
        },
        message:
          "Enquiry validated and logged securely. Connect RESEND_API_KEY in .env to enable automated email dispatch.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your request right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
