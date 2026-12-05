import Link from "next/link";
import { Icon } from "./Icon";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
  arrow?: boolean;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-offset-4";

const variants = {
  primary:
    "bg-brand text-white shadow-[0_10px_30px_-10px_rgb(37_99_235/0.8)] hover:bg-brand-strong hover:shadow-[0_14px_36px_-10px_rgb(37_99_235/0.95)]",
  secondary:
    "border border-sky/30 bg-white/[0.03] text-ink hover:border-sky/60 hover:bg-white/[0.07]",
  ghost: "text-sky hover:text-ink",
};

const sizes = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  arrow = false,
}: ButtonProps) {
  const isExternal = href.startsWith("mailto:") || href.startsWith("http");
  const classes = `${base} ${variants[variant]} ${variant === "ghost" ? "px-0 py-1 text-sm" : sizes[size]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && (
        <Icon
          name="arrow"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (isExternal) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  const center = align === "center";
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="eyebrow">
          <span className="h-px w-6 bg-sky/60" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Tag
        className={`mt-4 font-semibold ${
          Tag === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl"
        } leading-[1.1]`}
      >
        {title}
      </Tag>
      {intro && <p className="mt-5 text-lg leading-relaxed text-ink-muted">{intro}</p>}
    </div>
  );
}

export function Section({
  children,
  className = "",
  id,
  labelledBy,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-20 sm:py-28 ${className}`}>
      {children}
    </section>
  );
}

/** Top-of-page hero used by every page except Home. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-sky/10">
      <div className="glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="animate-rise">
          <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
        </div>
        {children && <div className="animate-rise delay-2 mt-8">{children}</div>}
      </Container>
    </header>
  );
}

export function CheckList({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-ink-muted">
          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/20 text-sky">
            <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
