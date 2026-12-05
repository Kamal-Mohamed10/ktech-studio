import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { CtaBanner } from "@/components/sections";
import { Container, PageHero, Photo, Section, SectionHeading, SectionLabel } from "@/components/ui";
import { photos, type IconName } from "@/lib/site";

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

const gallery = [
  { photo: photos.shopCounter, caption: "Shops & retail" },
  { photo: photos.coffeeBar, caption: "Cafés & food" },
  { photo: photos.barber, caption: "Salons & barbers" },
  { photo: photos.maker, caption: "Makers & services" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About KTech Studio"
        title={
          <>
            Technology that works <em>as hard as you do.</em>
          </>
        }
        intro="KTech Studio is a digital solutions studio for small businesses. We help owners use technology in practical ways — to be found online, win more inquiries, and spend less time on repetitive work."
        photo={photos.studio}
      />

      <Section labelledBy="story-heading">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              eyebrow="Why we exist"
              id="story-heading"
              title={
                <>
                  Small businesses deserve <em>great tools, too.</em>
                </>
              }
            />
            <div className="reveal mt-12 grid grid-cols-2 gap-4">
              <Photo photo={photos.sketch} className="aspect-[3/4] rounded-2xl" sizes="20vw" />
              <Photo photo={photos.lamp} className="mt-12 aspect-[3/4] rounded-2xl" sizes="20vw" />
            </div>
          </div>
          <div className="reveal space-y-7 text-xl leading-relaxed text-paper/75 lg:col-span-6 lg:col-start-7 lg:pt-20 lg:text-2xl lg:leading-[1.5] lg:tracking-[-0.015em]">
            <p>
              Many small businesses know they need a better website or smarter systems, but don&apos;t have the
              time to figure out where to start — or they&apos;ve been put off by solutions that overcomplicate
              things.
            </p>
            <p>
              We take a different approach. We listen first, keep things straightforward, and focus on what will
              actually make a difference: a professional website customers trust, simple ways to capture and
              follow up on inquiries, and automation that removes busywork.
            </p>
            <p className="text-paper">
              Our goal is simple: help you <span className="accent">build smarter</span> and{" "}
              <span className="accent">grow further</span>, with a digital partner you can rely on.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="light" labelledBy="values-heading">
        <Container>
          <SectionHeading
            index="02"
            eyebrow="How we work"
            id="values-heading"
            title={
              <>
                What you can <em>expect from us</em>
              </>
            }
          />
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line-dark bg-canvas/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="reveal flex min-h-[16rem] flex-col bg-paper p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="label text-canvas/45">0{i + 1}</span>
                  <Icon name={v.icon} className="h-5 w-5 opacity-50" />
                </div>
                <h3 className="mt-auto pt-10 text-2xl tracking-[-0.03em]">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-canvas/65">{v.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="who-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
            <SectionHeading
              index="03"
              eyebrow="Who we help"
              id="who-heading"
              title={
                <>
                  Built for owners <em>and small teams</em>
                </>
              }
            />
            <p className="reveal max-w-xl text-lg leading-relaxed text-muted">
              We work with small businesses that serve customers directly — service providers, local shops,
              cafés, salons, trades, consultants, and more. Whether you&apos;re getting online for the first time
              or replacing an outdated site, we&apos;ll meet you where you are.
            </p>
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {gallery.map((g, i) => (
              <li key={g.caption} className={`reveal group ${i % 2 === 1 ? "lg:mt-14" : ""}`}>
                <Photo
                  photo={g.photo}
                  className="aspect-[3/4] rounded-2xl"
                  imgClassName="photo-hover"
                  sizes="(min-width: 1024px) 22vw, 45vw"
                />
                <p className="mt-3 flex items-center gap-3 text-sm text-muted">
                  <span className="label text-faint">0{i + 1}</span>
                  {g.caption}
                </p>
              </li>
            ))}
          </ul>
          <SectionLabel className="mt-12">Photos are illustrative, not client work</SectionLabel>
        </Container>
      </Section>

      <div className="py-3">
        <CtaBanner
          title={
            <>
              Let&apos;s build something <em>useful together.</em>
            </>
          }
          body="Tell us about your business and what you'd like to improve. We'll get back to you with honest, practical next steps."
          secondary={{ href: "/work", label: "See Our Work" }}
          photo={photos.archLines}
        />
      </div>
    </>
  );
}
