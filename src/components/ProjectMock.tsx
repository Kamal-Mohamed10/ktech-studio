import Image from "next/image";
import { photos, type Photo, type Project } from "@/lib/site";

/**
 * Device mockups for portfolio cards: browser windows and phones rendered in
 * HTML/CSS with real photography inside, so they look like actual sites
 * without relying on fake screenshots. Decorative — hidden from screen readers.
 */

function Shot({ photo, className = "" }: { photo: Photo; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={photo.src}
        alt=""
        fill
        sizes="(min-width: 1024px) 30vw, 80vw"
        className="object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0"
      />
    </div>
  );
}

function Browser({
  children,
  url,
  className = "",
  light = false,
}: {
  children: React.ReactNode;
  url: string;
  className?: string;
  light?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-lg shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] ring-1 ${
        light ? "bg-[#fafaf8] ring-black/10" : "bg-[#0d0d0d] ring-white/10"
      } ${className}`}
    >
      <div
        className={`flex h-6 items-center gap-1.5 px-2.5 ${light ? "bg-[#ecebe7]" : "bg-[#1a1a1a]"}`}
      >
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
        <span
          className={`mx-auto rounded px-6 py-0.5 font-mono text-[8px] ${
            light ? "bg-white text-black/50" : "bg-black/40 text-white/40"
          }`}
        >
          {url}
        </span>
      </div>
      {children}
    </div>
  );
}

function PhoneFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[1.4rem] bg-[#111] p-1 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.95)] ring-1 ring-white/15 ${className}`}
    >
      <div className="relative overflow-hidden rounded-[1.15rem]">
        <div className="absolute left-1/2 top-1 z-10 h-2.5 w-10 -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  );
}

/* --- Individual compositions ------------------------------------------- */

function StudioMock() {
  return (
    <div className="relative mx-auto w-[84%] max-w-[36rem]">
      <Browser url="ktechstudio.com">
        <div className="relative aspect-[16/10] bg-[#0a0a0a] p-[5%] text-[#f3f2ee]">
          <div className="flex items-center justify-between text-[7px]">
            <span className="font-medium">
              KTech <span className="font-serif italic">Studio</span>
            </span>
            <span className="hidden gap-3 text-white/50 sm:flex">
              <span>Services</span>
              <span>Pricing</span>
              <span>Work</span>
            </span>
            <span className="rounded-full bg-[#f3f2ee] px-2 py-0.5 text-[6px] text-black">Start a Project</span>
          </div>
          <div className="mt-[7%] grid grid-cols-[1.3fr_1fr] items-end gap-[5%]">
            <p className="text-[clamp(11px,2.3vw,22px)] leading-[0.95] tracking-[-0.04em]">
              Your business deserves more than <span className="font-serif italic">just an online presence.</span>
            </p>
            <Shot photo={photos.heroHands} className="aspect-[4/5] rounded" />
          </div>
        </div>
      </Browser>
    </div>
  );
}

