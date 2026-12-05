import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import Image from "next/image";
import { ConceptBanner } from "@/components/demo/ConceptBanner";
import { unsplash } from "@/lib/site";
import { BookingDemo } from "./BookingDemo";

/*
 * CONCEPT DEMO — Block & Blade Barbershop is a fictional business.
 * The phone number uses the reserved 555-01xx range and no street address
 * is given, so nothing here points at a real shop.
 */

const display = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--bb-display", display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--bb-sans", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Block & Blade Barbershop — Concept website by KTech Studio" },
  description:
    "A concept website for a fictional Brooklyn barbershop, designed by KTech Studio to show what a small-business website can look like.",
  robots: { index: false, follow: true },
};

const BUSINESS = "Block & Blade Barbershop";
const PHONE = "(718) 555-0139";

const img = {
  hero: { src: unsplash("photo-1605497788044-5a32c7078486"), alt: "Barber styling a client's hair" },
  interior: {
    src: unsplash("photo-1585747860715-2ba37e788b70"),
    alt: "Barbershop interior with leather chairs and brick wall",
  },
  tools: { src: unsplash("photo-1621605815971-fbc98d665033"), alt: "Clippers, scissors and comb on a counter" },
  razor: { src: unsplash("photo-1599351431202-1e0f0137899a"), alt: "Straight razor detailing a fade" },
  g1: { src: unsplash("photo-1647140655214-e4a2d914971f"), alt: "Barber cutting a client's hair with scissors" },
  g2: { src: unsplash("photo-1599011176306-4a96f1516d4d"), alt: "Beard trim with scissors" },
  g3: { src: unsplash("photo-1593702275687-f8b402bf1fb5"), alt: "Fade haircut in progress" },
  g4: { src: unsplash("photo-1568339434343-2a640a1a9946"), alt: "Finished fade with a line design" },
  g5: { src: unsplash("photo-1567894340315-735d7c361db0"), alt: "Barber shaping a client's curls" },
};

const services = [
  { name: "Classic Cut", price: "$35", time: "30 min", note: "Scissor or clipper cut, wash and style" },
  { name: "Skin Fade", price: "$40", time: "45 min", note: "Clean fade, line-up and finish" },
  { name: "Beard Trim", price: "$20", time: "20 min", note: "Shape, line-up and hot towel" },
  { name: "Hot Towel Shave", price: "$35", time: "40 min", note: "Straight razor, hot towels, balm" },
  { name: "Cut + Beard", price: "$55", time: "60 min", note: "Our most-booked combo" },
  { name: "Kids Cut (12 & under)", price: "$25", time: "30 min", note: "Patient, quick and tidy" },
];

const hours = [
  ["Monday – Friday", "9 AM – 8 PM"],
  ["Saturday", "8 AM – 7 PM"],
  ["Sunday", "10 AM – 4 PM"],
];

