# Physiotherapy Landing Page — Dr. Guilherme Carvalho

## Stack
- Next.js 16 App Router, React 19, Tailwind CSS v4, shadcn/ui, next-intl (PT/EN), next-themes

## Key files
- `lib/config.ts` — WHATSAPP_URL, WHATSAPP_GUIDE_URL, WHATSAPP_BASE, HOTMART_URL, WHATSAPP_NUMBER (single source of truth)
- `app/[locale]/page.tsx` — main landing page composition
- `app/[locale]/guia/page.tsx` — Hérnia Sem Dor program sales page (cream/navy/orange)
- `app/globals.css` — CSS tokens (Prussian Blue primary + Gold accent, OKLch color space)
- `styles/globals.css` — btn-glow-green, btn-glow-orange, btn-shine animations

## Patterns
- Server components use `getTranslations()` from `next-intl/server` (async function)
- Client components use `useTranslations()` from `next-intl`
- Translations: `messages/pt.json` (default) and `messages/en.json`
- Colors: `--primary` = Prussian Blue, `--accent` = Gold
- Typography: `font-sans` = Inter, `font-serif` = Playfair Display

## /guia page
- Replaced 2026-12-02 by the "Hérnia Sem Dor" page (designer delivered static HTML, ported to Next)
- Colors scoped in `components/guia/guia.css` (`.hsd`): cream `#f5f1e8`, navy `#0d1b2a`, orange `#c8431a`
- Client bits: `vsl-video.tsx` (muted autoplay + tap to unmute), `buy-link.tsx` (Hotmart + buy_click). FAQ is native `<details name>`
- Price: 12x R$ 5,59 or R$ 67 · lifetime access · 7-day guarantee · Hotmart (`HOTMART_URL`)

## Architecture notes
- ServicesSection and SymptomsSection are async server components
- TestimonialsSection fetches `/api/reviews` on client (useEffect)
- TriageFormSection is a multi-step form ("use client"), builds WhatsApp URL from answers
- `next.config.mjs` has no ignoreBuildErrors (was removed)
