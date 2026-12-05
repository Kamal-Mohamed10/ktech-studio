import Image from "next/image";
import Link from "next/link";
import type { Photo as PhotoType } from "@/lib/site";
import { Icon } from "./Icon";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

/* -------------------------------------------------------------- Buttons */

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark" | "link";
  size?: "md" | "lg";
  className?: string;
  arrow?: boolean;
};

const variants = {
  // white pill on dark backgrounds
  primary: "bg-paper text-canvas hover:bg-white",
  // outline on dark backgrounds
  secondary: "border border-line text-paper hover:border-paper/60 hover:bg-paper/[0.06]",
  // black pill on light backgrounds
  dark: "bg-canvas text-paper hover:bg-black",
  link: "text-current",
};

const sizes = {
  md: "h-11 pl-5 pr-2 text-sm",
  lg: "h-13 pl-6 pr-2 text-[15px]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  arrow = true,
}: ButtonProps) {
  const isExternal = href.startsWith("mailto:") || href.startsWith("http");
  const isLink = variant === "link";
  const classes = isLink
    ? `group inline-flex items-center gap-2 text-sm font-medium ${className}`
    : `group inline-flex items-center justify-center gap-3 rounded-full font-medium transition-colors duration-300 ${variants[variant]} ${sizes[size]} ${arrow ? "" : "!pr-5"} ${className}`;

  const arrowEl = arrow ? (
    isLink ? (
      <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    ) : (
      <span
        className={`flex items-center justify-center rounded-full transition-transform duration-300 group-hover:-rotate-45 ${
          size === "lg" ? "h-9 w-9" : "h-7 w-7"
        } ${variant === "primary" ? "bg-canvas text-paper" : variant === "dark" ? "bg-paper text-canvas" : "bg-paper/10 text-paper"}`}
      >
        <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
      </span>
    )
  ) : null;

  const content = (
    <>
      <span className={isLink ? "link-draw" : ""}>{children}</span>
      {arrowEl}
    </>
  );

  return isExternal ? (
    <a href={href} className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

/* ---------------------------------------------------------- Typography */

/** “(01) — Services” style label used to open sections. */
export function SectionLabel({
  index,
  children,
  className = "",
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`label flex items-center gap-3 opacity-70 ${className}`}>
      {index && <span>({index})</span>}
      <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  align = "left",
  as: Tag = "h2",
  id,
}: {
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  id?: string;
}) {
  const center = align === "center";
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center [&_p.label]:justify-center" : ""}`}>
      {eyebrow && <SectionLabel index={index}>{eyebrow}</SectionLabel>}
      <Tag
        id={id}
        className={`mt-6 ${
          Tag === "h1"
            ? "text-[2.75rem] leading-[0.98] sm:text-7xl lg:text-[5.5rem]"
            : "text-4xl leading-[1.02] sm:text-5xl lg:text-6xl"
        }`}
      >
        {title}
      </Tag>
      {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed opacity-70">{intro}</p>}
    </div>
  );
}

export function Section({
  children,
  className = "",
  id,
  labelledBy,
  tone = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
  tone?: "dark" | "light";
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-24 sm:py-32 ${tone === "light" ? "bg-paper text-canvas [color-scheme:light]" : ""} ${className}`}
    >
      {children}
    </section>
  );
}

/* --------------------------------------------------------------- Photos */

/** Black-and-white photograph with a consistent treatment. */
export function Photo({
  photo,
  className = "",
  imgClassName = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: {
  photo: PhotoType;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} overflow-hidden bg-panel ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`photo object-cover ${imgClassName}`}
      />
    </div>
  );
}

/* ----------------------------------------------------------- Page hero */

/** Top-of-page hero used by every page except Home. */
export function PageHero({
  index,
  eyebrow,
  title,
  intro,
  photo,
  children,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  photo?: PhotoType;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <Container className="relative pt-36 pb-16 sm:pt-44 sm:pb-24">
        <div className={`grid gap-12 ${photo ? "lg:grid-cols-[1.35fr_1fr] lg:items-end" : ""}`}>
          <div>
            <div className="animate-rise">
              <SectionHeading as="h1" index={index} eyebrow={eyebrow} title={title} />
            </div>
            <p className="animate-rise delay-2 mt-8 max-w-xl text-lg leading-relaxed text-muted">{intro}</p>
            {children && <div className="animate-rise delay-3 mt-10">{children}</div>}
          </div>
          {photo && (
            <div className="animate-rise delay-2 relative hidden lg:block">
              <Photo photo={photo} priority className="aspect-[4/5] rounded-[var(--radius-card)]" sizes="40vw" />
              <div className="glass-dark absolute -bottom-5 -left-5 rounded-2xl px-5 py-4">
                <p className="label text-muted">KTech Studio</p>
                <p className="mt-1 font-serif text-2xl italic">Build smarter.</p>
              </div>
            </div>
          )}
        </div>
      </Container>
    </header>
  );
}

export function CheckList({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`divide-y divide-current/10 border-y border-current/10 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-3 py-3">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60" aria-hidden="true" />
          <span className="opacity-80">{item}</span>
        </li>
      ))}
    </ul>
  );
}
