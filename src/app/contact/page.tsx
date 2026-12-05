import type { Metadata } from "next";
import { Suspense } from "react";
import { Icon, IconTile } from "@/components/Icon";
import { Container, PageHero } from "@/components/ui";
import { site, type IconName } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — Start a Project",
  description:
    "Tell KTech Studio about your business and what you need. We'll reply with practical recommendations and a clear, upfront quote.",
  alternates: { canonical: "/contact" },
};

const nextSteps: { icon: IconName; title: string; body: string }[] = [
  { icon: "mail", title: "We read your message", body: "Every inquiry is read personally — no automated sales funnel." },
  { icon: "compass", title: "We reply with next steps", body: "Including any questions we have and an honest view of what would help." },
  { icon: "layers", title: "You get a clear quote", body: "Scope and price agreed in writing before any work begins." },
];

function FormFallback() {
  return (
    <div className="surface p-6 sm:p-9" aria-busy="true">
      <div className="grid animate-pulse gap-6 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i}>
            <div className="h-3 w-24 rounded bg-white/10" />
            <div className="mt-3 h-12 rounded-xl bg-white/[0.05]" />
          </div>
        ))}
        <div className="sm:col-span-2">
          <div className="h-3 w-32 rounded bg-white/10" />
          <div className="mt-3 h-36 rounded-xl bg-white/[0.05]" />
        </div>
      </div>
      <noscript>
        <p className="mt-6 text-ink-muted">
          The form needs JavaScript. You can email us directly at{" "}
          <a href={`mailto:${site.email}`} className="text-sky underline">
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
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your project"
        intro="Share a few details about your business and what you'd like to achieve. We'll get back to you with practical recommendations and a clear quote."
      />

      <section aria-label="Inquiry form" className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <aside className="space-y-10">
            <div>
              <h2 className="text-xl font-semibold">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {nextSteps.map((s) => (
                  <li key={s.title} className="flex gap-4">
                    <IconTile name={s.icon} />
                    <div>
                      <h3 className="font-semibold">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="surface p-6">
              <h2 className="text-base font-semibold">Prefer email?</h2>
              <p className="mt-2 text-sm text-ink-muted">Write to us directly any time.</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-4 inline-flex items-center gap-2 break-all text-sm font-semibold text-sky hover:text-ink"
              >
                <Icon name="mail" className="h-4 w-4 shrink-0" />
                {site.email}
              </a>
            </div>
          </aside>

          <div>
            <Suspense fallback={<FormFallback />}>
              <ContactForm />
            </Suspense>
          </div>
        </Container>
      </section>
    </>
  );
}
