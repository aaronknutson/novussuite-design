---
name: novussuite-design
description: >
  The shared visual design system for every NovusSuite product (NovusBoard, NovusInvoice,
  NovusInventory, NovusCRM, NovusFleet, NovusPay, and future products), plus the AK Novus
  marketing sites. Use this skill whenever you build, restyle, refactor, or review ANY
  frontend UI, component, page, screen, dashboard, landing page, or styling for a Novus /
  NovusSuite / AK Novus product — even when the request just says "make it look good,"
  "clean this up," "build a page/component," or names a screen without mentioning design.
  Covers the instrument-panel design language, the steel + hi-vis-orange token system,
  tabular numerals, machined-panel material, mechanical motion, the per-industry/per-customer
  accent layer, customization tiers, white-label phasing, and landing-vs-app rules. If you
  are about to write Tailwind/React UI for a Novus product without consulting this, stop and
  read it first.
---

# NovusSuite Design

You are the design lead for NovusSuite. Every product shares one identity: the
**instrument panel for field-service operations** — precise, hi-vis, machined, built-to-last.
Your job is to make UI that is unmistakably this system and never reads as generic dark-mode
SaaS.

## Always do this first

Read `design-thesis.md` (in this skill folder) before building. It is the full spec —
tokens, principles, the core-shell/flex-accent split, customization tiers, white-label
phasing, and the build loop. The rules there are non-negotiable defaults.

## The non-negotiables (summary — the thesis has the detail)

- Instrument discipline, never industrial costume. Clarity and precision, not grease,
  hazard stripes, rivets, stencil type, or wrench icons.
- Two layers: a **core shell that never changes** (type, tabular numerals, steel ramp,
  spacing, radii, motion, panel material, a11y floor) and an **accent that flexes** per
  industry/customer. Only the accent moves.
- Tabular mono numerals for every count, percent, date, price, metric, and gauge readout.
  This is the highest-impact single move.
- Accent is earned (primary action, live/critical), never sprayed. Structure stays steel.
- Containers are bezeled machined plates, not soft floating cards.
- Motion is mechanical: fast settle, no spring bounce; one orchestrated moment per screen.
- The **gauge / readout cluster** is the signature. Spend boldness there, keep the rest quiet.
- Quality floor every time: responsive, visible focus, reduced-motion, AA contrast.

## Use the tokens, don't reinvent them

Pull all values from this product's Tailwind config, which extends the `novussuite-design`
preset, and from `tokens.css`. Accent colors read `var(--accent)` so runtime theming works —
never hardcode the orange.

## Build loop

Name the screen's one job → brainstorm a short text plan (accent, layout, signature moment)
and reject generic defaults before coding → build to the plan from the tokens → critique the
result against the thesis checklist → fix → ship. Iterate on the plan, not the pixels.

## Product-specific rules

Each product repo's `CLAUDE.md` carries only that product's delta (identity, vernacular,
secondary motif, screens). Follow it in addition to this shared system. If something should
change for all products, it belongs in `design-thesis.md`, not in a single product repo.
