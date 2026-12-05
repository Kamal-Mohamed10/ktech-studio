import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

/** Shared chrome for the KTech Studio site (not used by the concept demo sites). */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
