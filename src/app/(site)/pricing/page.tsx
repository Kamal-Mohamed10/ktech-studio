import type { Metadata } from "next";
import { CtaBanner, PlanCard } from "@/components/sections";
import { ButtonLink, CheckList, Container, PageHero, Section, SectionHeading } from "@/components/ui";
import { carePlan, photos, plans, pricingNote } from "@/lib/site";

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
        title={
          <>
            Simple, transparent <em>starting prices</em>
          </>
        }
        intro="Choose the package that fits where your business is today. Every project is scoped and confirmed in writing before work begins."
      />

      <section aria-labelledby="packages-heading" className="relative py-20 sm:py-24">
        {/* soft light behind the glass cards */}
        <div
          className="pointer-events-none absolute left-1/2 top-24 h-[28rem] w-[60rem] max-w-full -translate-x-1/2 rounded-full bg-paper/[0.06] blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative">
          <h2 id="packages-heading" className="sr-only">
            Website packages
          </h2>
          <div className="grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          {/* Website Care */}
          <article
            aria-labelledby="plan-care"
            className="glass reveal mt-5 grid gap-10 rounded-[var(--radius-card)] p-7 sm:p-10 lg:grid-cols-[1.1fr_1fr_auto] lg:items-center"
          >
            <div>
              <p className="label text-faint">Ongoing care</p>
              <h3 id="plan-care" className="mt-4 text-4xl">
                Website <em>Care</em>
              </h3>
              <p className="mt-3 text-muted">{carePlan.blurb}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="label text-faint">From</span>
                <span className="text-5xl tracking-[-0.05em]">{carePlan.price}</span>
                <span className="text-muted">{carePlan.cadence}</span>
              </p>
            </div>
            <CheckList items={carePlan.features} />
            <ButtonLink href="/contact?interest=care" variant="secondary">
              Ask about Website Care
            </ButtonLink>
          </article>

          {/* Pricing note */}
          <div role="note" className="mt-10 grid gap-3 border-t border-line pt-8 sm:grid-cols-[12rem_1fr]">
            <p className="label text-faint">About these prices</p>
            <p className="max-w-3xl leading-relaxed text-muted">{pricingNote}</p>
          </div>
        </Container>
      </section>

      <Section tone="light" labelledBy="faq-heading">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <SectionHeading
            eyebrow="Questions"
            id="faq-heading"
            title={
              <>
                Pricing <em>FAQs</em>
              </>
            }
            intro="Anything else you'd like to know? Just ask — we're happy to explain."
          />
          <div className="border-t border-line-dark">
            {faqs.map((f, i) => (
              <details key={f.q} className="group border-b border-line-dark">
                <summary className="flex cursor-pointer list-none items-center gap-6 py-6 text-xl tracking-[-0.02em] sm:text-2xl [&::-webkit-details-marker]:hidden">
                  <span className="label w-8 shrink-0 text-canvas/40">0{i + 1}</span>
                  <span className="flex-1">{f.q}</span>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-canvas/15 transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 pl-14 leading-relaxed text-canvas/70">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <div className="py-3">
        <CtaBanner
          title={
            <>
              Get a clear quote <em>for your project.</em>
            </>
          }
          body="Tell us what you need and we'll confirm the right package — or a custom scope — with no obligation."
          secondary={{ href: "/services", label: "Explore Services" }}
          photo={photos.archStack}
        />
      </div>
    </>
  );
}
