import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import Image from "next/image";
import { ConceptBanner } from "@/components/demo/ConceptBanner";
import { DemoForm } from "@/components/demo/DemoForm";
import { unsplash } from "@/lib/site";

/*
 * CONCEPT DEMO — Hudson & Hale Cleaning Co. is a fictional business.
 * Phone numbers use the reserved 555-01xx range and the email uses the
 * reserved .example domain, so nothing here points at a real company.
 */

const display = Fraunces({ subsets: ["latin"], variable: "--hh-display", display: "swap" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--hh-sans", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Hudson & Hale Cleaning Co. — Concept website by KTech Studio" },
  description:
    "A concept website for a fictional NYC cleaning company, designed by KTech Studio to show what a small-business website can look like.",
  robots: { index: false, follow: true },
};

const BUSINESS = "Hudson & Hale Cleaning Co.";
const PHONE = "(212) 555-0182";
const EMAIL = "hello@hudsonhale.example";

const img = {
  hero: { src: unsplash("photo-1638454795595-0a0abf68614d"), alt: "Bright, freshly cleaned New York loft apartment" },
  kitchen: { src: unsplash("photo-1593853761096-d0423b545cf9"), alt: "Spotless white kitchen" },
  mopping: { src: unsplash("photo-1758273238415-01ec03d9ef27"), alt: "Cleaner mopping a bright living room" },
  wiping: { src: unsplash("photo-1585421514284-efb74c2b69ba"), alt: "Gloved hands wiping a surface" },
  stairs: { src: unsplash("photo-1646980241033-cd7abda2ee88"), alt: "Cleaner carrying supplies up a staircase" },
  vacuum: { src: unsplash("photo-1686178827149-6d55c72d81df"), alt: "Vacuuming an office chair" },
  living: { src: unsplash("photo-1665249934445-1de680641f50"), alt: "Sunlit living room" },
};

const services = [
  {
    title: "Standard Clean",
    price: "from $120",
    body: "Kitchens, bathrooms, floors, dusting and tidying — the regular reset your home deserves.",
    photo: img.mopping,
  },
  {
    title: "Deep Clean",
    price: "from $220",
    body: "Baseboards, grout, inside appliances and the corners that get skipped. Ideal for a first visit.",
    photo: img.wiping,
  },
  {
    title: "Move-In / Move-Out",
    price: "from $260",
    body: "Empty-apartment cleaning that gets your deposit back — or your new place ready on day one.",
    photo: img.stairs,
  },
  {
    title: "Office Cleaning",
    price: "custom quote",
    body: "After-hours cleaning for studios, small offices and shopfronts, on a schedule that suits you.",
    photo: img.vacuum,
  },
];

const prices = [
  ["Studio / 1 bedroom", "$120"],
  ["2 bedrooms", "$160"],
  ["3 bedrooms", "$210"],
  ["4+ bedrooms", "Quote"],
];

const addOns = [
  ["Inside the fridge", "+$30"],
  ["Inside the oven", "+$30"],
  ["Interior windows", "+$40"],
  ["Laundry & folding", "+$25"],
];

const steps = [
  ["Get a quote", "Tell us about your space. We'll confirm a fixed price — no surprises at the door."],
  ["Pick a time", "Choose a morning or afternoon window that fits your week, including weekends."],
  ["Come home to clean", "The same friendly crew each visit, with eco-friendly supplies brought to you."],
];

