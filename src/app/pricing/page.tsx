import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { CtaBanner, PlanCard } from "@/components/sections";
import { ButtonLink, CheckList, Container, PageHero, Section, SectionHeading } from "@/components/ui";
import { carePlan, plans, pricingNote } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing — Website Packages from $350",
  description:
    "Transparent starting prices for small-business websites: KTech Launch from $350, KTech Business from $750, KTech Growth from $1,250, and Website Care at $99/month.",
  alternates: { canonical: "/pricing" },
};

const faqs = [
  {
    q: "Are these final prices?",
    a: "They're starting prices for typical projects. After we discuss your needs, we confirm the scope and final price in writing before any work begins.",
  },
  {
    q: "What isn't included?",
    a: "Domain names, hosting, paid third-party tools or integrations, and work outside the agreed scope may be charged separately. We'll always tell you about these costs upfront.",
  },
  {
    q: "What counts as a revision round?",
    a: "A revision round is one consolidated set of feedback on the work we've shared, which we then apply. Each package includes a set number of rounds; additional rounds can be quoted if needed.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the scope and how quickly content and feedback are available. We'll give you a realistic timeline when we agree the project scope.",
  },
  {
    q: "Do I need Website Care?",
    a: "No — it's optional. It's useful if you'd like someone to handle small updates, keep an eye on your forms, and be available for technical questions.",
  },
  {
    q: "What if my project doesn't fit a package?",
    a: "Packages are just a starting point. Get in touch and describe what you need; we'll suggest the right approach and give you a clear quote.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple, transparent starting prices"
        intro="Choose the package that fits where your business is today. Every project is scoped and confirmed in writing before work begins."
      />

      <Section labelledBy="packages-heading" className="pt-16 sm:pt-20">
        <Container>
          <h2 id="packages-heading" className="sr-only">
            Website packages
          </h2>
          <div className="grid gap-6 pt-3 lg:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          {/* Website Care */}
          <article
            aria-labelledby="plan-care"
            className="surface reveal mt-6 grid gap-8 p-7 sm:p-9 lg:grid-cols-[1.2fr_1fr_auto] lg:items-center"
          >
            <div>
              <p className="eyebrow">Ongoing care</p>
              <h3 id="plan-care" className="mt-3 text-2xl font-semibold">
                {carePlan.name}
              </h3>
              <p className="mt-2 text-ink-muted">{carePlan.blurb}</p>
              <p className="mt-5 flex items-baseline gap-1.5">
                <span className="text-xs font-medium uppercase tracking-wider text-ink-subtle">From</span>
                <span className="font-display text-4xl font-semibold">{carePlan.price}</span>
                <span className="text-ink-muted">{carePlan.cadence}</span>
              </p>
            </div>
            <CheckList items={carePlan.features} />
            <ButtonLink href="/contact?interest=care" variant="secondary" arrow>
              Ask about Website Care
            </ButtonLink>
          </article>

          {/* Pricing note */}
          <div
            role="note"
            className="mt-8 flex gap-4 rounded-2xl border border-sky/20 bg-brand/10 p-5 sm:p-6"
          >
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/25 text-sky">
              <Icon name="layers" className="h-4 w-4" />
            </span>
            <div>
              <p className="font-semibold text-ink">About these prices</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">{pricingNote}</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section labelledBy="faq-heading" className="border-t border-sky/10 bg-navy-950/40">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SectionHeading
            eyebrow="Questions"
            title={<span id="faq-heading">Pricing FAQs</span>}
            intro="Anything else you'd like to know? Just ask — we're happy to explain."
          />
          <div className="divide-y divide-sky/10 border-y border-sky/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 font-display text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sky/25 text-sky transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="pb-6 pr-12 leading-relaxed text-ink-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Get a clear quote for your project"
        body="Tell us what you need and we'll confirm the right package — or a custom scope — with no obligation."
        secondary={{ href: "/services", label: "Explore Services" }}
      />
    </>
  );
}
