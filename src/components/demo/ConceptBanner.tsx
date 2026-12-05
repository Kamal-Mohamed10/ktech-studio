import Link from "next/link";

/**
 * Fixed strip shown on every concept demo site, so nobody mistakes the
 * fictional business for a real one.
 */
export function ConceptBanner({ business }: { business: string }) {
  return (
    <div
      role="note"
      className="sticky top-0 z-[70] border-b border-white/10 bg-[#0A0A0A] text-[#F3F2EE]"
      style={{ fontFamily: "var(--font-geist), system-ui, sans-serif" }}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2.5 text-xs sm:px-8">
        <p>
          <span className="mr-2 rounded-full bg-[#F3F2EE] px-2 py-0.5 font-medium text-[#0A0A0A]">Concept</span>
          <span className="text-white/70">
            {business} is a fictional business. This is a demo website designed by KTech Studio.
          </span>
        </p>
        <Link href="/work#concepts" className="font-medium underline-offset-4 hover:underline">
          ← Back to KTech Studio
        </Link>
      </div>
    </div>
  );
}
