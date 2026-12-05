import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <div className="relative overflow-hidden">
          <Container className="relative flex flex-col items-center pb-32 pt-44 text-center">
            <p className="font-serif text-[9rem] italic leading-none sm:text-[12rem]">404</p>
            <h1 className="mt-6 text-4xl sm:text-5xl">
              We couldn&apos;t find <em>that page</em>
            </h1>
            <p className="mt-5 max-w-md text-muted">
              The page may have moved, or the link might be incorrect. Let&apos;s get you back on track.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/">Back to Home</ButtonLink>
              <ButtonLink href="/contact" variant="secondary" arrow={false}>
                Contact Us
              </ButtonLink>
            </div>
          </Container>
        </div>
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
