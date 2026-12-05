import Link from "next/link";
import { navLinks, services, site } from "@/lib/site";
import { Logo } from "./Logo";
import { Container } from "./ui";

/** Cached so the footer can still be prerendered; refreshed with the cache lifetime. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="border-t border-sky/10 bg-navy-950">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
            {site.positioning} {site.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-ink">Pages</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ink-muted transition-colors hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-ink">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/services#${s.id}`}
                  className="text-ink-muted transition-colors hover:text-ink"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-ink">Get in touch</h2>
          <p className="mt-4 text-sm text-ink-muted">Tell us about your business and what you need.</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-3 inline-block break-all text-sm font-medium text-sky hover:text-ink"
          >
            {site.email}
          </a>
          <div className="mt-5">
            <Link
              href="/contact"
              className="inline-flex rounded-full border border-sky/30 px-4 py-2 text-sm font-semibold text-ink hover:border-sky/60"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </Container>
      <div className="border-t border-sky/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <p>{site.tagline}</p>
        </Container>
      </div>
    </footer>
  );
}
