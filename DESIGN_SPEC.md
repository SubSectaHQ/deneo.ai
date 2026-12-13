> Historical design notes for the original site. See [Portfolio maintenance](docs/portfolio-refresh.md) for the current public pages and capture process.

# DENEO.AI — "The Register"

The design system this site is actually built on. If this document and the code
disagree, the code is right and this document is a bug.

Source of truth for tokens: `src/index.css`. Source of truth for the Tailwind
surface of those tokens: `tailwind.config.js`. Source of truth for every number the
site states about itself: `src/lib/derive.js`, pinned by `scripts/derive.test.mjs`.

---

## 0. Thesis

**This is a printed engineering register that happens to be on a screen.
Structure is the decoration.**

That single line settles arguments. If a proposal adds a glow, a blur, a rounded
corner or a second accent colour in order to separate two things, the answer is a
rule and a change of ground tone.

### The three laws

1. **Falsifiability.** Every headline must contain a number, a proper noun, or a
   named failure. If a sentence would be equally true on any other developer's
   portfolio, it is deleted. `"Built to work."` is banned; *"Two buyers tap the
   same seat."* is the register.
2. **Honest evidence.** The 25 real screenshots in `public/shots` ship. The two
   systems without one (`caniscan`, `subsecta-arts`) get a stated absence, never a
   placeholder. No fabricated UI, no invented counters, no hand-drawn
   box-and-line architecture diagrams — a fake screenshot is the most recognisable
   artefact of machine authorship there is.
3. **Derived numbers.** No count is typed into JSX. All of them come from
   `derive.js` and are pinned by tests, so a wrong number is a failing test rather
   than a lie on the page.

---

## 1. Palette

Neutral, faintly warm ink black. **There is no blue and no cyan in this system.**
Contrast is measured against `--ground`; every text pair clears WCAG AA for normal
text (4.5:1).

| Token | Hex | Role | Contrast vs ground |
|---|---|---|---|
| `--ground` | `#0A0A09` | page | — |
| `--ground-raised` | `#131311` | panels, notices | — |
| `--ground-inset` | `#050504` | screenshot mounts, wells | — |
| `--ink` | `#EDEAE4` | headings, emphasis | **16.50:1** |
| `--ink-2` | `#A8A29A` | body copy | **7.83:1** |
| `--ink-3` | `#8A837B` | labels, folios, small print | **5.29:1** |
| `--signal` | `#FF4D1C` | the one accent | **5.97:1** |
| `--signal-hi` | `#FF6A3D` | hover only | **6.96:1** |
| `--rule` | `rgba(237,234,228,0.14)` | the primary structural device | — |
| `--rule-strong` | `rgba(237,234,228,0.28)` | emphasis rules | — |
| `--rule-faint` | `rgba(237,234,228,0.07)` | ruled-paper texture | — |

One signal colour, used sparingly. If everything is emphasised, nothing is.

The shadcn compatibility block (`--background`, `--border`, `--ring`, `--radius`…)
is **rebuilt onto this palette rather than deleted**, because 59 `ui/*` primitives
and the whole admin area resolve through it. Deleting it leaves the back office
rendering dark-navy tokens on the new ground.

---

## 2. Typography

**One family.** Hierarchy comes from size, width and weight — not from pairing a
serif against a sans.

- **Archivo** — variable, `wght 100..900` **and `wdth 62..125`**. The width axis is
  load-bearing, not decorative: the register interaction interpolates it. A
  static-weight substitution silently breaks the signature.
- **JetBrains Mono** — variable `wght 400..700`. Sets facts: folios, hostnames,
  counts, labels.

Both are **self-hosted** from `public/fonts` and preloaded. An `@import` of
`fonts.googleapis.com` is render-blocking, costs a DNS lookup and TLS handshake to
a second origin before a glyph can be requested, and hands every visitor's IP to a
third party to render this site's own text.

| Step | Size | Leading | Axes | Use |
|---|---|---|---|---|
| `.display-hero` | `clamp(3rem, 11vw, 9rem)` | 0.86 | wdth 92 / wght 700 | one masthead per page |
| `.display-section` | `clamp(2rem, 5.5vw, 4rem)` | 0.94 | wdth 95 / wght 650 | section heads |
| `.display-sub` | `clamp(1.25rem, 2.4vw, 1.875rem)` | 1.1 | wdth 100 / wght 600 | sub-heads |
| `.lede` | `clamp(1.0625rem, 1.5vw, 1.3125rem)` | 1.55 | wdth 100 / wght 400 | opening paragraph, 46ch |
| body | `1rem` | 1.6 | wdth 100 | running text |
| `.small-print` | `0.8125rem` | 1.5 | — | captions, notes |
| `.folio` | `0.6875rem` | 1 | mono, `0.18em` tracking | the counting device |

`font-variant-numeric: tabular-nums` is global — this site is full of counts and
identifiers, and proportional digits make columns wobble.

**Masthead arithmetic is mandatory.** Display type must be sized against the longest
real string it will ever carry, measured at 1440, 1024 and 390. Archivo at wdth 92
averages ~0.58em per cap. The hero carries a DEV-only `ResizeObserver` +
`document.fonts.ready` assertion that reports the exact overflow if copy or measure
changes.

---

## 3. Layout

