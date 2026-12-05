import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { ProjectCard } from "@/components/ProjectCard";
import { Capabilities, CtaBanner, ProcessSteps, ServiceRows } from "@/components/sections";
import { ButtonLink, Container, Photo, Section, SectionHeading, SectionLabel } from "@/components/ui";
import { challenges, photos, projects, site, type Photo as PhotoType } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — Websites & Digital Solutions for Small Businesses` },
  description:
    "KTech Studio builds professional websites and practical digital solutions that help small businesses attract customers, operate more efficiently, and grow with confidence.",
  alternates: { canonical: "/" },
};

/** Slowly rotating circular text badge. */
function RoundBadge() {
  return (
    <div className="relative h-28 w-28 sm:h-32 sm:w-32" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-paper font-mono text-[8.6px] uppercase tracking-[0.32em]">
          <textPath href="#badge-circle">Build smarter · Grow further · </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto flex h-11 w-11 items-center justify-center rounded-full bg-paper text-canvas">
        <Icon name="arrow" className="h-4 w-4 rotate-90" strokeWidth={2} />
      </span>
    </div>
  );
}

/** Small rounded photo set inline within a line of text. */
function InlinePhoto({ photo, className = "w-[1.9em]" }: { photo: PhotoType; className?: string }) {
  return (
    <span
      className={`relative mx-[0.12em] inline-block h-[0.82em] -translate-y-[0.06em] overflow-hidden rounded-full align-middle ${className}`}
      aria-hidden="true"
    >
      <Image src={photo.src} alt="" fill sizes="160px" className="photo object-cover" />
    </span>
  );
}

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <div className="relative overflow-hidden">
        <Container className="relative pt-32 sm:pt-40">
          <div className="animate-rise flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
            <SectionLabel>Digital studio for small businesses</SectionLabel>
            <p className="label text-faint">Websites — AI &amp; Automation — Support</p>
          </div>

          <h1 className="animate-rise delay-1 mt-10 text-[2.9rem] leading-[0.95] tracking-[-0.05em] sm:mt-14 sm:text-7xl lg:text-[6.6rem] xl:text-[7.4rem]">
            Your business deserves more than <em>just an online presence.</em>
          </h1>

          <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-[1fr_1.55fr] lg:gap-14">
            <div className="animate-rise delay-2 flex flex-col justify-between gap-10">
              <p className="max-w-md text-lg leading-relaxed text-muted">
                We build professional websites and practical digital solutions that help small businesses
                attract customers, operate more efficiently, and grow with confidence.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact" size="lg">
                  Start a Project
                </ButtonLink>
                <ButtonLink href="/services" size="lg" variant="secondary" arrow={false}>
                  Explore Our Services
                </ButtonLink>
              </div>
            </div>

            <div className="animate-rise delay-3 relative">
              <Photo
                photo={photos.heroHands}
                priority
                className="aspect-[4/3] rounded-[var(--radius-card)] sm:aspect-[16/10]"
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
              <div className="absolute inset-0 rounded-[var(--radius-card)] bg-gradient-to-t from-canvas/60 via-transparent to-transparent" aria-hidden="true" />

              <div className="glass-dark absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl py-3 pl-3 pr-5 sm:bottom-6 sm:left-6" aria-hidden="true">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-paper text-canvas">
                  <Icon name="mail" className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-medium">New inquiry</span>
                  <span className="block text-xs text-muted">via your website form</span>
                </span>
              </div>

              <div className="absolute -top-12 right-6 hidden sm:block lg:-top-16 lg:right-10">
                <div className="glass-dark rounded-full p-1">
                  <RoundBadge />
                </div>
              </div>
            </div>
          </div>

          <dl className="mt-20 grid grid-cols-1 border-t border-line sm:grid-cols-3">
            {[
              ["(Services)", "Websites, AI & automation, digital support"],
              ["(Pricing)", "Clear starting prices from $350"],
              ["(Approach)", "Scope agreed in writing before work begins"],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-line py-6 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
                <dt className="label text-faint">{k}</dt>
                <dd className="mt-2 text-sm text-paper/85">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>


      {/* ------------------------------------------------------- Statement */}
      <Section tone="light" labelledBy="studio-heading">
        <Container>
          <SectionLabel index="01">The studio</SectionLabel>
          <h2
            id="studio-heading"
            className="reveal mt-10 max-w-6xl text-[2.1rem] leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-[4.2rem]"
          >
            A small digital studio <InlinePhoto photo={photos.studio} /> helping small businesses look
            professional online, <InlinePhoto photo={photos.coffeeBar} className="w-[2.4em]" /> win more
            inquiries, and <em>spend less time on busywork.</em>
          </h2>
          <div className="mt-16 grid gap-10 border-t border-line-dark pt-10 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <p className="max-w-md leading-relaxed text-canvas/70">
              We listen first, keep things straightforward, and focus on what actually moves the needle for
              your business — not technology for its own sake.
            </p>
            <p className="max-w-md leading-relaxed text-canvas/70">
              Every project starts with a clear scope and price, agreed in writing. No jargon, no surprises.
            </p>
            <ButtonLink href="/about" variant="dark">
              About the studio
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------ Challenges */}
      <Section labelledBy="challenges-heading">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
            <div className="reveal lg:sticky lg:top-32 lg:self-start">
              <SectionHeading
                index="02"
                eyebrow="Sound familiar?"
                id="challenges-heading"
                title={
                  <>
                    What holds small businesses <em>back online</em>
                  </>
                }
                intro="You're great at what you do. But a weak online presence and time-consuming admin can quietly cost you customers. These are the problems we solve."
              />
              <Photo photo={photos.typewriter} className="mt-10 hidden aspect-[5/4] rounded-[var(--radius-card)] lg:block" sizes="40vw" />
            </div>
            <ol className="border-t border-line">
              {challenges.map((c, i) => (
                <li key={c.title} className="reveal grid gap-4 border-b border-line py-9 sm:grid-cols-[4rem_1fr] sm:py-11">
                  <span className="font-serif text-4xl italic text-faint" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl tracking-[-0.03em] sm:text-3xl">{c.title}</h3>
                    <p className="mt-3 max-w-lg leading-relaxed text-muted">{c.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* -------------------------------------------------------- Services */}
      <Section labelledBy="services-heading" className="pt-0 sm:pt-0">
        <Container>
          <div className="flex flex-col justify-between gap-8 pb-12 md:flex-row md:items-end">
            <SectionHeading
              index="03"
              eyebrow="What we do"
              id="services-heading"
              title={
                <>
                  Three ways we help <em>you grow</em>
                </>
              }
            />
            <ButtonLink href="/services" variant="secondary" className="self-start md:self-auto">
              All services
            </ButtonLink>
          </div>
          <Capabilities
            className="mb-14"
            items={["Websites", "AI & Automation", "Landing Pages", "Booking Integrations", "Digital Growth", "Ongoing Support"]}
          />
          <ServiceRows />
        </Container>
      </Section>

      {/* ------------------------------------------------------------ Work */}
      <Section labelledBy="work-heading" className="border-t border-line">
        <Container>
          <div className="flex flex-col justify-between gap-8 pb-14 md:flex-row md:items-end">
            <SectionHeading
              index="04"
              eyebrow="Selected work"
              id="work-heading"
              title={
                <>
                  A look at <em>what we build</em>
                </>
              }
              intro="Studio projects, independently developed products, and concept designs — each clearly labeled."
            />
            <ButtonLink href="/work" variant="secondary" className="self-start md:self-auto">
              View all work
            </ButtonLink>
          </div>
          <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
            {featured.map((p, i) => (
              <div key={p.slug} className={i === 0 ? "md:col-span-2" : ""}>
                <ProjectCard project={p} index={i} large={i === 0} />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* --------------------------------------------------------- Process */}
      <Section tone="light" labelledBy="process-heading">
        <Container>
          <div className="grid gap-12 pb-14 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <SectionHeading
              index="05"
              eyebrow="How we work"
              id="process-heading"
              title={
                <>
                  A simple, <em>transparent</em> process
                </>
              }
              intro="You'll know what's happening at every stage — from the first conversation to ongoing support."
            />
            <Photo photo={photos.sketch} className="reveal aspect-[16/10] rounded-[var(--radius-card)]" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <ProcessSteps tone="light" />
        </Container>
      </Section>

      <div className="py-3">
        <CtaBanner
          title={
            <>
              Let&apos;s talk about <em>your business.</em>
            </>
          }
          body="Share a few details about what you need. We'll reply with practical recommendations and a clear, upfront quote."
        />
      </div>
    </>
  );
}
