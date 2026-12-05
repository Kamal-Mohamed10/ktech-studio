import Link from "next/link";

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8" fill="currentColor" />
      <path
        d="M11 8.5v15M11 16.5l7.5-8M13.8 13.6 19.5 23.5"
        stroke="var(--color-canvas, #0A0A0A)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="23" cy="10" r="1.9" fill="var(--color-canvas, #0A0A0A)" />
    </svg>
  );
}

export function Logo({ onClick, className = "" }: { onClick?: () => void; className?: string }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`flex items-center gap-2.5 text-[17px] font-medium tracking-[-0.03em] text-paper ${className}`}
    >
      <LogoMark />
      <span>
        KTech <span className="font-serif text-[19px] font-normal italic tracking-normal">Studio</span>
      </span>
      <span className="sr-only"> — home</span>
    </Link>
  );
}
