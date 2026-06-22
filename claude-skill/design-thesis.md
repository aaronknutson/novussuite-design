# NovusSuite Design Thesis

The shared visual identity for every NovusSuite product. This is the single source of
truth: the `novussuite-design` repo feeds it to the apps (Tailwind preset + CSS tokens) and
to Claude Code (the `novussuite-design` skill). Edit it here, and it propagates everywhere.

Read this whenever you build or restyle any NovusSuite UI. The rules below are
non-negotiable defaults; deviate only with a stated reason.

## Contents

1. The thesis
2. What stays the same vs. what flexes
3. Core principles
4. Tokens (color, type, space, radius, motion)
5. The flex-accent layer (per-industry + per-customer)
6. Customization tiers
7. White-label, in phases
8. Landing page vs. app: same vocabulary, two volumes
9. The signature element
10. Writing and microcopy
11. How to build with this (the loop)
12. Per-product extension pattern

---

## 1. The thesis

NovusSuite is the **instrument panel for field-service operations**. Precise, hi-vis,
machined, built-to-last. Not soft, not playful, not generic dark-mode SaaS.

The differentiator is authentic: a veteran-run, field-service, diesel/trades operator
built these tools. That heritage lives in the _discipline_ of the design — clarity,
glance-able status, instrument-grade legibility, no decorative noise — not in literal
industrial props. Keep the instrument discipline; never reach for grease, hazard stripes,
rivets, stencil type, or wrench iconography. Those would pin the brand to automotive and
alienate every other vertical.

Precision and clarity are operational values, not automotive ones. A clinic, a contractor,
and a freelance dev all benefit from an interface that reads like a well-built instrument.

## 2. What stays the same vs. what flexes

The design splits into two layers. Holding this line is what keeps the suite coherent and
keeps every product from drifting back to generic.

**Core shell — never flexes.** Type, tabular numerals, spacing scale, radii, the steel
neutral ramp, motion, panel material, layout discipline, accessibility floor. This is the
part that reads "seriously well-built software" to every buyer and makes a clinic and a
diesel shop feel like the same product.

**Accent layer — flexes.** The accent hue (and, for white-label, logo + name). That is the
_only_ thing that changes per industry, per customer, or per product. Same instrument,
different gauge color.

Rule: if you ever find yourself redesigning layout, spacing, type, or structure per
industry or per customer, stop — you are dismantling the thing that makes it distinctive.
Only the accent moves.

## 3. Core principles

- **Derive, don't default.** Before building a screen, name the one job it does and derive
  the layout from that. Avoid the three AI-design defaults (cream + serif + terracotta;
  near-black + one acid accent; hairline broadsheet) unless the brief explicitly asks.
- **Type carries the personality.** A characterful technical grotesk for headings, a clean
  body face, and a mechanical/tabular numeral face for all data. Numerals in mono tabular
  figures are the single highest-impact move — they turn a stat box into an instrument
  readout.
- **Spend boldness once.** Let the signature (the gauge / readout cluster) be the one
  memorable thing; keep everything around it quiet and disciplined.
- **Accent = earned, not sprayed.** The accent means "primary action" or "live / critical."
  When it is on everything, it means nothing. Structure stays steel.
- **Structure encodes meaning.** Numbering, eyebrows, dividers should reflect something true
  about the content, not decorate it.
- **Motion is mechanical, not bouncy.** Machines settle fast and never overshoot. No spring
  bounce.
- **Quality floor, always.** Responsive to mobile, visible keyboard focus, reduced-motion
  respected, AA contrast. Non-negotiable, never announced.

## 4. Tokens

Values below are the v1 baseline. They live in code in `tailwind-preset.js` and
`tokens.css`; this section is the human-readable spec. Tune deliberately, then update both.

**Type**

- Display / headings: `Archivo` at weight 600 (neutral-precise squared grotesk; engineered
  and timeless, chosen over trendier display faces for suite-wide neutrality across verticals)
- Body / UI: `Inter`
- Data / numerals: `IBM Plex Mono` (squared, engineered tabular figures) — use for every
  count, percent, date,
  price, metric, and gauge readout.
- Weights: 400 and 500 for body/UI, up to 600 for display. No 700+ in-app.

**Color — steel neutral ramp** (structure, the constant)

