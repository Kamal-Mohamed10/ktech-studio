import type { Metadata } from "next";
import { CtaBanner, ProcessSteps } from "@/components/sections";
import { ButtonLink, CheckList, Container, PageHero, Photo, Section, SectionHeading } from "@/components/ui";
import { photos, services } from "@/lib/site";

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
        title={
          <>
            Practical digital work, <em>built around your business</em>
          </>
        }
        intro="We focus on three areas where small businesses get the most value: a strong website, smarter workflows, and dependable ongoing support."
        photo={photos.typing}
      >
        <nav aria-label="Service categories">
          <ul className="flex flex-wrap gap-2">
            {services.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-paper/50 hover:text-paper"
                >
                  <span className="label text-faint">0{i + 1}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div>
        {services.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-heading`}
            className="scroll-mt-24 border-b border-line py-20 sm:py-28"
          >
            <Container>
              <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="reveal lg:col-span-5">
                  <p className="font-serif text-8xl italic leading-none text-faint" aria-hidden="true">
                    0{i + 1}
                  </p>
                  <h2 id={`${s.id}-heading`} className="mt-8 text-5xl leading-[0.98] sm:text-6xl">
                    {s.title.split(" ").slice(0, -1).join(" ")} <em>{s.title.split(" ").slice(-1)}</em>
                  </h2>
                  <p className="mt-7 text-lg leading-relaxed text-muted">{details[s.id].lead}</p>
                  <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink href={`/contact?interest=${details[s.id].interest}`}>
                      Ask about this service
                    </ButtonLink>
                    <ButtonLink href="/pricing" variant="secondary" arrow={false}>
                      See pricing
                    </ButtonLink>
                  </div>
                </div>

                <div className="reveal grid gap-6 lg:col-span-7 lg:grid-cols-[1.15fr_1fr]">
                  <Photo
                    photo={s.photo}
                    className="aspect-[4/5] rounded-[var(--radius-card)] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[28rem]"
                    sizes="(min-width: 1024px) 30vw, 100vw"
                  />
                  <div className="glass flex flex-col rounded-[var(--radius-card)] p-7">
                    <h3 className="label text-faint">What&apos;s included</h3>
                    <CheckList items={s.items} className="mt-5 text-[15px]" />
                    <h3 className="label mt-auto pt-10 text-faint">A good fit for</h3>
                    <p className="mt-3 leading-relaxed text-paper/80">{s.goodFor}</p>
                  </div>
                </div>
              </div>
            </Container>
          </section>
        ))}
      </div>

      <Section tone="light" labelledBy="scope-heading">
        <Container>
          <div className="reveal grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <SectionHeading
              eyebrow="Our commitment"
              id="scope-heading"
              title={
                <>
                  Clear scope. <em>No surprises.</em>
                </>
              }
            />
            <div className="space-y-6 text-lg leading-relaxed text-canvas/70 lg:pt-14">
              <p>
                Every project starts with a conversation about what you actually need. We then agree on the
                scope, deliverables, and price in writing before any work begins.
              </p>
              <p>
                We&apos;ll only commit to what we&apos;ve agreed together, and we&apos;ll be upfront if something
                isn&apos;t a good fit or would cost more than it&apos;s worth to your business.
              </p>
            </div>
          </div>
          <div className="mt-20">
            <ProcessSteps tone="light" />
          </div>
        </Container>
      </Section>

      <div className="py-3">
        <CtaBanner
          title={
            <>
              Not sure which service <em>you need?</em>
            </>
          }
          body="That's completely fine. Tell us about your business and the problem you'd like to solve, and we'll recommend a sensible starting point."
          primary={{ href: "/contact?interest=unsure", label: "Get a Recommendation" }}
          photo={photos.archCurve}
        />
      </div>
    </>
  );
}
