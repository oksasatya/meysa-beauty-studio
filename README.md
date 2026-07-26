# Meysa Beauty Studio — Landing Page

Company-profile landing page for **Meysa Beauty Studio**, a hair and beauty studio in Cikarang
Utara. Every conversion path on the page ends in one place: a WhatsApp chat with the studio.

The page is a faithful implementation of the `Meysa Landing.dc.html` design document (Claude
Design project `meysa-design-system`), rebuilt as a responsive Nuxt page rather than a fixed
1440 / 390 mockup.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Nuxt 4 (SSR + prerendered `/`) |
| Styling | Tailwind CSS v4, design tokens in `@theme` |
| Components | Nuxt UI 4 — only `UIcon` is used; the rest of the page is hand-built |
| Icons | `@iconify-json/lucide`, `@iconify-json/simple-icons` |
| Fonts | Cormorant Garamond (display) + Plus Jakarta Sans (body), self-hosted via `@nuxt/fonts` |

## Architecture

```mermaid
flowchart TD
    A["app/app.vue<br/>SEO meta · LocalBusiness JSON-LD · LCP preload"] --> B["SiteHeader.vue<br/>announcement · nav · mobile sheet"]
    A --> C["pages/index.vue<br/>11 sections, data-driven"]
    A --> D["SiteFooter.vue"]
    A --> E["StickyCta.vue<br/>phones only"]
    C --> F["SectionHeading.vue<br/>eyebrow · title · ornament"]
    B --> G["utils/meysa.ts<br/>CONTACT · NAV_LINKS · waLink()"]
    C --> G
    D --> G
    E --> G
    H["assets/css/main.css<br/>@theme brand tokens"] -.-> B
    H -.-> C
    H -.-> D
```

Contact details, navigation, and the WhatsApp deep-link builder live in a single module
(`app/utils/meysa.ts`) so a phone-number or address change is a one-line edit.

Section content (services, signature treatments, reasons, FAQ, gallery) is plain data arrays at
the top of `app/pages/index.vue` — copy edits do not require touching markup.

## Design tokens

Brand tokens are declared once in `app/assets/css/main.css` under `@theme static`, mirroring the
Claude Design system: ivory surfaces, burgundy reserved for actions, champagne as a thin accent.

Two colors deviate from the source tokens, deliberately, to clear WCAG AA:

- `--color-warm-gray` darkened from `#74686d` to `#6b5f64` (body text on the blush surface)
- `--color-gold` / `--color-gold-light` added as readable counterparts to decorative `--color-champagne`

## Setup

```bash
pnpm install
```

## Development server

```bash
pnpm dev
```

## Production

```bash
pnpm build
```

```bash
pnpm preview
```

## Quality gates

```bash
pnpm lint && pnpm typecheck && pnpm build
```

Lighthouse (production build, clean headless Chrome):

| | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| Desktop | 100 | 100 | 100 | 100 |
| Mobile | 94 | 100 | 100 | 100 |

Mobile performance is capped by the hero photograph under Lighthouse's simulated slow-4G profile
(LCP 2.9 s); FCP, CLS, and TBT are all in the green.

## Before launch

The mockup ships with placeholder content that must be replaced:

- **Photography** — all 12 images in `public/images/` are AI placeholders. Replace with real studio
  documentation (interior, per-category results, team, hijab room) and regenerate the `-sm` variants.
- **Testimonials** — the three cards are skeletons; fill with approved Google reviews.
- **Map** — the Lokasi section renders a styled placeholder; swap in a Google Maps embed.
- **FAQ answers** — drafted, pending confirmation from the studio owner.
- **Footer disclaimer** — currently states the site is a presentation concept; remove when it goes live.
