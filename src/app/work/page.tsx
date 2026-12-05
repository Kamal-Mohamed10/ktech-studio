import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaBanner } from "@/components/sections";
import { Container, PageHero } from "@/components/ui";
import { projects, workCategories } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work — Websites, Products & Concept Designs",
  description:
    "Explore KTech Studio's website projects, independently developed digital products like Lead Flow, and concept designs for small businesses.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="What we build, clearly labeled"
        intro="Browse our studio projects, independently developed products, and concept designs. Every item is labeled so you know exactly what it is."
      >
        <nav aria-label="Work categories">
          <ul className="flex flex-wrap gap-2">
            {workCategories.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="inline-flex rounded-full border border-sky/25 bg-white/[0.03] px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:border-sky/60 hover:text-ink"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <Container className="pt-12">
        <div role="note" className="flex gap-3 rounded-2xl border border-warning/25 bg-warning/[0.06] p-5 text-sm leading-relaxed text-ink-muted">
          <Icon name="layers" className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
          <p>
            <strong className="font-semibold text-ink">A note on honesty:</strong> concept designs are
            demonstrations created for fictional businesses to show our approach — they are not client
            projects. Lead Flow is a product prototype we developed independently, not commissioned work.
          </p>
        </div>
      </Container>

      {workCategories.map((cat) => {
        const items = projects.filter((p) => p.category === cat.id);
        return (
          <section
            key={cat.id}
            id={cat.id}
            aria-labelledby={`${cat.id}-heading`}
            className="scroll-mt-24 py-14 sm:py-16"
          >
            <Container>
              <div className="reveal flex flex-col gap-2 border-b border-sky/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 id={`${cat.id}-heading`} className="text-2xl font-semibold sm:text-3xl">
                    {cat.label}
                  </h2>
                  <p className="mt-2 text-ink-muted">{cat.description}</p>
                </div>
                <p className="text-sm text-ink-subtle">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </p>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {items.map((p) => (
                  <ProjectCard key={p.slug} project={p} />
                ))}
              </div>
            </Container>
          </section>
        );
      })}

      <CtaBanner
        title="Your business could be our next project."
        body="We're taking on new small-business projects now. Tell us what you have in mind."
        secondary={{ href: "/pricing", label: "See Pricing" }}
      />
    </>
  );
}
