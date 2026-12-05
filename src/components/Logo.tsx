import Link from "next/link";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="kt-mark" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#60A5FA" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#kt-mark)" />
      <path
        d="M10 8.5v15M10 16.5l7.5-8M12.8 13.6 18.5 23.5"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="22.5" cy="10" r="2" fill="#EAF1FF" />
    </svg>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-ink"
    >
      <LogoMark />
      <span>
        KTech <span className="text-sky">Studio</span>
      </span>
      <span className="sr-only"> — home</span>
    </Link>
  );
}
