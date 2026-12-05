import type { Metadata } from "next";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="relative overflow-hidden">
      <div className="glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative flex flex-col items-center py-32 text-center">
        <p className="font-display text-7xl font-semibold text-gradient">404</p>
        <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">We couldn&apos;t find that page</h1>
        <p className="mt-4 max-w-md text-ink-muted">
          The page may have moved, or the link might be incorrect. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" arrow>
            Back to Home
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact Us
          </ButtonLink>
        </div>
      </Container>
    </div>
  );
}
