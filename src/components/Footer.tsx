import Link from "next/link";
import { navLinks, services, site } from "@/lib/site";
import { Icon } from "./Icon";
import { Container } from "./ui";

/** Cached so the footer can still be prerendered; refreshed with the cache lifetime. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-canvas">
      <Container className="pt-20 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <p className="label text-faint">Have a project in mind?</p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-5 inline-flex max-w-full items-center gap-3 text-xl tracking-[-0.03em] sm:text-2xl xl:text-[1.75rem]"
            >
              <span className="link-draw min-w-0 [overflow-wrap:anywhere]">{site.email}</span>
              <Icon
                name="arrow"
                className="h-6 w-6 shrink-0 -rotate-45 transition-transform duration-300 group-hover:rotate-0"
              />
            </a>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              {site.positioning} Websites, practical AI &amp; automation, and dependable digital support.
            </p>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2.5 text-sm text-paper"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors group-hover:border-paper/60">
                <Icon name="instagram" className="h-4 w-4" />
              </span>
              <span className="link-draw">{site.instagramHandle}</span>
              <span className="sr-only"> on Instagram (opens in a new tab)</span>
            </a>
          </div>

          <nav aria-label="Footer">
            <h2 className="label text-faint">Pages</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-draw text-muted transition-colors hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="label text-faint">Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="link-draw text-muted transition-colors hover:text-paper"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="label text-faint">Studio</h2>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li>Small-business websites</li>
              <li>Starting from $350</li>
              <li>
                <Link href="/contact" className="link-draw text-paper">
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Oversized wordmark */}
      <div className="mt-20 select-none overflow-hidden sm:mt-28" aria-hidden="true">
        <p className="-mb-[0.18em] whitespace-nowrap text-center text-[19vw] leading-none tracking-[-0.06em] text-paper/[0.92]">
          KTech <span className="font-serif italic tracking-[-0.02em]">Studio</span>
        </p>
      </div>

      <div className="relative border-t border-line bg-canvas">
        <Container className="flex flex-col gap-2 py-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <p className="label">{site.tagline}</p>
        </Container>
      </div>
    </footer>
  );
}
