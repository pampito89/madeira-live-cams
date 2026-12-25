# Madeira Private Guide & Drone Content Tour — Project Playbook

Project-specific brief and integration blueprint for `/content-guide` inside `madeira-live-cams`.

## 1. Confirmed Guide & Offer Details

- **Guide Name:** Alex (Алекс), creator of `Madeira Live Cams`.
- **Route URL:** `/content-guide` (localized across all 7 locales: `uk` primary + `en`, `pt`, `de`, `fr`, `es`, `pl`).
- **Positioning:** Not a generic bus/minivan sightseeing guide. Positioned as a **Madeira Private Content Guide, Drone Filmmaker & Weather/Light Strategist** using live webcams and microclimate expertise.
- **Capacity & Transport:**
  - Up to **8 guests** (100% private).
  - Hotel/apartment pickup & drop-off included when needed.
  - Own **5-seat car** for 1–4 guests; rented **9-seat minivan** arranged on request for 5–8 guests.
- **Packages & Pricing (flat per private day, 8 hours):**
  1. **Right-Time Island Tour (8h) — €200**: Weather- and light-timed private route using live webcams, zero crowds, pickup/drop-off.
  2. **Tour + Drone Filming (8h) — €300** *(Most Popular)*: Full 8-hour timed route + aerial drone filming of the clients in top spots + **all raw drone photos & videos delivered the next day** (optional edited Reels / 4K clip by arrangement).
  3. **Custom Request**: Groups of 5–8 (9-seat minivan), proposals, sunrise/sunset sessions, brand/vlog shoots, turnkey edited Reels + 4K highlight videos.
- **Contacts:**
  - WhatsApp: `https://wa.me/351932006352` (`NEXT_PUBLIC_GUIDE_WHATSAPP_URL`)
  - Telegram: `https://t.me/MadeiraLiveCams` (`NEXT_PUBLIC_GUIDE_TELEGRAM_URL`)

## 2. Site Integration (`madeira-live-cams`)

- **Landing Page:** `pages/content-guide.tsx` + 7-language copy module `lib/i18n/contentGuidePage.ts`.
- **Menu:** `components/Layout.tsx` (`navItems` includes `/content-guide` in all 7 locales).
- **Footer Banner:** `components/GuidePromoBanner.tsx` links directly to `/content-guide` (and auto-hides itself when `router.pathname === '/content-guide'`).
- **SEO & Sitemap:** `/content-guide` listed in `pages/sitemap-pages.xml.tsx`, indexed across all 7 locales via `_app.tsx` (`canonical` + `hreflang`), with `BreadcrumbList`, `Service`, and `FAQPage` JSON-LD.
- **Design System (`DESIGN.md` + `no-nested-containers`):**
  - Open-canvas `#010102` layout inside `.page-shell` (`max-w-6xl`), hairline dividers (`border-hairline`), leaf cards (`bg-surface1`), lavender-blue primary accent (`#5e6ad2`), live green status (`#27a644`), and `JetBrains Mono` (`tabular-nums`) for telemetry tags and prices.

## 3. Drone Video Pipeline (When Raw Footage Is Uploaded)

When raw drone clips are provided for `/content-guide`:
1. Store optimized web clips in `public/videos/content-guide/` (MP4 H.264 `yuv420p`, `faststart`, muted for hero/card autoplay, target 1–4 MB per loop clip, 1080p/720p) + matching WebP poster frames.
2. Apply light cinematic grade (contrast/saturation/exposure balance + optional trim to strongest 6–12 s motion segment) via `ffmpeg`.
3. Wire `HERO_VIDEO_SRC` in `pages/content-guide.tsx` and `videoSrc` on each spot in `lib/i18n/contentGuidePage.ts`.