function Photo({
  photo,
  className = "",
  sizes = "50vw",
  priority = false,
}: {
  photo: { src: string; alt: string };
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

const D = { fontFamily: "var(--bb-display)" } as const;

export default function BlockBladePage() {
  return (
    <div
      className={`${display.variable} ${sans.variable} min-h-dvh bg-[#111] text-[#F2E9DC] [color-scheme:dark]`}
      style={{ fontFamily: "var(--bb-sans), system-ui, sans-serif" }}
    >
      <ConceptBanner business={BUSINESS} />

      <div className="relative">
        {/* Header */}
        <header className="absolute inset-x-0 z-20">
          <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-5 sm:px-8">
            <a href="#top" className="leading-none">
              <span className="block whitespace-nowrap text-3xl tracking-[0.06em] sm:text-4xl" style={D}>
                Block <span className="text-[#C8A15A]">&amp;</span> Blade
              </span>
              <span className="block whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.3em] text-[#F2E9DC]/60 sm:text-[10px] sm:tracking-[0.45em]">
                Barbershop · Brooklyn
              </span>
            </a>
            <nav aria-label="Block & Blade" className="hidden md:block">
              <ul className="flex gap-9 text-sm font-semibold uppercase tracking-[0.15em] text-[#F2E9DC]/80">
                {[
                  ["Services", "#services"],
                  ["Book", "#book"],
                  ["The Shop", "#shop"],
                  ["Visit", "#visit"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="hover:text-[#C8A15A]">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <a
              href="#book"
              className="whitespace-nowrap rounded-lg bg-[#C8A15A] px-4 py-3 text-sm font-bold uppercase tracking-[0.1em] text-[#111] hover:bg-[#D9B46D] sm:px-5"
            >
              Book now
            </a>
          </div>
        </header>

        <main id="top">
          {/* Hero */}
          <section className="relative flex min-h-[92vh] items-end overflow-hidden">
            <Photo photo={img.hero} priority className="absolute inset-0" sizes="100vw" />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/60 to-[#111]/30"
              aria-hidden="true"
            />
            <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:px-8 sm:pb-24">
              <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#C8A15A]">
                Brooklyn&apos;s neighborhood barbershop
              </p>
              <h1
                className="mt-4 text-[5.2rem] leading-[0.85] tracking-[0.01em] sm:text-[8rem] lg:text-[10.5rem]"
                style={D}
              >
                Sharp cuts.
                <br />
                <span className="text-[#C8A15A]">No waiting</span> around.
              </h1>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#book"
                  className="rounded-lg bg-[#C8A15A] px-8 py-4 text-center font-bold uppercase tracking-[0.12em] text-[#111] hover:bg-[#D9B46D]"
                >
                  Book a chair
                </a>
                <a
                  href="#services"
                  className="rounded-lg border border-[#F2E9DC]/30 px-8 py-4 text-center font-bold uppercase tracking-[0.12em] hover:border-[#C8A15A]"
                >
                  View services
                </a>
              </div>
              <ul className="mt-14 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 text-sm sm:grid-cols-3">
                {[
                  ["Open today", "9 AM – 8 PM"],
                  ["Walk-ins", "Welcome when chairs are free"],
                  ["Book online", "In under a minute"],
                ].map(([k, v]) => (
                  <li key={k} className="bg-[#111]/80 px-5 py-4 backdrop-blur">
                    <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#C8A15A]">{k}</span>
                    <span className="mt-1 block text-[#F2E9DC]/85">{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Services */}
          <section id="services" className="scroll-mt-12 py-24 sm:py-32">
            <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#C8A15A]">The menu</p>
                <h2 className="mt-3 text-7xl leading-[0.9] sm:text-8xl" style={D}>
                  Services &amp; prices
                </h2>
                <p className="mt-6 max-w-sm leading-relaxed text-[#F2E9DC]/65">
                  Every cut finishes with a hot towel, a line-up and a style that lasts. Prices include tax; tips
                  appreciated.
                </p>
                <Photo photo={img.tools} className="mt-10 hidden aspect-[4/3] rounded-2xl lg:block" sizes="35vw" />
              </div>
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {services.map((s) => (
                  <li key={s.name} className="flex items-baseline gap-4 py-6">
                    <div className="flex-1">
                      <h3 className="text-4xl tracking-[0.02em]" style={D}>
                        {s.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#F2E9DC]/55">
                        {s.note} · {s.time}
                      </p>
                    </div>
                    <span
                      className="hidden h-px flex-1 translate-y-[-0.4em] border-b border-dashed border-white/15 sm:block"
                      aria-hidden="true"
                    />
                    <span className="text-5xl text-[#C8A15A]" style={D}>
                      {s.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Booking */}
          <section id="book" className="scroll-mt-12 bg-[#0B0B0B] py-24 sm:py-32">
            <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr] lg:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#C8A15A]">Online booking</p>
                <h2 className="mt-3 text-7xl leading-[0.9] sm:text-8xl" style={D}>
                  Grab your chair
                </h2>
                <p className="mt-6 max-w-md leading-relaxed text-[#F2E9DC]/65">
                  Pick your service and a time that works. You&apos;ll get a text reminder the day before — and you can
                  reschedule any time.
                </p>
                <Photo photo={img.razor} className="mt-10 hidden aspect-[16/10] rounded-2xl lg:block" sizes="35vw" />
              </div>
              <BookingDemo services={services.map(({ name, price, time }) => ({ name, price, time }))} />
            </div>
          </section>

          {/* The shop */}
          <section id="shop" className="scroll-mt-12 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                <Photo
                  photo={img.interior}
                  className="aspect-[4/3] rounded-2xl"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#C8A15A]">The shop</p>
                  <h2 className="mt-3 text-7xl leading-[0.9] sm:text-8xl" style={D}>
                    Old-school craft. Modern cuts.
                  </h2>
                  <p className="mt-6 max-w-md leading-relaxed text-[#F2E9DC]/65">
                    Four chairs, good music and barbers who take their time. Whether it&apos;s your regular cut or
                    something new, we&apos;ll get it right — and keep you looking sharp between visits.
                  </p>
                </div>
              </div>

              <h2 className="mt-24 text-6xl sm:text-7xl" style={D}>
                Fresh from the chair
              </h2>
              <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
                {[img.g1, img.g3, img.g4, img.g2, img.g5].map((p, i) => (
                  <li key={p.src} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                    <Photo
                      photo={p}
                      className={`rounded-xl ${i === 0 ? "aspect-square" : "aspect-[4/5]"} md:h-full md:aspect-auto md:min-h-[14rem]`}
                      sizes="(min-width: 768px) 25vw, 50vw"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Visit */}
          <section id="visit" className="scroll-mt-12 border-t border-white/10 bg-[#0B0B0B] py-24 sm:py-32">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-3">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#C8A15A]">Visit us</p>
                <h2 className="mt-3 text-7xl leading-[0.9]" style={D}>
                  Brooklyn, NY
                </h2>
                <p className="mt-6 leading-relaxed text-[#F2E9DC]/65">
                  Steps from the subway, with street parking nearby.
                </p>
                <p className="mt-6 text-4xl text-[#C8A15A]" style={D}>
                  {PHONE}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-[#C8A15A]">Hours</h3>
                <dl className="mt-5 divide-y divide-white/10 border-y border-white/10">
                  {hours.map(([d, h]) => (
                    <div key={d} className="flex justify-between py-4">
                      <dt className="text-[#F2E9DC]/70">{d}</dt>
                      <dd className="font-semibold">{h}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div
                className="relative min-h-[16rem] overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A1A]"
                aria-label="Map area (demo)"
                role="img"
              >
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "linear-gradient(#F2E9DC22 1px, transparent 1px), linear-gradient(90deg, #F2E9DC22 1px, transparent 1px)",
                    backgroundSize: "36px 36px",
                  }}
                />
                <div className="absolute left-[18%] top-0 h-full w-3 rotate-12 bg-[#F2E9DC]/10" />
                <div className="absolute left-0 top-[58%] h-3 w-full -rotate-6 bg-[#F2E9DC]/10" />
                <span
                  className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#C8A15A] text-2xl text-[#111] shadow-lg"
                  style={D}
                >
                  B
                </span>
                <p className="absolute bottom-3 left-4 text-xs text-[#F2E9DC]/50">Map integration goes here</p>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-10 text-sm text-[#F2E9DC]/50 sm:flex-row sm:px-8">
          <p className="text-3xl text-[#F2E9DC]" style={D}>
            Block <span className="text-[#C8A15A]">&amp;</span> Blade
          </p>
          <div className="sm:text-right">
            <p>© Block &amp; Blade Barbershop — a fictional business.</p>
            <p className="mt-1">Concept website by KTech Studio.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
