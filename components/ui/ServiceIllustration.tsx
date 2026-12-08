import type { ServiceIconKey } from "@/lib/site-config";

export function StarburstAccent({
  className = "h-7 w-7 text-accent",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 2V30M4.5 9.5L27.5 22.5M27.5 9.5L4.5 22.5M7 4.5L25 27.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ServiceIllustration({ iconKey }: { iconKey: ServiceIconKey }) {
  switch (iconKey) {
    case "seo":
      return (
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="20" y="16" width="48" height="62" rx="6" fill="#FFFFFF" />
          <rect x="14" y="24" width="10" height="6" rx="3" fill="#D9531E" />
          <rect x="14" y="36" width="10" height="6" rx="3" fill="#D9531E" />
          <rect x="14" y="48" width="10" height="6" rx="3" fill="#D9531E" />
          <rect x="14" y="60" width="10" height="6" rx="3" fill="#D9531E" />
          <text
            x="33"
            y="40"
            fill="#141A18"
            fontSize="13"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            SEO
          </text>
          <rect x="30" y="48" width="28" height="4" rx="2" fill="#1F5D4A" />
          <rect x="30" y="56" width="22" height="4" rx="2" fill="#8EA29B" />
          <rect x="30" y="64" width="26" height="4" rx="2" fill="#8EA29B" />
          <path
            d="M72 34L80 38L68 64L59 68L60 58L72 34Z"
            fill="#1F5D4A"
          />
          <path d="M72 34L80 38L77 44L69 40L72 34Z" fill="#D9531E" />
        </svg>
      );
    case "ppc":
      return (
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="14" y="18" width="68" height="48" rx="8" fill="#D9531E" />
          <rect x="20" y="24" width="56" height="36" rx="4" fill="#FFFFFF" />
          <rect x="42" y="66" width="12" height="8" fill="#1F5D4A" />
          <rect x="30" y="74" width="36" height="4" rx="2" fill="#141A18" />
          <rect x="26" y="30" width="26" height="4" rx="2" fill="#1F5D4A" />
          <rect x="26" y="38" width="40" height="3" rx="1.5" fill="#8EA29B" />
          <rect x="26" y="45" width="32" height="3" rx="1.5" fill="#8EA29B" />
          <circle cx="62" cy="48" r="7" fill="#1F5D4A" />
          <path
            d="M59 48L61.5 50.5L65.5 46"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "social":
      return (
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="14" y="18" width="62" height="50" rx="6" fill="#FFFFFF" />
          <path
            d="M14 24C14 20.6863 16.6863 18 20 18H70C73.3137 18 76 20.6863 76 24V29H14V24Z"
            fill="#1F5D4A"
          />
          <circle cx="22" cy="23.5" r="2" fill="#FFFFFF" />
          <circle cx="29" cy="23.5" r="2" fill="#FFFFFF" />
          <circle cx="36" cy="23.5" r="2" fill="#FFFFFF" />
          <rect x="22" y="36" width="18" height="4" rx="2" fill="#8EA29B" />
          <rect x="22" y="44" width="12" height="4" rx="2" fill="#8EA29B" />
          <circle
            cx="50"
            cy="50"
            r="16"
            fill="#FCEEE8"
            stroke="#D9531E"
            strokeWidth="4"
          />
          <path
            d="M62 62L75 75"
            stroke="#141A18"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <text
            x="41"
            y="54"
            fill="#D9531E"
            fontSize="11"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            ADS
          </text>
        </svg>
      );
    case "web":
      return (
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="16" y="18" width="64" height="58" rx="8" fill="#FFFFFF" />
          <path
            d="M16 26C16 21.5817 19.5817 18 24 18H72C76.4183 18 80 21.5817 80 26V31H16V26Z"
            fill="#D9531E"
          />
          <circle cx="25" cy="24.5" r="2" fill="#FFFFFF" />
          <circle cx="32" cy="24.5" r="2" fill="#FFFFFF" />
          <circle cx="39" cy="24.5" r="2" fill="#FFFFFF" />
          <rect x="24" y="38" width="14" height="12" rx="3" fill="#1F5D4A" />
          <rect x="42" y="38" width="14" height="4" rx="2" fill="#8EA29B" />
          <rect x="42" y="45" width="10" height="4" rx="2" fill="#C4CECA" />
          <rect x="60" y="38" width="12" height="12" rx="3" fill="#141A18" />
          <rect x="24" y="55" width="14" height="12" rx="3" fill="#D9531E" />
          <rect x="42" y="55" width="14" height="12" rx="3" fill="#1F5D4A" />
          <rect x="60" y="55" width="12" height="4" rx="2" fill="#8EA29B" />
          <rect x="60" y="62" width="9" height="4" rx="2" fill="#C4CECA" />
        </svg>
      );
    case "content":
      return (
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="18" y="18" width="60" height="60" rx="8" fill="#FFFFFF" />
          <rect x="28" y="28" width="40" height="6" rx="3" fill="#1F5D4A" />
          <rect x="28" y="40" width="34" height="4" rx="2" fill="#8EA29B" />
          <rect x="28" y="48" width="38" height="4" rx="2" fill="#8EA29B" />
          <rect x="28" y="56" width="26" height="4" rx="2" fill="#D9531E" />
        </svg>
      );
    case "analytics":
    case "email":
    default:
      return (
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="16" y="20" width="64" height="56" rx="8" fill="#FFFFFF" />
          <rect x="26" y="50" width="10" height="16" rx="3" fill="#8EA29B" />
          <rect x="43" y="40" width="10" height="26" rx="3" fill="#1F5D4A" />
          <rect x="60" y="30" width="10" height="36" rx="3" fill="#D9531E" />
        </svg>
      );
  }
}
