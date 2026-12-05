import Link from "next/link";
import { processSteps, services, type Plan } from "@/lib/site";
import { Icon, IconTile } from "./Icon";
import { ButtonLink, CheckList, Container } from "./ui";

/* ---------------------------------------------------------------- CTA */

export function CtaBanner({
  title = "Ready to build something that works for your business?",
  body = "Tell us what you need. We'll reply with honest recommendations and a clear quote — no pressure and no obligation.",
  primary = { href: "/contact", label: "Start a Project" },
  secondary = { href: "/pricing", label: "See Pricing" },
}: {
  title?: string;
  body?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string } | null;
}) {
  return (
    <section aria-labelledby="cta-heading" className="py-20 sm:py-24">
      <Container>
        <div className="reveal relative overflow-hidden rounded-[2rem] border border-sky/20 bg-gradient-to-br from-brand/30 via-navy-800 to-navy-900 px-6 py-14 text-center sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-sky/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 id="cta-heading" className="text-3xl font-semibold leading-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg text-ink-muted">{body}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href={primary.href} size="lg" arrow>
                {primary.label}
              </ButtonLink>
              {secondary && (
                <ButtonLink href={secondary.href} size="lg" variant="secondary">
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ----------------------------------------------------------- Services */

export function ServiceCards({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {services.map((s) => (
        <article key={s.id} className="surface surface-hover reveal flex flex-col p-7">
          <IconTile name={s.icon} />
          <H className="mt-6 text-xl font-semibold">{s.title}</H>
          <p className="mt-3 leading-relaxed text-ink-muted">{s.summary}</p>
          <CheckList items={s.items} className="mt-6 text-sm" />
          <div className="mt-auto pt-7">
            <Link
              href={`/services#${s.id}`}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-sky hover:text-ink"
            >
              Learn more<span className="sr-only"> about {s.title}</span>
              <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------ Process */

export function ProcessSteps() {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((step, i) => (
        <li key={step.title} className="surface reveal relative p-7">
          <div className="flex items-center justify-between">
            <IconTile name={step.icon} />
            <span className="font-display text-sm font-semibold text-ink-subtle" aria-hidden="true">
              0{i + 1}
            </span>
          </div>
          <h3 className="mt-6 text-xl font-semibold">
            <span className="sr-only">Step {i + 1}: </span>
            {step.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------ Pricing */

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={`reveal relative flex flex-col rounded-[var(--radius-card)] p-7 ${
        plan.featured
          ? "border border-sky/50 bg-gradient-to-b from-brand/25 to-navy-800 shadow-[0_30px_60px_-30px_rgb(37_99_235/0.7)]"
          : "surface"
      }`}
      aria-labelledby={`plan-${plan.id}`}
    >
      {plan.featured && (
        <p className="absolute -top-3 left-7 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
          Most popular
        </p>
      )}
      <h3 id={`plan-${plan.id}`} className="text-lg font-semibold">
        {plan.name}
      </h3>
      <p className="mt-2 text-sm text-ink-muted">{plan.blurb}</p>
      <p className="mt-6 flex items-baseline gap-1.5">
        <span className="text-xs font-medium uppercase tracking-wider text-ink-subtle">From</span>
        <span className="font-display text-4xl font-semibold text-ink">{plan.price}</span>
        {plan.cadence && <span className="text-ink-muted">{plan.cadence}</span>}
      </p>
      <CheckList items={plan.features} className="mt-6 text-sm" />
      <div className="mt-auto pt-8">
        <ButtonLink
          href={`/contact?interest=${plan.id === "growth" ? "growth-package" : plan.id}`}
          variant={plan.featured ? "primary" : "secondary"}
          className="w-full"
        >
          Choose {plan.name.replace("KTech ", "")}
          <span className="sr-only"> package</span>
        </ButtonLink>
      </div>
    </article>
  );
}
