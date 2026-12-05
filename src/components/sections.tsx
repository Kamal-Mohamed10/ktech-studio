import Link from "next/link";
import { photos, processSteps, services, type Photo as PhotoType, type Plan } from "@/lib/site";
import { Icon } from "./Icon";
import { ButtonLink, CheckList, Photo } from "./ui";

/* ---------------------------------------------------------------- CTA */

export function CtaBanner({
  title = (
    <>
      Ready to build something <em>worth visiting?</em>
    </>
  ),
  body = "Tell us what you need. We'll reply with honest recommendations and a clear quote — no pressure and no obligation.",
  primary = { href: "/contact", label: "Start a Project" },
  secondary = { href: "/pricing", label: "See Pricing" },
  photo = photos.studio,
}: {
  title?: React.ReactNode;
  body?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string } | null;
  photo?: PhotoType;
}) {
  return (
    <section aria-labelledby="cta-heading" className="px-3 py-3 sm:px-6 lg:px-10">
      <div className="relative mx-auto max-w-[84rem] overflow-hidden rounded-[2rem]">
        <Photo photo={photo} className="absolute inset-0" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/60 to-canvas/10" aria-hidden="true" />
        <div className="relative grid gap-10 px-6 pb-8 pt-40 sm:px-12 sm:pb-12 sm:pt-56 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 id="cta-heading" className="reveal text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
            {title}
          </h2>
          <div className="reveal glass-dark rounded-3xl p-6 sm:p-8">
            <p className="leading-relaxed text-paper/80">{body}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ButtonLink href={primary.href} size="lg">
                {primary.label}
              </ButtonLink>
              {secondary && (
                <ButtonLink href={secondary.href} size="lg" variant="secondary" arrow={false}>
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- Capabilities */

/** Static list of what the studio builds — a quiet, scannable strip. */
export function Capabilities({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={className}>
      <h3 className="sr-only">What we build</h3>
      <ul className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-6">
        {items.map((item, i) => (
          <li key={item} className="flex flex-col justify-between gap-6 border-b border-r border-line p-5">
            <span className="label text-faint" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-lg tracking-[-0.02em]">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ----------------------------------------------------------- Services */

/** Large editorial rows — one per service — each with its own photograph. */
export function ServiceRows({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ul className="border-t border-line">
      {services.map((s, i) => (
        <li key={s.id} className="reveal border-b border-line">
          <Link
            href={`/services#${s.id}`}
            className="group grid gap-6 py-10 sm:py-12 md:grid-cols-[4rem_1fr_15rem] md:items-center md:gap-8 lg:grid-cols-[6rem_1fr_19rem] lg:gap-12"
          >
            <span className="label text-faint">(0{i + 1})</span>
            <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
              <H className="text-4xl leading-none tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-2 sm:text-5xl">
                {s.title.split(" ").slice(0, -1).join(" ")} <em>{s.title.split(" ").slice(-1)}</em>
              </H>
              <p className="max-w-md leading-relaxed text-muted">{s.summary}</p>
            </div>
            <div className="relative">
              <Photo
                photo={s.photo}
                className="aspect-[4/3] rounded-2xl"
                imgClassName="photo-hover"
                sizes="(min-width: 1024px) 19rem, (min-width: 768px) 15rem, 100vw"
              />
              <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-paper text-canvas transition-transform duration-500 group-hover:-rotate-45">
                <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
                <span className="sr-only">Learn more about {s.title}</span>
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------ Process */

export function ProcessSteps({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-current/10 bg-current/10 sm:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((step, i) => (
        <li
          key={step.title}
          className={`reveal flex min-h-[19rem] flex-col p-7 sm:p-8 ${tone === "light" ? "bg-paper" : "bg-canvas"}`}
        >
          <div className="flex items-start justify-between">
            <span className="font-serif text-6xl italic leading-none opacity-90" aria-hidden="true">
              0{i + 1}
            </span>
            <Icon name={step.icon} className="h-5 w-5 opacity-50" />
          </div>
          <h3 className="mt-auto pt-10 text-2xl tracking-[-0.03em]">
            <span className="sr-only">Step {i + 1}: </span>
            {step.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed opacity-65">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------ Pricing */

export function PlanCard({ plan }: { plan: Plan }) {
  const featured = plan.featured;
  return (
    <article
      className={`reveal relative flex flex-col rounded-[var(--radius-card)] p-7 sm:p-8 ${
        featured ? "bg-paper text-canvas [color-scheme:light]" : "glass"
      }`}
      aria-labelledby={`plan-${plan.id}`}
    >
      <div className="flex items-center justify-between">
        <h3 id={`plan-${plan.id}`} className="text-xl tracking-[-0.03em]">
          {plan.name.replace("KTech ", "")}
        </h3>
        {featured && (
          <p className="label rounded-full border border-canvas/20 px-3 py-1.5">Most popular</p>
        )}
      </div>
      <p className="mt-2 text-sm opacity-65">{plan.blurb}</p>
      <p className="mt-10 flex items-baseline gap-2">
        <span className="label opacity-60">From</span>
        <span className="text-6xl tracking-[-0.05em]">{plan.price}</span>
        {plan.cadence && <span className="opacity-60">{plan.cadence}</span>}
      </p>
      <CheckList items={plan.features} className="mt-8 text-sm" />
      <div className="mt-auto pt-9">
        <ButtonLink
          href={`/contact?interest=${plan.id === "growth" ? "growth-package" : plan.id}`}
          variant={featured ? "dark" : "primary"}
          className="w-full justify-between"
        >
          Choose {plan.name.replace("KTech ", "")}
          <span className="sr-only"> package</span>
        </ButtonLink>
      </div>
    </article>
  );
}
