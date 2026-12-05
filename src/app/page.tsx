import type { Metadata } from "next";
import { Icon, IconTile } from "@/components/Icon";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaBanner, ProcessSteps, ServiceCards } from "@/components/sections";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui";
import { challenges, projects, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — Websites & Digital Solutions for Small Businesses` },
  description:
    "KTech Studio builds professional websites and practical digital solutions that help small businesses attract customers, operate more efficiently, and grow with confidence.",
  alternates: { canonical: "/" },
};

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden="true">
      <div className="absolute -inset-8 rounded-full bg-brand/25 blur-3xl" />
      <div className="relative rounded-2xl border border-sky/20 bg-navy-800/80 p-3 shadow-2xl shadow-brand/20 backdrop-blur">
        <div className="flex items-center gap-1.5 px-2 pb-3">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="ml-3 h-2.5 w-40 rounded-full bg-white/10" />
        </div>
        <div className="rounded-xl bg-navy-950/80 p-5">
          <div className="flex items-center justify-between">
            <div className="h-3 w-16 rounded bg-sky/70" />
            <div className="flex gap-2">
              <div className="h-2 w-8 rounded-full bg-white/15" />
              <div className="h-2 w-8 rounded-full bg-white/15" />
              <div className="h-3 w-12 rounded-full bg-brand" />
            </div>
          </div>
          <div className="mt-8 space-y-2.5">
            <div className="h-4 w-4/5 rounded bg-ink/85" />
            <div className="h-4 w-3/5 rounded bg-gradient-to-r from-sky to-brand" />
            <div className="mt-4 h-2 w-full rounded-full bg-white/10" />
            <div className="h-2 w-5/6 rounded-full bg-white/10" />
          </div>
          <div className="mt-6 flex gap-2">
            <div className="h-7 w-24 rounded-full bg-brand" />
            <div className="h-7 w-24 rounded-full border border-sky/30" />
          </div>
          <div className="mt-8 grid grid-cols-3 gap-2.5">
            {["browser", "spark", "growth"].map((n) => (
              <div key={n} className="rounded-lg border border-sky/15 bg-white/[0.03] p-3">
                <div className="h-5 w-5 rounded-md bg-brand/40" />
                <div className="mt-3 h-1.5 w-4/5 rounded bg-white/25" />
                <div className="mt-1.5 h-1.5 w-1/2 rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="animate-float absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl border border-sky/25 bg-navy-800/95 px-4 py-3 shadow-xl shadow-black/30 backdrop-blur sm:-left-8">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-success/15 text-success">
          <Icon name="mail" className="h-4.5 w-4.5" />
        </span>
        <span>
          <span className="block text-sm font-semibold text-ink">New inquiry</span>
          <span className="block text-xs text-ink-muted">via your website form</span>
        </span>
      </div>

      <div className="animate-float absolute -right-3 -top-5 flex items-center gap-2 rounded-full border border-sky/25 bg-navy-800/95 px-3.5 py-2 text-xs font-medium text-ink shadow-xl shadow-black/30 [animation-delay:1.5s] sm:-right-6">
        <span className="h-2 w-2 rounded-full bg-success" />
        Mobile-ready
      </div>
    </div>
  );
}

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative grid items-center gap-16 pt-14 pb-24 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:pb-32 lg:pt-24">
          <div>
            <p className="eyebrow animate-rise">
              <span className="h-px w-6 bg-sky/60" aria-hidden="true" />
              {site.tagline}
            </p>
            <h1 className="animate-rise delay-1 mt-5 text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-[3.6rem]">
              Your business deserves more than{" "}
              <span className="text-gradient">just an online presence.</span>
            </h1>
            <p className="animate-rise delay-2 mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
              We build professional websites and practical digital solutions that help small businesses
              attract customers, operate more efficiently, and grow with confidence.
            </p>
            <div className="animate-rise delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg" arrow>
                Start a Project
              </ButtonLink>
              <ButtonLink href="/services" size="lg" variant="secondary">
                Explore Our Services
              </ButtonLink>
            </div>
            <ul className="animate-rise delay-4 mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-muted">
              {["Clear, upfront starting prices", "Built for phones first", "Support after launch"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Icon name="check" className="h-4 w-4 text-sky" strokeWidth={2.5} />
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>
          <div className="animate-rise delay-2 px-4 sm:px-8 lg:px-0">
            <HeroVisual />
          </div>
        </Container>
      </div>

      {/* Challenges */}
      <Section labelledBy="challenges-heading" className="border-t border-sky/10 bg-navy-950/40">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div className="reveal">
              <p className="eyebrow">
                <span className="h-px w-6 bg-sky/60" aria-hidden="true" />
                Sound familiar?
              </p>
              <h2 id="challenges-heading" className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                The everyday challenges that hold small businesses back
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                You&apos;re great at what you do. But a weak online presence and time-consuming admin can
                cost you customers without you ever knowing. These are the problems we help solve.
              </p>
              <div className="mt-8">
                <ButtonLink href="/services" variant="ghost" arrow>
                  See how we help
                </ButtonLink>
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {challenges.map((c) => (
                <li key={c.title} className="surface reveal p-6">
                  <IconTile name={c.icon} />
                  <h3 className="mt-5 text-lg font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section labelledBy="services-heading">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="reveal max-w-2xl">
              <p className="eyebrow">
                <span className="h-px w-6 bg-sky/60" aria-hidden="true" />
                What we do
              </p>
              <h2 id="services-heading" className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                Three ways we help your business grow
              </h2>
            </div>
            <ButtonLink href="/services" variant="secondary" arrow className="self-start md:self-auto">
              All services
            </ButtonLink>
          </div>
          <div className="mt-12">
            <ServiceCards />
          </div>
        </Container>
      </Section>

      {/* Featured work */}
      <Section labelledBy="work-heading" className="border-y border-sky/10 bg-navy-950/40">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="reveal max-w-2xl">
              <p className="eyebrow">
                <span className="h-px w-6 bg-sky/60" aria-hidden="true" />
                Featured work
              </p>
              <h2 id="work-heading" className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                A look at what we build
              </h2>
              <p className="mt-4 text-ink-muted">
                Studio projects, independently developed products, and concept designs — each clearly
                labeled.
              </p>
            </div>
            <ButtonLink href="/work" variant="secondary" arrow className="self-start md:self-auto">
              View all work
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section labelledBy="process-heading">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title={<span id="process-heading">A simple, transparent process</span>}
            intro="No jargon and no surprises. You'll know what's happening at every stage, from first conversation to ongoing support."
            align="center"
          />
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Let's talk about your business."
        body="Share a few details about what you need. We'll reply with practical recommendations and a clear, upfront quote."
      />
    </>
  );
}
