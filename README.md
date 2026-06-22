# Perbellini — Rebuild

Rebuild di **alessandroperbellini.it** — studio di architettura Passivhaus, San Giovanni Lupatoto (VR).
Design direction: **White Editorial — Ferrari Accent**.

Stack: **Astro 5** · **Tailwind CSS v4** (config CSS-first in `src/styles/global.css`) · GSAP · Lenis · Content Collections (Markdown).

---

## Sviluppo

```bash
npm install
npm run dev      # http://localhost:3025
npm run build    # build statica in /dist
npm run preview  # anteprima della build
```

## Struttura

- `src/styles/global.css` — **design tokens** (palette, type scale, spacing) in `@theme` + classi componente. Niente `tailwind.config.ts`: Tailwind v4 è CSS-first.
- `src/content.config.ts` — schema delle content collection (`progetti`, `media`, `certificazioni`, `pagine`).
- `src/content/progetti/*.md` — le schede progetto. **Aggiungere un progetto = creare un file `.md`** (vedi sotto).
- `src/components/` — `layout/`, `home/`, `progetti/`, `ui/`, `seo/`.
- `src/lib/seo.ts` — dati del sito (`SITE`) + builder JSON-LD. **Aggiornare qui** indirizzo, P.IVA, social, coordinate.

## Aggiungere un progetto

Crea `src/content/progetti/<slug>.md`:

```md
---
title: Nome Progetto
categoria: residenziale   # residenziale | direzionale | commerciale | pubblico | urbanistico
year: 2024
featured: true            # true = appare nella home (Selected Work)
order: 1                   # ordine nella home
cover: /images/progetti/<slug>/hero.svg
ubicazione: Verona (VR)
committente: ...
superficie: 380 mq
progetto: 2022-2023
realizzazione: 2023-2024
tipologia: X-Lam — legno
classeEnergetica: A4
---

Corpo descrittivo in Markdown…
```

I campi della Spec Table sono **tutti opzionali**: i progetti con metadati mancanti renderizzano solo i campi presenti (niente placeholder vuoti).

---

## ⚠️ Da completare prima del go-live

- [ ] **Font Satoshi** — scaricare `satoshi-variable.woff2` da [fontshare.com](https://www.fontshare.com/fonts/satoshi) e metterlo in `public/fonts/`. Finché manca, il sito usa il fallback `Inter`/`system-ui` (perfettamente funzionante).
- [ ] **Immagini reali** — i `cover` ora puntano a placeholder SVG. Sostituire con foto ottimizzate e passare ad Astro `<Image>` (WebP/AVIF).
- [ ] **og-default.jpg** — immagine OpenGraph 1200×630 in `public/images/`.
- [ ] **Dati `SITE`** in `src/lib/seo.ts` — indirizzo esatto, P.IVA, coordinate geo, URL social.
- [ ] **Pagine ancora da costruire** (scaffold): `/studio`, `/progetti`, `/progetti/[slug]`, `/efficienza-energetica`, `/media`, `/contatti`, `/privacy-policy`, `/cookie-policy`.
- [ ] **Form contatti** — Astro Actions + Resend (`.env` da `.env.example`).

---

*BD Media — bdtr Srl*
