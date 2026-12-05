import type { Metadata } from "next";
import { Suspense } from "react";
import { Icon } from "@/components/Icon";
import { InstagramButtons } from "@/components/Instagram";
import { Container, Photo, SectionHeading } from "@/components/ui";
import { photos, site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — Start a Project",
  description:
    "Tell KTech Studio about your business and what you need. We'll reply with practical recommendations and a clear, upfront quote.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  { title: "We read your message", body: "Every inquiry is read personally — no automated sales funnel." },
  { title: "We reply with next steps", body: "Including any questions we have and an honest view of what would help." },
  { title: "You get a clear quote", body: "Scope and price agreed in writing before any work begins." },
];

function FormFallback() {
  return (
    <div className="glass rounded-[var(--radius-card)] p-6 sm:p-10" aria-busy="true">
      <div className="grid animate-pulse gap-6 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i}>
            <div className="h-3 w-24 rounded bg-paper/10" />
            <div className="mt-3 h-12 rounded-xl bg-paper/[0.05]" />
          </div>
        ))}
        <div className="sm:col-span-2">
          <div className="h-3 w-32 rounded bg-paper/10" />
          <div className="mt-3 h-36 rounded-xl bg-paper/[0.05]" />
        </div>
      </div>
      <noscript>
        <p className="mt-6 text-muted">
          The form needs JavaScript. You can email us directly at{" "}
          <a href={`mailto:${site.email}`} className="text-paper underline">
            {site.email}
          </a>
          .
        </p>
      </noscript>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Photographic backdrop behind the translucent form */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[60rem]" aria-hidden="true">
        <Photo photo={photos.archCurve} className="absolute inset-0 opacity-40" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas/40 via-canvas/80 to-canvas" />
      </div>

      <Container className="relative pb-24 pt-36 sm:pb-32 sm:pt-44">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-5">
            <div className="animate-rise">
              <SectionHeading
                as="h1"
                eyebrow="Contact"
                title={
                  <>
                    Let&apos;s talk about <em>your project.</em>
                  </>
                }
              />
            </div>
            <p className="animate-rise delay-2 mt-8 max-w-md text-lg leading-relaxed text-muted">
              Share a few details about your business and what you&apos;d like to achieve. We&apos;ll get back to
              you with practical recommendations and a clear quote.
            </p>

            <div className="animate-rise delay-3 mt-14">
              <h2 className="label text-faint">What happens next</h2>
              <ol className="mt-5 border-t border-line">
                {nextSteps.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[3rem_1fr] border-b border-line py-5">
                    <span className="font-serif text-2xl italic text-faint" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg tracking-[-0.02em]">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-12">
              <h2 className="label text-faint">Prefer email?</h2>
              <a
                href={`mailto:${site.email}`}
                className="group mt-4 inline-flex max-w-full items-center gap-2 text-lg tracking-[-0.02em]"
              >
                <Icon name="mail" className="h-4 w-4 shrink-0 text-muted" />
                <span className="link-draw min-w-0 [overflow-wrap:anywhere]">{site.email}</span>
              </a>
            </div>

            <div className="mt-12">
              <h2 className="label text-faint">Prefer Instagram?</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                Follow {site.instagramHandle} to see what we&apos;re building, or send us a DM with a quick question.
              </p>
              <InstagramButtons className="mt-5" />
            </div>
          </aside>

          <section aria-label="Inquiry form" className="animate-rise delay-2 lg:col-span-7">
            <Suspense fallback={<FormFallback />}>
              <ContactForm />
            </Suspense>
          </section>
        </div>
      </Container>
    </div>
  );
}
