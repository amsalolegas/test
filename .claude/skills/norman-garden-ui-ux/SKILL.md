---
name: norman-garden-ui-ux
description: Design system and UI/UX guardrails for the Norman Garden website (React + Tailwind + Framer Motion, Hebrew RTL, mobile-first). Use this whenever building, editing, or reviewing any UI in this repo — new sections, components, copy, colors, spacing, animations, or layout — even if the user doesn't explicitly mention "design system" or "brand." Also use it before adding any 3D/WebGL, checkout, or ecosystem-builder work, since it defines what belongs in the current MVP vs. the deferred Phase 2 scope.
---

# Norman Garden UI/UX

Norman Garden sells education (Academy courses + community) as the core product. The physical tower is a limited-edition brand symbol, not a volume product. Every UI decision should reinforce that hierarchy — the Academy gets the most persuasive real estate, the tower gets aspirational scarcity framing, and nothing should look like a generic e-commerce store yet.

## Before building anything: check the layer

The project is split into two layers, and mixing them is the most common way to waste work:

- **Layer A (MVP, current)** — single-page site, static imagery/SVG illustrations, Framer Motion scroll-reveal only, waitlist forms (not checkout). This is what exists today in `src/`.
- **Layer B (Phase 2, blocked)** — interactive 3D tower (Three.js/WebGL), full product ecosystem, tower builder/ROI calculator, real checkout + subscription billing. **Do not start this work** unless the user explicitly says the content format is validated and the tube-diameter engineering issue (15.4mm actual vs. 30mm planned) is resolved — those are the two blockers called out in the original brief.

If a request sounds like Layer B (spinning 3D model, "add to cart", tower configurator), flag the dependency instead of building it silently.

## Visual language

**Palette** (`tailwind.config.js` — use the semantic names, not raw hex):

| Token | Hex | Use |
|---|---|---|
| `emerald-deep` | `#0F3D2E` | headings, dark section backgrounds, primary CTAs' text-on-mint |
| `sage-soft` | `#A8C3A0` | light backgrounds, secondary accents |
| `warm-white` | `#FAF9F6` | primary page background |
| `mint-electric` | `#3DDC97` | CTA buttons, accent highlights, section labels — use sparingly, it's the "look here" color |
| `charcoal` | `#1C1C1C` | body text |

Tone is "clean lifestyle," not "carbon-fiber tech." Avoid neon gradients, glow-heavy UI, dark tech-startup aesthetics, or anything that reads as gadget-y — this is an urban-farming/wellness brand, not a hardware brand.

**Typography** (already wired via Google Fonts in `index.html` + `font-heading`/`font-body` in Tailwind):
- Headings: Assistant / Heebo — bold, clean
- Body: Rubik / Inter
- Never introduce a "techy" monospace or display font — it breaks the lifestyle tone.

**Surfaces**: use the `.glass-card` utility (soft `backdrop-blur`, translucent white, subtle shadow) for cards and panels instead of hard borders or flat white boxes. It's what gives sections depth without going 3D.

## Motion

Framer Motion only, no WebGL/particles in Layer A — page-load speed outranks flourish while the channel format is unproven. Reuse `src/components/Reveal.jsx` for scroll-triggered fade+rise on any new section (`initial opacity:0/y:24` → `whileInView opacity:1/y:0`, `viewport once:true`). For hover states, keep it to `scale` + `shadow` transitions on cards/buttons (see `.btn-primary`, `.btn-secondary` in `src/index.css`) — nothing that requires a canvas or GPU.

When you add a new animated section, actually verify it fires: `whileInView` needs a real scroll pass to trigger in headless testing (see Testing below), so eyeballing a single non-scrolled screenshot will show blank/opacity-0 content that looks broken but isn't.

## Language and layout

- Hebrew is the primary content language; the whole app renders `dir="rtl"` from `<App>` down. Any English (product/brand names, CTAs like "Build Your Tower") stays in LTR visually via natural inline directionality — don't force `dir="ltr"` wrappers unless the whole line is Latin script (e.g. email inputs, which do get `dir="ltr"`).
- Mobile-first, always. The audience is 25–50, urban, primarily on mobile. Design and test the mobile breakpoint first, then expand up with `md:`/`lg:` — don't design desktop-first and shrink it down.
- CTA hierarchy for this phase: **"הצטרפו לרשימת ההמתנה" (waitlist) is the primary action everywhere.** Never introduce "קנו עכשיו" (buy now) or real checkout copy in Layer A — the tower is explicitly waitlist-only scarcity, and the Academy is pre-launch.

## Component conventions

Reuse what exists before inventing new patterns:
- `Reveal` — scroll-in wrapper, takes `delay` for staggering siblings
- `.glass-card` / `.btn-primary` / `.btn-secondary` / `.section-label` — Tailwind `@layer components` utilities in `src/index.css`
- New sections go in `src/components/`, one file per section, wired into `src/App.jsx` in narrative order (hero → story → channel → academy → tower → waitlist → footer). Keep that order — it mirrors the funnel from the brief (attention → trust → content proof → core product → brand symbol → conversion).

## Testing UI changes

Don't claim a UI change works without seeing it render. Run `npm run dev`, then check it with a headless browser rather than just reading the JSX:
- For anything using `Reveal`/`whileInView`, script an actual scroll pass (scroll in increments, wait, then screenshot) — a straight full-page screenshot without scrolling will falsely show revealed content as invisible.
- Check both a mobile viewport (~390px) and desktop (~1440px); this audience is mobile-first so a change that only looks right on desktop isn't done.
- Confirm RTL didn't break — text alignment, icon/button ordering, and form field direction should all still read naturally right-to-left after your change.
