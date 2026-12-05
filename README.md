# KTech Studio — Website

The official website for **KTech Studio**: *Build smarter. Grow further.*
A digital solutions partner for small businesses.

Built with **Next.js 16** (App Router), **React 19**, **Tailwind CSS 4** and TypeScript.

## Pages

| Route       | Purpose                                                                    |
| ----------- | -------------------------------------------------------------------------- |
| `/`         | Home: hero, common challenges, services, featured work, process, CTA       |
| `/services` | The three service categories, with anchors `#websites`, `#automation`, `#growth` |
| `/pricing`  | Starting packages, Website Care plan, pricing notes, FAQs                  |
| `/work`     | Portfolio: Website Projects, Digital Products & Automation, Concept Designs |
| `/about`    | Who KTech Studio is and how it works                                       |
| `/contact`  | Inquiry form with real server-side submission                              |

Also generated: `sitemap.xml`, `robots.txt`, a favicon (`src/app/icon.svg`) and a social share image (`src/app/opengraph-image.tsx`).

## Concept demo sites

Two full demo websites for **fictional** businesses show prospects what their own site could look like:

| Route | Business |
| ----- | -------- |
| `/concepts/hudson-hale-cleaning` | Hudson & Hale Cleaning Co. — NYC home & office cleaning |
| `/concepts/block-blade-barbershop` | Block & Blade Barbershop — Brooklyn barbershop |

They live in `src/app/(demos)/` and use their own fonts and colors, without the KTech header and footer (the KTech pages are in `src/app/(site)/`). Every demo:

- shows a fixed banner saying it's a concept for a fictional business, with a link back to KTech Studio;
- uses reserved `555-01xx` phone numbers and `.example` email addresses, and gives no street address;
- has forms and booking that work on screen but **never send data**;
- is marked `noindex`, so search engines don't list it as a real business.

Portfolio cards use screenshots of the demos in `public/work/`. If you change a demo, retake its screenshot from a production build (`npm run build && npm start`) so the dev badge doesn't appear.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build` (production build), `npm start` (serve the build), `npm run lint`.

## Editing content

Almost all copy lives in **`src/lib/site.ts`**: business details, email, navigation, services, process steps, pricing packages, the pricing note, contact-form service options, and portfolio projects. Change it there and every page updates.

Portfolio rule: only add real KTech Studio work, independently built products, or **clearly labeled** concept designs. Never add invented clients, testimonials, or results. Add a testimonials section only once you have genuine, approved testimonials.

## Contact form setup

Every inquiry submitted on `/contact` is emailed to the business through [Resend](https://resend.com). The form posts to a Server Action (`src/app/(site)/contact/actions.ts`), validates on both browser and server (`src/lib/contact.ts`), and calls Resend's REST API directly, so no extra package is needed. The email's **Reply-To** is the visitor's address, so you can just hit Reply.

**Until `RESEND_API_KEY` is set, nothing is delivered.** The form tells visitors plainly that their message wasn't sent and offers a pre-filled email link plus Instagram (follow / DM). The server also logs a warning. It never pretends a submission went through.

### Quick start (5 minutes, no domain needed)

1. Sign up at [resend.com](https://resend.com) **using `adenyaroerealty@gmail.com`** (the inbox that should receive inquiries).
2. In Resend, go to **API Keys → Create API Key** (permission: *Sending access*) and copy it.
3. In Vercel → this project → **Settings → Environment Variables**, add `RESEND_API_KEY` with that value (Production and Preview).
4. Redeploy, then send yourself a test inquiry from `/contact`.

That's it. With no other settings, inquiries go to the business email in `src/lib/site.ts` and are sent from Resend's test sender `onboarding@resend.dev`. Resend only lets that sender deliver to the email your Resend account was created with, which is why step 1 matters.

### Later: your own domain (recommended)

Once you have a domain, verify it in Resend (**Domains → Add domain**, then add the DNS records it shows) and set:

| Variable                    | Example                               | Purpose                                                   |
| --------------------------- | ------------------------------------- | --------------------------------------------------------- |
| `CONTACT_FROM_EMAIL`        | `KTech Studio <hello@yourdomain.com>` | Send from your own domain (better deliverability).        |
| `CONTACT_TO_EMAIL`          | `you@yourdomain.com, partner@…`       | Change or add inboxes that receive inquiries.             |
| `CONTACT_SEND_CONFIRMATION` | `true`                                | Also email the visitor a "we received your inquiry" note with a link to Instagram. |

Want a different provider (Formspree, SendGrid, Postmark, a CRM)? Replace the `sendEmail` function in `src/app/(site)/contact/actions.ts`. Nothing else needs to change.

Built-in spam protection is a hidden honeypot field. If spam becomes a problem, add rate limiting (for example with Vercel's firewall) or a CAPTCHA service.

### Instagram

The Instagram account (`site.instagram`, `site.instagramDm` in `src/lib/site.ts`) appears on the contact page, after a successful inquiry, in the "not sent" fallback, and in the footer. "Send us a DM" uses Instagram's official `ig.me/m/<handle>` link, which opens a direct message in the app or website.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repo. The defaults (Framework: Next.js, `npm run build`) are correct.
3. Add the environment variables above.
4. Deploy. Add your custom domain under Project → Settings → Domains, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## Project structure

```
src/
  app/
    layout.tsx            Root layout: fonts, metadata, header, footer
    globals.css           Design tokens (colors, fonts) and shared styles
    page.tsx              Home
    services/ pricing/ work/ about/ contact/   Pages
    contact/actions.ts    Server Action that emails inquiries via Resend
    contact/ContactForm.tsx  Accessible client-side form
    sitemap.ts robots.ts icon.svg opengraph-image.tsx not-found.tsx
  components/             Reusable UI: Header, Footer, Logo, Icon, ui, sections, ProjectCard, ProjectMock
  lib/
    site.ts               All site content and configuration
    contact.ts            Shared form validation and types
```

## Design system

- **Palette:** strictly black and white. Off-black `#0A0A0A` (`canvas`), off-white `#F3F2EE` (`paper`) and greys (`muted`, `faint`), defined as Tailwind theme tokens in `globals.css`. Sections alternate between dark and light.
- **Type:** Geist for headings and body, Instrument Serif italic for editorial accents (any `<em>` inside a heading), and Geist Mono for small labels. All are self-hosted via `next/font`.
- **Texture:** a fine film-grain overlay, frosted-glass panels (`.glass`, `.glass-dark`), and black-and-white photography (`.photo`).
- **Photography:** from [Unsplash](https://unsplash.com/license) (free to use, no attribution required), listed in `photos` in `src/lib/site.ts`. To use your own, put images in `public/photos/` and change the `src` values to paths like `/photos/studio.jpg`. Portfolio mockups use these photos inside CSS-drawn browser and phone frames.
- **Motion** is subtle and switched off for visitors who prefer reduced motion. Scroll reveals use CSS scroll-driven animations, so content is always visible in browsers without support.
