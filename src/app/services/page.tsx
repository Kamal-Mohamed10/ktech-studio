import type { Metadata } from "next";
import { IconTile } from "@/components/Icon";
import { CtaBanner, ProcessSteps } from "@/components/sections";
import { ButtonLink, CheckList, Container, PageHero, Section, SectionHeading } from "@/components/ui";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Websites, AI & Automation, Digital Support",
  description:
    "Website development, practical AI and automation, and ongoing digital growth and support for small businesses. Scoped clearly, priced upfront.",
  alternates: { canonical: "/services" },
};

const details: Record<(typeof services)[number]["id"], { lead: string; interest: string }> = {
  websites: {
    lead: "Your website is often the first impression a customer has of your business. We build sites that look professional, load quickly, work well on phones, and make the next step obvious — whether that's calling, booking, or sending an inquiry.",
    interest: "website",
  },
  automation: {
    lead: "We use AI and automation where it genuinely saves you time — not for the sake of it. That might mean capturing website leads in one place, sending an immediate acknowledgement to new inquiries, or reminding you when a follow-up is due.",
    interest: "automation",
  },
  growth: {
    lead: "A website needs a little care to stay useful. We help with the basics that make you easier to find and keep everything running smoothly, so you're not left on your own after launch.",
    interest: "growth",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Practical digital solutions, built around your business"
        intro="We focus on three areas where small businesses get the most value: a strong website, smarter workflows, and dependable ongoing support."
      >
        <nav aria-label="Service categories">
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex rounded-full border border-sky/25 bg-white/[0.03] px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:border-sky/60 hover:text-ink"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="py-12 sm:py-16">
        {services.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-heading`}
            className="scroll-mt-24 py-10 sm:py-14"
          >
            <Container>
              <div
                className={`reveal grid items-start gap-10 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div>
                  <IconTile name={s.icon} />
                  <p className="mt-6 text-sm font-semibold text-ink-subtle">0{i + 1}</p>
                  <h2 id={`${s.id}-heading`} className="mt-2 text-3xl font-semibold sm:text-4xl">
                    {s.title}
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-ink-muted">{details[s.id].lead}</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink href={`/contact?interest=${details[s.id].interest}`} arrow>
                      Ask about {s.title}
                    </ButtonLink>
                    <ButtonLink href="/pricing" variant="secondary">
                      See pricing
                    </ButtonLink>
                  </div>
                </div>
                <div className="surface p-7 sm:p-8">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-sky">What&apos;s included</h3>
                  <CheckList items={s.items} className="mt-5" />
                  <div className="mt-8 border-t border-sky/10 pt-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-sky">A good fit for</h3>
                    <p className="mt-3 leading-relaxed text-ink-muted">{s.goodFor}</p>
                  </div>
                </div>
              </div>
            </Container>
          </section>
        ))}
      </div>

      <Section labelledBy="scope-heading" className="border-y border-sky/10 bg-navy-950/40">
        <Container>
          <div className="reveal grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="Our commitment"
              title={<span id="scope-heading">Clear scope. No surprises.</span>}
            />
            <div className="space-y-5 text-lg leading-relaxed text-ink-muted">
              <p>
                Every project starts with a conversation about what you actually need. We then agree on
                the scope, deliverables, and price in writing before any work begins.
              </p>
              <p>
                We&apos;ll only commit to what we&apos;ve agreed together, and we&apos;ll be upfront if something
                isn&apos;t a good fit or would cost more than it&apos;s worth to your business.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section labelledBy="process-heading">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title={<span id="process-heading">From first call to ongoing support</span>}
            align="center"
          />
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Not sure which service you need?"
        body="That's completely fine. Tell us about your business and the problem you'd like to solve, and we'll recommend a sensible starting point."
        primary={{ href: "/contact?interest=unsure", label: "Get a Recommendation" }}
      />
    </>
  );
}