const faqs = [
  [
    "Do I need to be home?",
    "No. Many clients leave a key with the doorman or use a lockbox. We'll confirm access when you book.",
  ],
  [
    "Do you bring supplies?",
    "Yes — we bring eco-friendly products and equipment. Prefer your own products? Just let us know.",
  ],
  ["What if I need to reschedule?", "Reschedule for free with 24 hours' notice by phone, text or email."],
  ["Which areas do you cover?", "All five boroughs: Manhattan, Brooklyn, Queens, the Bronx and Staten Island."],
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
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

const field =
  "mt-2 w-full rounded-xl border border-[#13201F]/15 bg-white px-4 py-3 text-[#13201F] placeholder:text-[#13201F]/40 focus:border-[#134E4A] focus:outline-none focus:ring-4 focus:ring-[#134E4A]/10";

export default function HudsonHalePage() {
  return (
    <div
      className={`${display.variable} ${sans.variable} min-h-dvh bg-[#F7F5F0] text-[#13201F] [color-scheme:light]`}
      style={{ fontFamily: "var(--hh-sans), system-ui, sans-serif" }}
    >
      <ConceptBanner business={BUSINESS} />

      {/* Header */}
      <header className="border-b border-[#13201F]/10 bg-[#F7F5F0]/90 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#134E4A] text-lg text-[#F7F5F0]"
              style={{ fontFamily: "var(--hh-display)" }}
            >
              H
            </span>
            <span className="leading-tight">
              <span className="block whitespace-nowrap text-lg sm:text-xl" style={{ fontFamily: "var(--hh-display)" }}>
                Hudson &amp; Hale
              </span>
              <span className="block whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.2em] text-[#134E4A] sm:text-[10px] sm:tracking-[0.25em]">
                Cleaning Co. · NYC
              </span>
            </span>
          </a>
          <nav aria-label="Hudson & Hale" className="hidden lg:block">
            <ul className="flex gap-8 text-sm font-medium text-[#13201F]/75">
              {[
                ["Services", "#services"],
                ["Pricing", "#pricing"],
                ["How it works", "#how"],
                ["Areas", "#areas"],
                ["FAQ", "#faq"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="hover:text-[#134E4A]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-4">
            <a href="#quote" className="hidden text-sm font-semibold text-[#134E4A] sm:block">
              {PHONE}
            </a>
            <a
              href="#quote"
              className="whitespace-nowrap rounded-full bg-[#134E4A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0F3D3A] sm:px-5"
            >
              <span className="sm:hidden">Free quote</span>
              <span className="hidden sm:inline">Get a free quote</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#CDEBD8] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#134E4A]">
              Home &amp; office cleaning · All five boroughs
            </p>
            <h1
              className="mt-6 text-5xl leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-7xl"
              style={{ fontFamily: "var(--hh-display)" }}
            >
              A spotless home, <em className="text-[#134E4A]">without giving up</em> your weekend.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#13201F]/70">
              Reliable, detail-obsessed cleaning for New York apartments and small offices. Fixed prices, flexible
              scheduling and the same friendly crew every visit.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#quote"
                className="rounded-full bg-[#134E4A] px-7 py-4 text-center font-semibold text-white hover:bg-[#0F3D3A]"
              >
                Get a free quote
              </a>
              <a
                href="#pricing"
                className="rounded-full border border-[#13201F]/20 px-7 py-4 text-center font-semibold hover:border-[#134E4A]"
              >
                See pricing
              </a>
            </div>
            <ul className="mt-10 grid gap-3 text-sm text-[#13201F]/75 sm:grid-cols-3">
              {["Eco-friendly supplies", "Same crew every visit", "Free rescheduling"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-[#134E4A] text-[10px] text-white"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <Photo
              photo={img.hero}
              priority
              className="aspect-[4/5] rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute -bottom-6 left-6 rounded-2xl bg-white p-5 shadow-xl shadow-[#13201F]/10 sm:left-auto sm:right-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#13201F]/50">Next available</p>
              <p className="mt-1 text-2xl" style={{ fontFamily: "var(--hh-display)" }}>
                Tomorrow, 9:00 AM
              </p>
              <p className="mt-1 text-sm text-[#13201F]/60">Manhattan &amp; Brooklyn</p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-16 bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#134E4A]">Our services</p>
                <h2
                  className="mt-4 max-w-xl text-4xl leading-tight sm:text-5xl"
                  style={{ fontFamily: "var(--hh-display)" }}
                >
                  Cleaning that fits the way you live.
                </h2>
              </div>
              <p className="max-w-sm text-[#13201F]/65">
                Every service is priced upfront and backed by our re-clean promise: not right, we&apos;ll come back.
              </p>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s) => (
                <article
                  key={s.title}
                  className="group overflow-hidden rounded-3xl border border-[#13201F]/10 bg-[#F7F5F0]"
                >
                  <Photo photo={s.photo} className="aspect-[4/3]" sizes="(min-width: 1024px) 25vw, 50vw" />
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#134E4A]">{s.price}</p>
                    <h3 className="mt-2 text-2xl" style={{ fontFamily: "var(--hh-display)" }}>
                      {s.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#13201F]/65">{s.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-16 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#134E4A]">Simple pricing</p>
              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl" style={{ fontFamily: "var(--hh-display)" }}>
                Know the price before we knock.
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-[#13201F]/65">
                Standard clean prices by home size. Deep cleans and move-outs are quoted after a few quick questions.
              </p>
              <Photo photo={img.kitchen} className="mt-10 hidden aspect-[16/10] rounded-3xl lg:block" sizes="40vw" />
            </div>
            <div className="grid gap-6">
              <div className="rounded-3xl bg-[#134E4A] p-8 text-[#F7F5F0] sm:p-10">
                <h3 className="text-2xl" style={{ fontFamily: "var(--hh-display)" }}>
                  Standard clean
                </h3>
                <ul className="mt-6 divide-y divide-white/15">
                  {prices.map(([k, v]) => (
                    <li key={k} className="flex items-center justify-between py-4">
                      <span className="text-white/80">{k}</span>
                      <span className="text-2xl" style={{ fontFamily: "var(--hh-display)" }}>
                        {v}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#quote"
                  className="mt-8 block rounded-full bg-[#F7F5F0] py-4 text-center font-semibold text-[#134E4A] hover:bg-white"
                >
                  Book a standard clean
                </a>
              </div>
              <div className="rounded-3xl border border-[#13201F]/10 bg-white p-8 sm:p-10">
                <h3 className="text-2xl" style={{ fontFamily: "var(--hh-display)" }}>
                  Popular add-ons
                </h3>
                <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                  {addOns.map(([k, v]) => (
                    <li
                      key={k}
                      className="flex items-center justify-between border-b border-[#13201F]/10 py-3.5 text-sm"
                    >
                      <span className="text-[#13201F]/75">{k}</span>
                      <span className="font-semibold text-[#134E4A]">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-16 bg-[#13201F] py-20 text-[#F7F5F0] sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CDEBD8]">How it works</p>
            <h2
              className="mt-4 max-w-2xl text-4xl leading-tight sm:text-5xl"
              style={{ fontFamily: "var(--hh-display)" }}
            >
              Booked in two minutes. <em className="text-[#CDEBD8]">Clean for days.</em>
            </h2>
            <ol className="mt-14 grid gap-6 md:grid-cols-3">
              {steps.map(([title, body], i) => (
                <li key={title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                  <span
                    className="text-6xl text-[#CDEBD8]"
                    style={{ fontFamily: "var(--hh-display)" }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-6 text-2xl" style={{ fontFamily: "var(--hh-display)" }}>
                    {title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-white/65">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Areas */}
        <section id="areas" className="scroll-mt-16 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <Photo photo={img.living} className="aspect-[4/3] rounded-3xl" sizes="(min-width: 1024px) 50vw, 100vw" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#134E4A]">Service areas</p>
              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl" style={{ fontFamily: "var(--hh-display)" }}>
                Proudly cleaning all five boroughs.
              </h2>
              <ul className="mt-8 flex flex-wrap gap-3">
                {["Manhattan", "Brooklyn", "Queens", "The Bronx", "Staten Island"].map((b) => (
                  <li
                    key={b}
                    className="rounded-full border border-[#134E4A]/25 bg-white px-5 py-2.5 font-medium text-[#134E4A]"
                  >
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-md leading-relaxed text-[#13201F]/65">
                Walk-ups, doorman buildings, brownstones and lofts — we know how to work around NYC buildings, elevators
                and parking.
              </p>
            </div>
          </div>
        </section>

        {/* Quote form */}
        <section id="quote" className="scroll-mt-16 bg-white py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#134E4A]">Free quote</p>
              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl" style={{ fontFamily: "var(--hh-display)" }}>
                Get your price in one business day.
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-[#13201F]/65">
                Tell us a little about your space and we&apos;ll reply with a fixed quote and the next available times.
              </p>
              <dl className="mt-10 space-y-5">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-[#13201F]/50">Call or text</dt>
                  <dd className="mt-1 text-2xl" style={{ fontFamily: "var(--hh-display)" }}>
                    {PHONE}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-[#13201F]/50">Email</dt>
                  <dd className="mt-1 text-lg">{EMAIL}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-[#13201F]/50">Hours</dt>
                  <dd className="mt-1 text-lg">Mon–Sat, 8 AM – 7 PM</dd>
                </div>
              </dl>
            </div>

            <DemoForm
              className="grid gap-5 rounded-3xl border border-[#13201F]/10 bg-[#F7F5F0] p-6 sm:grid-cols-2 sm:p-10"
              submitLabel="Request my free quote"
              buttonClassName="rounded-full bg-[#134E4A] px-7 py-4 font-semibold text-white hover:bg-[#0F3D3A] sm:col-span-2"
              noticeClassName="text-sm text-[#134E4A] sm:col-span-2 empty:hidden"
            >
              <label className="text-sm font-medium">
                Full name
                <input className={field} name="name" autoComplete="off" required placeholder="Your name" />
              </label>
              <label className="text-sm font-medium">
                Phone
                <input className={field} name="phone" type="tel" autoComplete="off" placeholder="(212) 555-0100" />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Email
                <input
                  className={field}
                  name="email"
                  type="email"
                  autoComplete="off"
                  required
                  placeholder="you@example.com"
                />
              </label>
              <label className="text-sm font-medium">
                Borough
                <select className={field} name="borough" defaultValue="Manhattan">
                  {["Manhattan", "Brooklyn", "Queens", "The Bronx", "Staten Island"].map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Home size
                <select className={field} name="size" defaultValue="1 bedroom">
                  {["Studio", "1 bedroom", "2 bedrooms", "3 bedrooms", "4+ bedrooms", "Office"].map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Service
                <select className={field} name="service" defaultValue="Standard Clean">
                  {services.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                Preferred date
                <input className={field} name="date" type="date" />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Anything we should know?
                <textarea className={field} name="notes" rows={3} placeholder="Pets, parking, building access…" />
              </label>
            </DemoForm>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-16 py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2 className="text-center text-4xl sm:text-5xl" style={{ fontFamily: "var(--hh-display)" }}>
              Questions, answered.
            </h2>
            <div className="mt-12 divide-y divide-[#13201F]/10 border-y border-[#13201F]/10">
              {faqs.map(([q, a]) => (
                <details key={q} className="group py-2">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                    {q}
                    <span
                      className="text-2xl text-[#134E4A] transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 leading-relaxed text-[#13201F]/65">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#13201F] text-[#F7F5F0]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
          <div>
            <p className="text-2xl" style={{ fontFamily: "var(--hh-display)" }}>
              Hudson &amp; Hale
            </p>
            <p className="mt-2 text-sm text-white/60">Home &amp; office cleaning across New York City.</p>
          </div>
          <div className="text-sm text-white/70">
            <p>{PHONE}</p>
            <p className="mt-1">{EMAIL}</p>
            <p className="mt-1">Mon–Sat, 8 AM – 7 PM</p>
          </div>
          <div className="text-sm text-white/50 md:text-right">
            <p>© Hudson &amp; Hale Cleaning Co. — a fictional business.</p>
            <p className="mt-1">Concept website by KTech Studio.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
