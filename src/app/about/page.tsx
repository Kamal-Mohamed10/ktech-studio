import type { Metadata } from "next";
import { IconTile } from "@/components/Icon";
import { CtaBanner } from "@/components/sections";
import { Container, PageHero, Section, SectionHeading } from "@/components/ui";
import type { IconName } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — Practical Technology for Small Businesses",
  description:
    "KTech Studio helps small businesses use technology in practical ways: professional websites, sensible automation, and dependable support, explained in plain language.",
  alternates: { canonical: "/about" },
};

const values: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "compass",
    title: "Practical first",
    body: "We recommend technology only when it solves a real problem for your business. If something isn't worth it, we'll tell you.",
  },
  {
    icon: "layers",
    title: "Plain language",
    body: "No jargon. We explain options clearly so you can make confident decisions about your own business.",
  },
  {
    icon: "check",
    title: "Clear and honest",
    body: "Upfront starting prices, scope agreed in writing, and no promises we can't keep.",
  },
  {
    icon: "lifebuoy",
    title: "Here after launch",
    body: "Your website or workflow should keep working for you. We stay available for support and updates.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About KTech Studio"
        title="Technology that works as hard as you do"
        intro="KTech Studio is a digital solutions studio for small businesses. We help owners use technology in practical ways — to be found online, win more inquiries, and spend less time on repetitive work."
      />

      <Section labelledBy="story-heading">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <SectionHeading
            eyebrow="Why we exist"
            title={<span id="story-heading">Small businesses deserve great digital tools, too.</span>}
          />
          <div className="reveal space-y-6 text-lg leading-relaxed text-ink-muted">
            <p>
              Many small businesses know they need a better website or smarter systems, but don&apos;t
              have the time to figure out where to start — or they&apos;ve been put off by agencies that
              overcomplicate things and overcharge.
            </p>
            <p>
              We take a different approach. We listen first, keep things straightforward, and focus on
              what will actually make a difference: a professional website that customers trust, simple
              ways to capture and follow up on inquiries, and automation that removes busywork.
            </p>
            <p>
              Our goal is simple: help you <span className="text-ink">build smarter</span> and{" "}
              <span className="text-ink">grow further</span>, with a digital partner you can rely on.
            </p>
          </div>
        </Container>
      </Section>

      <Section labelledBy="values-heading" className="border-y border-sky/10 bg-navy-950/40">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title={<span id="values-heading">What you can expect from us</span>}
            align="center"
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.title} className="surface reveal p-7">
                <IconTile name={v.icon} />
                <h3 className="mt-6 text-lg font-semibold">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{v.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="who-heading">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <SectionHeading
              eyebrow="Who we help"
              title={<span id="who-heading">Built for owners and small teams</span>}
            />
          </div>
          <div className="reveal space-y-6 text-lg leading-relaxed text-ink-muted">
            <p>
              We work with small businesses that serve customers directly — service providers, local
              shops, cafés, salons, trades, consultants, and more. Whether you&apos;re getting online for
              the first time or ready to replace an outdated site, we&apos;ll meet you where you are.
            </p>
            <p>
              If you&apos;re not sure what you need yet, that&apos;s a great place to start a conversation.
            </p>
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Let's build something useful together."
        body="Tell us about your business and what you'd like to improve. We'll get back to you with honest, practical next steps."
        secondary={{ href: "/work", label: "See Our Work" }}
      />
    </>
  );
}
