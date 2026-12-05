import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaBanner } from "@/components/sections";
import { Container, PageHero } from "@/components/ui";
import { photos, projects, workCategories } from "@/lib/site";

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
        title={
          <>
            What we build, <em>clearly labeled.</em>
          </>
        }
        intro="Browse our studio projects, independently developed products, and concept designs. Every item is labeled so you know exactly what it is."
      >
        <nav aria-label="Work categories">
          <ul className="flex flex-wrap gap-2">
            {workCategories.map((c, i) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-paper/50 hover:text-paper"
                >
                  <span className="label text-faint">0{i + 1}</span>
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <Container className="pt-14">
        <div role="note" className="glass grid gap-3 rounded-2xl p-6 sm:grid-cols-[10rem_1fr] sm:p-7">
          <p className="label text-faint">A note on honesty</p>
          <p className="leading-relaxed text-paper/80">
            Items marked &ldquo;Fictional business&rdquo; are demonstrations created to show our approach — they
            are not client projects. LeadFlow NYC is a product we developed independently, not commissioned work,
            and the Zainoubia Café site is a website concept.
          </p>
        </div>
      </Container>

      {workCategories.map((cat, ci) => {
        const items = projects.filter((p) => p.category === cat.id);
        return (
          <section
            key={cat.id}
            id={cat.id}
            aria-labelledby={`${cat.id}-heading`}
            className="scroll-mt-24 py-16 sm:py-24"
          >
            <Container>
              <div className="reveal flex flex-col gap-4 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="label text-faint">({String(ci + 1).padStart(2, "0")})</p>
                  <h2 id={`${cat.id}-heading`} className="mt-4 text-4xl sm:text-5xl">
                    {cat.label}
                  </h2>
                  <p className="mt-3 text-muted">{cat.description}</p>
                </div>
                <p className="label text-faint">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </p>
              </div>
              <div className="mt-12 grid gap-x-6 gap-y-16 md:grid-cols-2">
                {items.map((p, i) => (
                  <div key={p.slug} className={items.length === 1 ? "md:col-span-2" : ""}>
                    <ProjectCard project={p} index={i} large={items.length === 1} />
                  </div>
                ))}
              </div>
            </Container>
          </section>
        );
      })}

      <div className="py-3">
        <CtaBanner
          title={
            <>
              Your business could be <em>our next project.</em>
            </>
          }
          body="We're taking on new small-business projects now. Tell us what you have in mind."
          photo={photos.coffeeBar}
        />
      </div>
    </>
  );
}
