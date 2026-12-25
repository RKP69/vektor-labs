import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-7 w-7", className)}
      aria-hidden="true"
    >
      <path d="M5 7L16 16L5 25V7Z" fill="currentColor" fillOpacity="0.96" />
      <path d="M27 7L16 16L27 25V7Z" fill="currentColor" fillOpacity="0.58" />
      <path d="M16 16L11.5 11.5L16 6L20.5 11.5L16 16Z" fill="#639bff" />
      <circle cx="16" cy="16" r="2.2" fill="#070709" />
    </svg>
  );
}
