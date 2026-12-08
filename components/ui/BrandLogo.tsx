import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  inverted?: boolean;
}

export function BrandLogo({ className, inverted = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand",
        inverted ? "text-white" : "text-ink",
        className
      )}
      aria-label={`${siteConfig.company.name} home`}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M4 7.5L19.5 4L14.5 28L4 7.5Z"
          className={inverted ? "fill-white" : "fill-brand"}
        />
        <path
          d="M18 11.5L28 15L14.5 28L18 11.5Z"
          className="fill-accent"
        />
        <path
          d="M14 14L23.5 8.5L18.5 18.5L14 14Z"
          className={inverted ? "fill-brand-soft" : "fill-brand-dark"}
          opacity="0.9"
        />
      </svg>
      <span className="text-xl tracking-tight">{siteConfig.company.name}</span>
    </Link>
  );
}
