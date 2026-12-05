"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While open: lock page scroll, close on Escape, keep focus inside the menu.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a")].filter(
        Boolean,
      ) as HTMLElement[];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the menu if the viewport grows to desktop size.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-canvas"
      >
        Skip to content
      </a>

      <div className="mx-auto max-w-[84rem] px-3 pt-3 sm:px-6 sm:pt-4 lg:px-10">
        <div
          className={`relative z-10 flex h-14 items-center justify-between rounded-full pl-5 pr-2 transition-all duration-500 sm:h-16 sm:pl-6 ${
            scrolled || open
              ? "glass-dark shadow-[0_20px_50px_-20px_rgb(0_0_0/0.8)]"
              : "border border-transparent"
          }`}
        >
          <Logo onClick={close} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative rounded-full px-4 py-2 text-[13.5px] transition-colors ${
                        active ? "text-paper" : "text-muted hover:text-paper"
                      }`}
                    >
                      {link.label}
                      {active && (
                        <span
                          className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-paper"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href="/contact"
            className="group hidden h-11 items-center gap-3 rounded-full bg-paper pl-5 pr-1.5 text-sm font-medium text-canvas transition-colors hover:bg-white lg:inline-flex"
          >
            Start a Project
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-canvas text-paper transition-transform duration-300 group-hover:-rotate-45">
              <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 items-center gap-2.5 rounded-full px-4 text-sm font-medium text-paper hover:bg-paper/[0.06] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true">{open ? "Close" : "Menu"}</span>
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-2.5 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-300 ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[4px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-0 overflow-y-auto bg-canvas/95 backdrop-blur-2xl lg:hidden"
      >
        <nav aria-label="Mobile" className="flex min-h-full flex-col px-6 pb-10 pt-28">
          <ul className="border-t border-line">
            {navLinks.map((link, i) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-baseline justify-between py-4 text-4xl tracking-[-0.03em] ${
                      active ? "text-paper" : "text-muted hover:text-paper"
                    }`}
                  >
                    <span className={active ? "font-serif italic" : ""}>{link.label}</span>
                    <span className="label text-faint" aria-hidden="true">
                      0{i + 1}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto pt-10">
            <Link
              href="/contact"
              onClick={close}
              className="flex h-14 w-full items-center justify-center rounded-full bg-paper font-medium text-canvas"
            >
              Start a Project
            </Link>
            <a href={`mailto:${site.email}`} className="mt-5 block text-center text-sm text-muted">
              {site.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
