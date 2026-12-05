import type { Project } from "@/lib/site";

/**
 * Lightweight, CSS-drawn previews for portfolio cards. They are illustrative
 * layouts (no fake screenshots), sized to stay crisp and fast on every screen.
 */

function Frame({ children, tint }: { children: React.ReactNode; tint: string }) {
  return (
    <div
      className={`relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 ${tint}`}
      aria-hidden="true"
    >
      <div className="flex h-6 items-center gap-1.5 border-b border-white/10 bg-black/20 px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
        <span className="ml-3 h-2 w-24 rounded-full bg-white/10" />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-6 p-4">{children}</div>
    </div>
  );
}

const Bar = ({ w, className = "bg-white/20" }: { w: string; className?: string }) => (
  <div className={`h-2 rounded-full ${className}`} style={{ width: w }} />
);

export function ProjectMock({ kind }: { kind: Project["mock"] }) {
  switch (kind) {
    case "studio":
      return (
        <Frame tint="bg-gradient-to-br from-navy-700 via-navy-900 to-navy-950">
          <div className="flex items-center justify-between">
            <div className="h-3 w-14 rounded bg-sky/70" />
            <div className="flex gap-2">
              <Bar w="1.5rem" />
              <Bar w="1.5rem" />
              <Bar w="1.5rem" />
              <div className="h-2.5 w-8 rounded-full bg-brand" />
            </div>
          </div>
          <div className="mt-5 space-y-2">
            <div className="h-3 w-3/4 rounded bg-ink/80" />
            <div className="h-3 w-1/2 rounded bg-gradient-to-r from-sky to-brand" />
            <Bar w="60%" className="mt-3 bg-white/15" />
          </div>
          <div className="mt-4 flex gap-2">
            <div className="h-4 w-16 rounded-full bg-brand" />
            <div className="h-4 w-16 rounded-full border border-sky/40" />
          </div>
          <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-10 rounded-lg border border-sky/20 bg-white/[0.04]" />
            ))}
          </div>
        </Frame>
      );
    case "leadflow":
      return (
        <Frame tint="bg-gradient-to-br from-navy-800 to-navy-950">
          <div className="grid h-full grid-cols-[28%_1fr] gap-3">
            <div className="space-y-2 rounded-lg bg-white/[0.04] p-2">
              <div className="h-2.5 w-3/4 rounded bg-sky/70" />
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`h-2 rounded ${i === 0 ? "bg-brand/70" : "bg-white/15"}`} />
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["bg-sky/70", "bg-warning/70", "bg-success/70"].map((c, col) => (
                <div key={c} className="space-y-1.5 rounded-lg bg-white/[0.03] p-1.5">
                  <div className={`h-1.5 w-1/2 rounded ${c}`} />
                  {Array.from({ length: 3 - col + 1 }).map((_, i) => (
                    <div key={i} className="rounded-md border border-white/10 bg-white/[0.06] p-1.5">
                      <div className="h-1.5 w-3/4 rounded bg-white/30" />
                      <div className="mt-1 h-1 w-1/2 rounded bg-white/15" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Frame>
      );
    case "barber":
      return (
        <Frame tint="bg-gradient-to-br from-[#1f1a17] to-[#0f0c0a]">
          <div className="flex h-full gap-3">
            <div className="flex-1">
              <div className="h-3 w-2/3 rounded bg-[#e9c79a]" />
              <Bar w="80%" className="mt-2 bg-white/20" />
              <div className="mt-4 space-y-2">
                {["Classic cut", "Skin fade", "Beard trim"].map((s) => (
                  <div key={s} className="flex items-center justify-between rounded-md bg-white/[0.05] px-2 py-1.5">
                    <div className="h-1.5 w-12 rounded bg-white/40" />
                    <div className="h-1.5 w-5 rounded bg-[#e9c79a]/80" />
                  </div>
                ))}
              </div>
            </div>
            <div className="w-[38%] rounded-lg border border-[#e9c79a]/30 bg-white/[0.04] p-2">
              <div className="h-2 w-3/4 rounded bg-white/40" />
              <div className="mt-2 grid grid-cols-4 gap-1">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className={`h-3 rounded-sm ${i === 6 ? "bg-[#e9c79a]" : "bg-white/10"}`} />
                ))}
              </div>
              <div className="mt-3 h-4 rounded-full bg-[#e9c79a]" />
            </div>
          </div>
        </Frame>
      );
    case "cafe":
      return (
        <Frame tint="bg-gradient-to-br from-[#2a2118] to-[#16110c]">
          <div className="h-3 w-1/2 rounded bg-[#f3d9b1]" />
          <Bar w="35%" className="mt-2 bg-white/25" />
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="overflow-hidden rounded-lg bg-white/[0.05]">
                <div className="h-8 bg-gradient-to-br from-[#c98b4e]/60 to-[#7a4a25]/60" />
                <div className="space-y-1 p-1.5">
                  <div className="h-1.5 w-3/4 rounded bg-white/35" />
                  <div className="h-1.5 w-1/3 rounded bg-[#f3d9b1]/70" />
                </div>
              </div>
            ))}
          </div>
          <div className="absolute inset-x-4 bottom-4 flex gap-2">
            <div className="h-8 flex-1 rounded-lg bg-[#3b6b4f]/50" />
            <div className="h-8 w-1/3 rounded-lg bg-white/[0.06]" />
          </div>
        </Frame>
      );
    case "cleaning":
      return (
        <Frame tint="bg-gradient-to-br from-[#0f2b2a] to-[#081716]">
          <div className="grid h-full grid-cols-2 gap-3">
            <div>
              <div className="h-3 w-4/5 rounded bg-[#7ee0c9]" />
              <Bar w="90%" className="mt-2 bg-white/20" />
              <Bar w="70%" className="mt-1.5 bg-white/20" />
              <div className="mt-4 h-4 w-20 rounded-full bg-[#2fb79a]" />
            </div>
            <div className="space-y-2 rounded-lg border border-[#7ee0c9]/25 bg-white/[0.04] p-2.5">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className={`h-1.5 flex-1 rounded ${i < 2 ? "bg-[#7ee0c9]" : "bg-white/15"}`} />
                ))}
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-4 rounded-md border border-white/10 bg-white/[0.05]" />
              ))}
              <div className="h-4 rounded-md bg-[#2fb79a]/80" />
            </div>
          </div>
        </Frame>
      );
  }
}