- `.shell` — `max-width: 78rem`, gutters `1.5rem`, `3rem` at `lg`.
- `--rail: 5.5rem` — folio numbers hang here, left of the content.
- `.register-section` — sections separated by a **1px hairline**, nothing else.
- `.mount` — a recessed well on `--ground-inset` for screenshots. Never a floating
  card, never a shadow.
- **Radius is 0 everywhere.** `rounded-full` is permitted only for literally
  circular things: status dots. Not pills, not buttons, not panels.

### Grid trap, documented because it bit us

A grid item defaults to `min-width: auto`, so a wide child sets the column's floor
and a `1fr` refuses to shrink. The register needs `minmax(0,1fr)` **and** `min-w-0`
on the list, or the sticky mount is pushed off the right edge of the viewport.
Fixing that then exposes a second trap: going active widens the set line by about a
quarter, so the type step must be sized against the *active* state of the longest
title, not the resting state.

---

## 4. Motion

Restrained and purposeful. Motion is a response to a user action, or it does not
exist. There is no scroll-triggered fade-up on every block.

- **Animate only** `transform`, `opacity`, `colour`, `clip-path` — and
  `font-variation-settings` in the one place it is the point.
- **Never animate** `height`, `width`, `font-size`, `top`/`left` — they force layout
  every frame.
- Easing `cubic-bezier(0.2, 0, 0, 1)` (`ease-register`). Durations 150–350ms.
- `prefers-reduced-motion` is honoured globally in `index.css`, which flattens the
  axis interpolation to an instant state change with no JS branching.

---

## 5. Component grammar

- **Nav** — opaque, sticky, one hairline under it. Content passes *under* an opaque
  surface, never behind a frosted one. Active state is a printed rule under the
  label, not a spring that chases the cursor.
- **Register row** — folio number, title, then metadata hanging beneath. The title
  owns the full row width; metadata never competes with it for one line.
- **Status** — *deliberately absent.* All seven projects carry `status: 'active'`,
  so a status glyph renders the same word seven times and carries zero information.
  Category and live hostname vary, so those are what a row states.
  `derive.test.mjs` fails if status ever becomes meaningful — that is the signal to
  reinstate it. **Roadmap items are the one place a state marker is real**
  (12 planned / 3 in progress).
- **Unshipped** — one phrasing everywhere: `NO_PUBLIC_URL` in `derive.js`. It was
  previously said four different ways across five files, which reads as four
  different facts about one project.
- **Focus** — a 2px signal outline at 3px offset, producing the *same* visual state
  as hover. A keyboard user gets the interaction, not a description of it.

---

## 6. The signature interaction — THE REGISTER

`src/components/register/Register.jsx`. Both the site's memorable moment and its
primary navigation.

A ruled index of the real systems. The row you point at or focus interpolates
Archivo's `wdth` and `wght` axes so the line physically sets itself wider and
heavier, while the matching screenshot swaps into the sticky mount alongside.

Why it holds up:

- It is a list of real links — navigation works with no JS state, and Tab moves
  through it in document order.
- Focus and hover drive identical state.
- The interpolation is a CSS transition, so reduced-motion flattens it for free.
- The mount is `aria-hidden`: it is a visual echo of the row label, and announcing
  a screenshot swap on every focus move would be noise.
- Pointer moves are coalesced to one state write per animation frame.

---

## 7. The ground: why dark, and the alternative

Three art directions were generated and scored by two independent judges. **Both
judges preferred a light "warm paper and vermilion ink" direction** over this one
(archived at `docs/direction-broadsheet-rejected.md`). This system takes that
direction's entire structural DNA — folio rail, register, zero radius, hairlines
instead of glow, one non-blue accent, Archivo's width axis — and keeps the ground
dark.

That was a deliberate call, made on the judges' own reasoning:

> "Swiss print, warm paper, one accent, no radius" has itself become the LLM
> attractor for "make it not look AI-generated" … the differentiator that survives
> contact with a visitor is **evidence and voice, not palette.**

If the palette is not the differentiator, flipping a live personal brand from dark
to light is a product decision rather than a design one — and the AI-generic tells
being removed were navy+cyan, glassmorphism, particle fields and gradient text,
none of which require a light ground to fix.

**Switching to paper is a single edit** to the `:root` block in `src/index.css`:
invert `--ground*` and `--ink*`, and darken `--signal` to about `#C43503` so it
still clears 4.5:1 as text on a light ground. Nothing else in the system changes.

---

## 8. What was deleted, and why

- The navy `#050A14` / electric-blue / cyan `#00D4FF` palette, glow shadows and
  aurora keyframes — that palette *was* the generic design.
- `InteractiveGridField` (animated constellation canvas) and
  `EnhancedProductCollage` (glass card collage).
- Six home-page sections that asserted competence without containing a fact: a
  services grid, a 2×2 grid of icon cards labelled "INTERFACE PRIMITIVE" four times
  over, a set of engineering aphorisms, and a generic
  Visitor→Server→Storage→Payments diagram.
- 21 superseded components with no inbound references, plus the duplicated
  screenshot mockups.
- `.grid-bg` / `.grid-bg-dense` survive only as aliases of `.ruled`, because the
  admin surfaces still apply them and are out of scope for this rebuild.

---

## 9. Working on this

```
npm run dev      # dev server (the Base44 builder integrations are dev-only)
npm run build    # production build + sitemap
npm test         # pins every number the site states about itself
npm run lint
```

Before changing copy, re-read §0. Before changing a number, change the data — the
test will then tell you which copy to re-read.
