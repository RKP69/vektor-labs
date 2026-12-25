import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SITE_CONFIG } from "@/config/company";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070709",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
  description:
    "Futuristic enterprise technology studio website featuring interactive 3D WebGL design, dark-obsidian analytics UI, AI systems, cloud engineering, and secure consultation enquiry handling.",
  keywords: [
    "enterprise technology studio",
    "AI systems engineering",
    "cloud platform architecture",
    "interactive 3D web design",
    "Next.js",
    "Three.js",
  ],
  openGraph: {
    type: "website",
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    description:
      "Precision digital systems, interactive 3D WebGL experiences, and enterprise command dashboards.",
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: "/images/about-studio.jpg",
        width: 1200,
        height: 675,
        alt: "Vektor Labs dark architectural studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    description:
      "Futuristic 3D business website built with Next.js, Tailwind CSS, TypeScript, and Three.js.",
    images: ["/images/about-studio.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
    description: SITE_CONFIG.tagline,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-obsidian-950 font-sans text-zinc-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