- Cool gunmetal from `steel-950` (#0A0E13, panel base) to `steel-50` (#F1F4F7).
- Containers are bezeled plates: a panel fill one step up from the base, a hairline border,
  and a subtle top highlight — not soft cards floating on dark.

**Color — accent** (the flex layer; runtime via CSS variable)

- Master brand accent: hi-vis orange `#D85A30` (`--accent: 216 90 48`).
- Everything accent-colored reads `var(--accent)` so per-workspace theming works at runtime.

**Color — status** (work-order semantics, a considered set, never a rainbow)

- open = amber, in progress = blue, done = teal. Plus danger / warning / success / info.

**Radius** (machined = tighter): sm 3px, md 5px, lg 7px, xl 10px.

**Motion**

- Ease: `mechanical` = `cubic-bezier(0.2, 0, 0, 1)` (fast settle, no overshoot).
- Durations: instant 90ms, fast 150ms, base 200ms.
- Patterns: numbers sweep/count up on load (odometer); crisp section transitions; cards snap
  into place; one orchestrated reveal max per screen.

## 5. The flex-accent layer

The accent is set at runtime from a single seed color, never hand-tuned per shade.

**Seed → ramp rule.** Given one brand color, generate the full set — hover, active, muted,
on-accent text, focus ring, gauge fill — and contrast-check it. If the seed fails AA
(4.5:1 for text, 3:1 for UI/large), auto-adjust lightness until it passes. One input, safe
output. This is the `accent-ramp` util in `novussuite-design`.

**Default selection.** A workspace's starting accent comes from its industry template
(healthcare boots on clinical teal, construction on amber, auto/field-service on the master
orange). The tier governs how far the user can move from that default (see §6).

## 6. Customization tiers

A visible value gradient, gated by plan:

- **Solo** — choose from 3 curated preset accents (these are colors, not industry labels).
- **Team** — choose from 8 curated presets.
- **Business (white-label)** — custom brand color that auto-generates a contrast-safe ramp,
  plus logo, name, and custom domain.

Most users pick a preset; only white-label users go fully custom. Curation guarantees every
instance looks good in the shell regardless of choice.

## 7. White-label, in phases

"White-label" is three features people lump together. Ship them in order; do not scope all
three at once.

1. **Branding (the 80%)** — logo, app name, favicon, accent ramp, and removing
   "Powered by NovusSuite." Store per-workspace in a `workspace_branding` table; generate
   and contrast-check the ramp at save time; resolve the tenant by hostname (reuse existing
   host-aware serving). Apply tokens **before first paint** — inject a `<style>:root{…}</style>`
   block into the served HTML based on the resolved tenant, so there's no flash of the
   master brand before the customer's color loads.
2. **Custom domains** — subdomains of ours (`customer.novusboard.app`) first via wildcard
   DNS + wildcard cert (near-zero ops). Customer-owned domains later via CNAME + verify +
   Traefik on-demand TLS, and only issue certs for verified domains.
3. **Leaky surfaces** — the embeddable booking widget, transactional emails, confirmations,
   PDFs/invoices. This is what makes it _real_ white-label (the customer's own customers see
   these) and is the most work, so it comes last.

Branding config attaches to the workspace and inherits the existing tier/subscription gate.

## 8. Landing page vs. app: same vocabulary, two volumes

The marketing site and the product must share one design language — coherence between ad and
product is most of what online trust is. They differ only in volume:

- **Landing page** = instrument-grade as a _statement_: bigger type, the gauge motif as a
  hero element, one orchestrated motion moment, more atmosphere.
- **App** = instrument-grade as a _tool_: calm, restrained, usable for hours.

The landing page carries the **master brand** (orange) because it sells NovusSuite, not any
one customer. Show the accent-flex as a feature ("make it yours") so an orange page → teal
workspace reads as adaptability, not inconsistency.

When the app is refactored, **re-capture every product screenshot on the landing page** — a
landing page advertising a UI that no longer exists is a worse mismatch than color. Sequence:
refactor app → re-screenshot → refactor landing.

## 9. The signature element

The **gauge / instrument readout** is the suite's signature. Completion rings, stat
readouts, and the live/telemetry pulse are all expressions of it. Lead with it; let it be
the one bold thing. Each product may have its own secondary motif (NovusBoard: the dispatch
board), but the gauge language is shared.

## 10. Writing and microcopy

- Active-voice controls that name the outcome ("Save changes," not "Submit"); a name stays
  consistent across a flow (a "Publish" button yields a "Published" toast).
- Name things by what the user controls, not how the system is built.
- Errors say what broke and how to fix it, in the interface's voice — never vague, never
  apologetic. Empty states invite an action.
- Sentence case everywhere. Plain verbs, no filler. Each element does one job.

## 11. How to build with this (the loop)

1. Name the screen's one job.
2. Brainstorm a short plan in text first — accent in use, layout concept, the signature
   moment. Reject anything that reads like the generic default _before_ writing code.
3. Build to the plan, deriving every value from the tokens.
4. Critique against this thesis (use it as a checklist): tabular numerals? accent earned,
   not sprayed? steel structure? machined panels? mechanical motion? quality floor met?
5. Fix, then ship.

Iterate on the _plan_, not the rendered pixels — it is far cheaper and converges faster.

## 12. Per-product extension pattern

Each product inherits this whole thesis automatically (via the shared skill and the Tailwind
preset). A product repo adds only its **delta** in its own `CLAUDE.md`:

- The product's one-line identity and primary job.
- Its domain vernacular and any secondary signature motif.
- Its specific screens/surfaces.
- Standard repo notes (stack, commands, off-limits).

Never restate the shared rules in a product repo. If a rule should change for everyone, change
it here, in `novussuite-design`.