function LeadFlowMock() {
  const rows = [
    ["Website form", "Catering quote", "New"],
    ["Instagram DM", "Weekend booking", "Replied"],
    ["Email", "Office cleaning", "Follow up"],
    ["Website form", "Logo + website", "Won"],
  ];
  return (
    <div className="relative mx-auto w-[84%] max-w-[36rem]">
      <Browser url="app.leadflow · prototype" light>
        <div className="grid aspect-[16/10] grid-cols-[22%_1fr] text-[#0a0a0a]">
          <div className="space-y-1.5 border-r border-black/10 bg-[#f1f0ec] p-2.5 text-[6.5px]">
            <p className="mb-2 font-semibold">Lead Flow</p>
            {["Inbox", "Pipeline", "Follow-ups", "Settings"].map((t, i) => (
              <p key={t} className={`rounded px-1.5 py-1 ${i === 0 ? "bg-black text-white" : "text-black/55"}`}>
                {t}
              </p>
            ))}
          </div>
          <div className="p-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold tracking-tight">Inquiries</p>
              <p className="rounded-full border border-black/15 px-2 py-0.5 text-[6px]">This week</p>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {[
                ["New", "12"],
                ["Awaiting reply", "4"],
                ["Follow-ups due", "3"],
              ].map(([k, v]) => (
                <div key={k} className="rounded border border-black/10 p-1.5">
                  <p className="text-[5.5px] text-black/50">{k}</p>
                  <p className="text-[11px] font-semibold tracking-tight">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-2.5 divide-y divide-black/[0.07] rounded border border-black/10 text-[6px]">
              {rows.map(([src, what, status]) => (
                <div key={what} className="grid grid-cols-[1fr_1.3fr_auto] items-center gap-2 px-2 py-1.5">
                  <span className="text-black/50">{src}</span>
                  <span className="font-medium">{what}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[5.5px] ${
                      status === "New" ? "bg-black text-white" : "border border-black/15 text-black/70"
                    }`}
                  >
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Browser>
      <PhoneFrame className="absolute -bottom-6 -right-3 w-[24%] sm:-right-6">
        <div className="aspect-[9/19] bg-[#fafaf8] px-1.5 pt-5 text-[#0a0a0a]">
          <div className="rounded-lg bg-white p-1.5 shadow ring-1 ring-black/5">
            <p className="text-[5px] text-black/50">LEAD FLOW · now</p>
            <p className="mt-0.5 text-[6.5px] font-semibold leading-tight">New inquiry from your website</p>
          </div>
          <div className="mt-1.5 rounded-lg bg-white p-1.5 shadow ring-1 ring-black/5">
            <p className="text-[5px] text-black/50">Reminder</p>
            <p className="mt-0.5 text-[6.5px] font-semibold leading-tight">Follow up: office cleaning quote</p>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}

function ConceptMock({
  photo,
  url,
  brand,
  headline,
  cta,
  serif = true,
  light = false,
  mobileLine,
}: {
  photo: Photo;
  url: string;
  brand: string;
  headline: React.ReactNode;
  cta: string;
  serif?: boolean;
  light?: boolean;
  mobileLine: string;
}) {
  const ink = light ? "text-[#141414]" : "text-[#f5f3ee]";
  return (
    <div className="relative mx-auto w-[84%] max-w-[36rem]">
      <Browser url={url} light={light}>
        <div className={`relative aspect-[16/10] ${light ? "bg-[#fafaf8]" : "bg-black"} ${ink}`}>
          <div className="absolute inset-0 grid grid-cols-[1fr_1.15fr]">
            <div className="flex flex-col p-[6%]">
              <div className="flex items-center justify-between text-[7px]">
                <span className={`font-semibold ${serif ? "font-serif text-[10px] italic" : "tracking-[0.2em] uppercase"}`}>
                  {brand}
                </span>
              </div>
              <p className={`mt-auto text-[clamp(10px,2vw,19px)] leading-[0.98] tracking-[-0.03em] ${serif ? "font-serif" : "font-medium"}`}>
                {headline}
              </p>
              <span
                className={`mt-[8%] w-fit rounded-full px-2.5 py-1 text-[6.5px] font-medium ${
                  light ? "bg-[#141414] text-white" : "bg-[#f5f3ee] text-black"
                }`}
              >
                {cta}
              </span>
            </div>
            <Shot photo={photo} className="h-full" />
          </div>
        </div>
      </Browser>
      <PhoneFrame className="absolute -bottom-6 -right-3 w-[24%] sm:-right-6">
        <div className={`relative aspect-[9/19] ${light ? "bg-[#fafaf8]" : "bg-black"} ${ink}`}>
          <Shot photo={photo} className="h-[52%]" />
          <div className="p-2">
            <p className={`text-[7px] font-semibold leading-tight ${serif ? "font-serif italic" : ""}`}>{brand}</p>
            <p className="mt-1 text-[5.5px] leading-snug opacity-60">{mobileLine}</p>
            <span
              className={`mt-2 block rounded-full py-1 text-center text-[5.5px] ${
                light ? "bg-[#141414] text-white" : "bg-[#f5f3ee] text-black"
              }`}
            >
              {cta}
            </span>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}

export function ProjectMock({ kind }: { kind: Project["mock"] }) {
  switch (kind) {
    case "studio":
      return <StudioMock />;
    case "leadflow":
      return <LeadFlowMock />;
    case "barber":
      return (
        <ConceptMock
          photo={photos.barber}
          url="northsidebarber.co"
          brand="Northside Barber Co."
          headline={
            <>
              Sharp cuts.
              <br />
              <em>No waiting around.</em>
            </>
          }
          cta="Book a chair"
          mobileLine="Cuts, fades & beard trims. Book online in under a minute."
        />
      );
    case "cafe":
      return (
        <ConceptMock
          photo={photos.cafe}
          url="harvesttable.cafe"
          brand="Harvest Table"
          headline={
            <>
              Good coffee,
              <br />
              <em>slow mornings.</em>
            </>
          }
          cta="See the menu"
          light
          mobileLine="Open daily 7–3. Seasonal menu and catering for small events."
        />
      );
    case "cleaning":
      return (
        <ConceptMock
          photo={photos.cleaning}
          url="brightpathclean.com"
          brand="BRIGHTPATH"
          serif={false}
          light
          headline={
            <>
              A spotless home,
              <br />
              without the weekend.
            </>
          }
          cta="Get a free quote"
          mobileLine="Tell us about your space and get a quote within one business day."
        />
      );
  }
}
