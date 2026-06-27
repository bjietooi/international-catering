# International Catering — Website

A complete modern redesign for **International Catering** — Halal-certified buffet & event catering in Singapore since 2000. *“Great Food, Thoughtful Service.”*

Built with **React + Vite + Tailwind CSS**. Elegant, appetizing aesthetic: warm charcoal & cream with a gold accent, Cormorant Garamond display type over Inter.

## Quick start

```bash
npm install      # install dependencies
npm run dev      # start the dev server → http://localhost:5173
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## Pages

| Route        | Page         | Highlights |
|--------------|--------------|------------|
| `/`          | Home         | Full-bleed hero, services, menu preview, stats, process, testimonials, client marquee, journal |
| `/about`     | About        | Brand story, mission/vision/values, timeline, founder spotlight, certifications |
| `/menu`      | Menus        | All 7 menu categories with sample dishes, pricing, custom-menu callout |
| `/faqs`      | FAQs         | Accordion of common questions, contact prompt |
| `/articles`  | Journal      | Filterable article grid + featured post + newsletter |
| `/contact`   | Contact      | Working enquiry form, contact details, opening hours, map |
| `/order/:slug` | Order (mock) | Build-your-buffet selector, live total, event form, T&Cs, PayNow — mock of the live Menu B order page |

## Project structure

```
src/
├─ main.jsx              # entry + BrowserRouter
├─ App.jsx               # routes
├─ index.css            # Tailwind + design-system classes (.btn, .eyebrow, .reveal …)
├─ data/content.js      # SINGLE SOURCE OF TRUTH — all copy, menus, FAQs, articles, contact
├─ components/          # Header, Footer, Layout, Section, Button, Icon, Img, Reveal,
│                       #   PageHero, CTASection, StatCounter, MenuCard, ServiceCard,
│                       #   ArticleCard, Accordion, Logo, ScrollToTop
└─ pages/               # Home, About, Menu, Faqs, Articles, Contact, NotFound
```

## Editing content

Almost everything you'd want to change — company details, contact info, menus, prices,
FAQs, articles, testimonials, client list — lives in **`src/data/content.js`**. Update it
there and every page reflects the change.

## Design tokens

Defined in `tailwind.config.js`:

- **Colours** — `ink`/`charcoal` (warm charcoal), `cream`/`linen`/`sand` (parchment), `brand` deep burgundy red `#8E2420` (+ `light`/`soft`/`dark`/`deep`) — matched to the real red logo
- **Type** — `font-serif` → Cormorant Garamond (headings), `font-sans` → Inter (body)
- **Motion** — scroll-reveal (`<Reveal>`), animated counters (`<StatCounter>`), marquee, gentle hovers; all respect `prefers-reduced-motion`

## Real brand assets

Pulled from intl.com.sg into `public/assets/`:

- `brand/logo.png` + `brand/logo-white.png` — the real wordmark (used in `Logo.jsx`)
- `clients/*.png` — 18 grayscale client logos (Istana, MINDEF, MOH, SPF, SAF, SGH, NUH, Standard Chartered, SJI, …) shown in the Home marquee
- `certs/halal.png`, `certs/iso-22000.png`, `certs/award.png` — MUIS Halal, ISO 22000/SOCOTEC, and the accreditation strip
- `images/*` — a few real food/service photos (used for the chef/buffet shots)
- `order/paynow-qr.jpeg` — PayNow QR for the order page

## Notes

- **Brand colour** is the real red logo's hue, rendered as a refined deep burgundy
  (`brand` in `tailwind.config.js`). Change one palette to re-tone the whole site.
- **Ordering page** (`/order/:slug`) is a **mock** of the live Standard Buffet Menu B
  page — real pricing, GST, inclusions and T&Cs, representative dish options. The menu
  cards and Menu page link to it. Point the links at your live order URLs, or wire the
  form to your backend, when ready.
- Remaining **images** are Unsplash CDN placeholders that degrade to a warm gradient if
  unavailable (`components/Img.jsx`). Swap URLs in `content.js` (`images`).
- **Menu dish lists** are representative samples — replace with live menus.
- The contact + order forms are **client-side only** (show a success state); wire them to
  an email service or backend endpoint to receive enquiries.
