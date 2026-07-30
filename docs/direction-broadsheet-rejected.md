> **NOT THE IMPLEMENTED DESIGN.** This is the light "warm paper and vermilion ink"
> direction, produced by a three-way design bake-off and preferred by both judges.
> It was not built: see `../DESIGN_SPEC.md` §7 for why the ground stayed dark and
> how to switch to this one if you want it. Kept because its structural reasoning,
> type scale and contrast maths are sound and were largely adopted.

# DENEO.AI — Design Specification

**BROADSHEET** · v1.0 · 2026-07-30 · supersedes all previous direction work.
This is the build document. Nothing in it is a suggestion.

---

## 0. Thesis

### 0.1 What this is

DENEO.AI stops pretending to be a product dashboard and becomes **a printed broadsheet about seven systems that are actually in production.**

The ground is warm uncoated paper. The type is heavy warm-black ink. There is exactly one chromatic colour on the entire site — a vermilion, `#C43503` — and it behaves like the second ink on a two-colour press: it marks, edges, rules and fills, and it is **never a letterform.** Structure comes from a real 12-column grid, a continuous vertical spine rule, full-bleed hairlines, ground-tone shifts, and two solid-ink slabs that punctuate the page like solid-ink pages in a print run. Nothing separates by glow, blur, gradient or shadow, because those are the tells of the thing we are deleting.

Three typefaces have three jobs and never trade. **Archivo** sets the machine — the nameplate, index numerals, ledger titles, nav, buttons. **Source Serif 4** sets the voice — every headline, lede and paragraph, with its optical-size axis actually driven. **IBM Plex Mono** sets the facts — slugs, stacks, table heads, captions, form labels, counts.

Authority comes from typographic scale and structural precision. A **357px** Archivo nameplate against **17px** Source Serif 4 body is a 21× jump on one page, and that jump is the entire visual budget. Everything else is rules, alignment, ground shifts and correct numbers.

### 0.2 The rule that settles arguments

> **The accent is a mark, never a letterform. Separation is a rule, never a shadow. Every number on the page is derived from the data, never typed.**

Any proposal that violates one of those three clauses is rejected without discussion. If a reviewer cannot decide something, they apply the clauses in order.

### 0.3 Three supporting laws

1. **Falsifiability.** Every headline and every method head must contain a number, a proper noun, or a named failure. "Ship the boring parts first" is banned; "A PostgreSQL advisory lock with a TTL, because two buyers can select the same seat in the same second" is the register. This is a content law, enforced at review.
2. **Honest imagery.** 25 real screenshots exist in `public/shots` for 5 of the 7 systems. They ship. The two systems without screenshots (`caniscan`, `subsecta-arts`) get a stated absence, not a placeholder. **No hand-drawn fake UI, no invented counters, no box-and-line architecture diagrams.**
3. **One appearance.** `color-scheme: light`. No theme toggle, no `prefers-color-scheme` variant. `/admin` is the site's one dark surface and it is an extension of the ink slab, not a second theme.

---

## 1. Palette

All values final. All ratios are WCAG 2.1 relative-luminance, computed — not estimated.

### 1.1 Ground layers

| Token | Hex | Rel. L | Role |
|---|---|---|---|
| `--paper-0` | `#F2EFE7` | 0.8638 | Page default. Nameplate, ledger, spec sheet, footer, /contact. |
| `--paper-1` | `#E9E5DA` | 0.7842 | Alternate section ground; form-field wells; table zebra. |
| `--paper-2` | `#DED9CA` | 0.6942 | Deepest paper. `PLATE NOT SUPPLIED`, code blocks, disabled fields, recessed switch-bank track. |
| `--ink-slab` | `#14120E` | 0.0061 | Solid-ink punctuation. **Exactly two per page, maximum.** |
| `--ink-slab-2` | `#201D17` | 0.0125 | One raised step inside a slab: plate mats, palette rows, admin panels. |

Ground shifts move one step at a time (`paper-0 ↔ paper-1 ↔ paper-2`). A slab is the exception: the tonal jump *is* the boundary and it is the loudest separator available.

### 1.2 Ink on paper

| Token | Hex | on `--paper-0` | on `--paper-1` | on `--paper-2` | Legal use |
|---|---|---|---|---|---|
| `--ink-0` | `#12100C` | **16.54** | **15.10** | **13.47** | Nameplate, all headlines, strike-bar fill, keylines, primary button ground, error text, success text. |
| `--ink-1` | `#2B2822` | **12.79** | **11.67** | **10.41** | **All body copy.** Default paragraph ink. |
| `--ink-2` | `#5A5449` | **6.53** | **5.96** | **5.32** | Secondary and meta text, mono labels, captions, table `<th>`, rest-state ledger titles. |
| `--ink-3` | `#8B8474` | 3.23 | 2.95 | 2.63 | **Non-text on paper only** — hollow status glyphs, empty capability segments, ≥44px decorative index numerals. Passes 3:1 for UI components and AA-Large. Also legal as **mono label text on `--ink-slab`** (5.03) — see §1.3. |

**Body copy as shipped: `--ink-1` on `--paper-0` = 12.79:1.**
**Lowest text pair anywhere on the site: `--ink-2` on `--paper-2` = 5.32:1.** Nothing text-bearing is below 4.5:1.

### 1.3 Ink on slab

| Token | Hex | on `--ink-slab` | on `--ink-slab-2` | Legal use |
|---|---|---|---|---|
| `--slab-0` | `#F2EFE7` | **16.28** | **14.63** | Headlines and body on slabs. Same hex as `--paper-0` by design — the ink prints the paper. |
| `--slab-1` | `#B7B0A0` | **8.67** | **7.79** | Secondary and meta text on slabs. Ledger meta line inside the strike bar. |
| `--ink-3` | `#8B8474` | **5.03** | 4.52 | Mono labels on `--ink-slab` **only**. Forbidden on `--ink-slab-2` (4.52 clears AA but has no headroom — use `--slab-1`). |

### 1.4 The single accent

| Token | Hex |
|---|---|
| `--accent` | **`#C43503`** — vermilion, hue 15° |

Why this exact value: it is the crossover where the same hex passes AA **in both directions** on the primary ground.

| Pair | Ratio | Verdict |
|---|---|---|
| `--accent` on `--paper-0` | **4.74** | ✅ passes as text — but see the absolute rule below |
| `--paper-0` as text on an `--accent` fill | **4.74** | ✅ this is the primary button |
| `#FFFFFF` on `--accent` | 5.44 | ✅ unused; `--paper-0` is the button label |
| `--accent` on `--paper-1` | 4.33 | UI marks and ≥24px display only |
| `--accent` on `--paper-2` | 3.86 | UI marks and ≥24px display only |
| `--accent` on `--ink-slab` | 3.44 | UI marks and ≥24px display only |

**ABSOLUTE RULE — THE ACCENT IS NEVER A LETTERFORM.** It never sets text, anywhere, at any size, on any ground. It appears only as: a fill, a rule ≥1px, a square, or a focus outline. The one direction in which it participates in text contrast is `--paper-0` text on an `--accent` fill (4.74:1) — the primary button. This single rule removes every marginal ratio in the system from the codebase and makes the accent budget trivially auditable.

**Accent budget — max 6 occurrences per viewport, no accent area larger than 240 × 240px.** Exhaustive permitted uses:

1. The masthead scroll hairline (1px, `scaleX` = scroll progress).
2. The active-route nav underline (2px).
3. Link hover/focus underline (1px → 2px).
4. The availability square (6px, nav + footer).
5. The primary button fill.
6. The plate registration bar (6px, left edge — the only permitted use over 240px in one dimension).
7. `:focus-visible` outline (2px).
8. Form-field focus underline (2px) and the error `✕` glyph + 2px error underline.
9. Filled segments of the capability micro-bar (4px squares).
10. The pull-quote left rule (3px) — one per page maximum.

Nothing else. **There is no gradient anywhere in the system** — not on type, not on a surface, not on a border.

### 1.5 Hairlines and rules

| Token | Hex | vs `--paper-0` | Use |
|---|---|---|---|
| `--rule-hair` | `#C9C3B2` | 1.53 | Default 1px separator on paper: list rows, table rows, dotted-leader baselines. |
| `--rule-mid` | `#B9B2A0` | 1.84 | Structural: **the spine**, stat-cell dividers, column rules, `<kbd>` borders. |
| `--rule-strong` | `#A29A88` | 2.43 | Section-boundary rule, form-field underlines, filter-rail rules. **Minimum for anything load-bearing.** |
| `--rule-slab` | `#3A362E` | 1.56 vs slab | 1px rules on ink slabs. |
| `--rule-slab-2` | `#4A453B` | 1.96 vs slab | Structural rules on ink slabs; plate borders on slabs. |
| `--keyline` | `#12100C` | 16.54 | The 1px hard keyline around every image on paper. **Mandatory.** |

All rules are `border-*: 1px solid`. Never `box-shadow`, never a `transform: scale`-d pseudo-element, never `outline` as a divider.

### 1.6 Semantic status — achromatic by law

**Chroma is reserved for attention.** A nominal state does not light a lamp. Status is carried by **glyph geometry plus ink weight**, never by hue. There is no green, no amber and no blue anywhere on this site.

| Semantic | Glyph (8 × 8px) | Glyph colour | Label colour on paper | Label colour on slab |
|---|---|---|---|---|
| `LIVE` / shipped / success | filled square `■` | `--ink-0` `#12100C` (16.54) | `--ink-0` (16.54) | `--slab-0` (16.28) |
| `IN PROGRESS` | half square `◧` (`border-right: 4px solid currentColor` on a 1px box) | `--ink-1` `#2B2822` (12.79) | `--ink-1` (12.79) | `--slab-1` (8.67) |
| `PLANNED` | hollow square `□` (1px border) | `--ink-3` `#8B8474` (3.23 — non-text UI, ✅ ≥3:1) | `--ink-2` (6.53) | `--slab-1` (8.67) |
| `ERROR` / invalid | `✕` 10px | `--accent` `#C43503` (4.74 as a UI mark) | `--ink-0` (16.54) | `--slab-0` (16.28) |
| `AVAILABLE` | filled 6px square | `--accent` `#C43503` (4.74 as a UI mark) | `--ink-1` (12.79) | `--slab-1` (8.67) |

Glyphs are `aria-hidden`; the adjacent text carries the meaning. Error and success messages are **`--ink-0` text**, so no message anywhere depends on a colour to be read.

**Where status may appear:** roadmap items only (they genuinely carry `planned` / `in_progress`), form validation, and the single `AVAILABLE` indicator. **All seven projects are `status: 'active'` in the data.** A status column over seven identical values is dead ink and is banned — the ledger, the systems table and the detail header carry derived facts instead (see §5.3, §6.2).

### 1.7 Deleted colour tokens

Removed from `src/index.css` and `tailwind.config.js` entirely: every `--blue-*`, `--cyan-*`, `--navy-*`, `--glow-*`, `--electric-*`, `--chart-3/4/5`, all seven `--accent-{emerald,teal,violet,indigo,amber,rose,pink}`, all eight `--project-*` brand colours, `colors.navy`, `colors.electric`, `colors.cyan`.

`SEED_PROJECTS[].color` stays in the data (it is part of the entity schema) but **no component may read it.** CI grep-gate on `\.color\b` inside `src/components/**` (see §9.6).

### 1.8 Token block — replaces the custom section of `:root`

```css
:root {
  color-scheme: light;

  /* GROUNDS */
  --paper-0:#F2EFE7; --paper-1:#E9E5DA; --paper-2:#DED9CA;
  --ink-slab:#14120E; --ink-slab-2:#201D17;

  /* INK */
  --ink-0:#12100C; --ink-1:#2B2822; --ink-2:#5A5449; --ink-3:#8B8474;
  --slab-0:#F2EFE7; --slab-1:#B7B0A0;

  /* THE ONLY CHROMATIC COLOUR.
     LEGALITY, ENFORCED BY LINT (see §9.6):
       - NEVER a letterform. No text, no glyph-as-text, at any size, on any ground.
       - Legal as: fill, rule >=1px, square, focus outline. Nothing else.
       - The only text/accent pair in the system is --paper-0 ON --accent = 4.74:1
         (the primary button). Text never sits in --accent.
       - Max 6 occurrences per viewport. Max area 240x240px (the 6px plate
         registration bar is the sole exemption on its long axis). */
  --accent:#C43503;

  /* RULES */
  --rule-hair:#C9C3B2; --rule-mid:#B9B2A0; --rule-strong:#A29A88;
  --rule-slab:#3A362E; --rule-slab-2:#4A453B; --keyline:#12100C;

  /* TYPE */
  --font-machine:'Archivo','Archivo Fallback',Helvetica,Arial,sans-serif;
  --font-voice:'Source Serif 4','Source Serif 4 Fallback',Georgia,serif;
  --font-facts:'IBM Plex Mono',ui-monospace,'Courier New',monospace;

  /* GEOMETRY */
  --page-max:1440px;
  --gutter:clamp(20px,3.334vw,48px);
  --col-gap:24px;
  --col:90px;                    /* informational: exact at 1440 */
  --spine-x:calc(var(--gutter) + 90px + 12px);
  --radius:2px;                  /* buttons, fields, plates. Images: 0. Never more. */
  --nameplate-fit:25.11vw;       /* calibration constant, see §2.3 */

  /* RHYTHM */
  --sec-tight:clamp(40px,4.5vw,64px);
  --sec-y:clamp(64px,7vw,112px);
  --sec-wide:clamp(96px,8.9vw,128px);

  /* MOTION */
  --t-step:90ms; --t-fast:120ms; --t-base:180ms; --t-slow:520ms;
  --ease-out:cubic-bezier(0.2,0,0,1);
  --ease-snap:cubic-bezier(0.16,1,0.3,1);
}

html { scrollbar-color: var(--ink-3) var(--paper-1); }
body { background: var(--paper-0); color: var(--ink-1); font-family: var(--font-voice); }
::selection { background: var(--accent); color: var(--paper-0); }  /* 4.74:1, transient */
```

### 1.9 shadcn compatibility layer — required, not optional

**60 files in `src/components/ui/` and all 18 admin components consume `hsl(var(--background))`, `hsl(var(--border))`, `var(--radius)` and friends.** Deleting the shadcn block breaks the entire component library and the admin area on day one. It is **rebuilt against paper**, not removed. Values are HSL triplets (no `hsl()` wrapper) to match the existing Tailwind mapping:

```css
:root {
  --background:44 26% 93%;      /* #F2EFE7 */
  --foreground:40 11% 15%;      /* #2B2822 */
  --card:44 25% 89%;            /* #E9E5DA */
  --card-foreground:40 11% 15%;
  --popover:44 26% 93%;
  --popover-foreground:40 11% 15%;
  --primary:40 20% 6%;          /* #12100C */
  --primary-foreground:44 26% 93%;
  --secondary:44 24% 84%;       /* #DED9CA */
  --secondary-foreground:40 11% 15%;
  --muted:44 24% 84%;
  --muted-foreground:38 11% 32%;/* #5A5449 */
  --accent:44 24% 84%;          /* shadcn "accent" = a hover ground, NOT our vermilion */
  --accent-foreground:40 11% 15%;
  --destructive:14 95% 39%;     /* #C43503 */
  --destructive-foreground:44 26% 93%;
  --border:38 15% 59%;          /* #A29A88 */
  --input:38 15% 59%;
  --ring:14 95% 39%;
  --radius:2px;
  --chart-1:40 20% 6%; --chart-2:38 11% 32%; --chart-3:38 12% 50%;
  --chart-4:38 15% 59%; --chart-5:14 95% 39%;
}
```

Note the trap: shadcn's `--accent` is a *hover ground*, not a signal colour. It maps to `--paper-2`. Never to vermilion. Delete every `--sidebar-*` token (the sidebar component is unused) and `--bg-*` / `--navy-*` / `--blue-*` / `--cyan-*` / `--glow-*`.

---

## 2. Typography

### 2.1 Families — three faces, three jobs, no overlap

| Job | Family | Availability | Axes / weights used |
|---|---|---|---|
| **The machine** — nameplate, index numerals, ledger titles, stat numerals, nav, buttons | **Archivo** | fonts.google.com, variable | `wght` 400–800, `wdth` 84–112 |
| **The voice** — every headline, lede, paragraph, pull quote, case-study prose | **Source Serif 4** | fonts.google.com, variable | `opsz` 8–60, `wght` 400–600, plus a single italic instance at `wght 400 / opsz 17` |
| **The facts** — slugs, stacks, table heads, captions, form labels, counts, `<kbd>` | **IBM Plex Mono** | fonts.google.com, static | 400 and 600 only |

All three exist on fonts.google.com today. Three families is the ceiling; there is no fourth.

### 2.2 Loading — self-hosted, five files

A 357px single-word nameplate in a late-arriving variable font is the worst reflow surface on the internet. Three Google round trips are not acceptable. **Subset to `latin` and self-host into `/public/fonts`:**

| File | Contents | Budget |
|---|---|---|
| `archivo-var.woff2` | Archivo variable, `wght 400–800` × `wdth 84–112`, latin | ≤ 44 KB |
| `sourceserif4-var.woff2` | Source Serif 4 roman variable, `opsz 8–60` × `wght 400–600`, latin | ≤ 42 KB |
| `sourceserif4-italic.woff2` | Source Serif 4 italic, static instance `wght 400 / opsz 17`, latin | ≤ 22 KB |
| `plexmono-400.woff2` | IBM Plex Mono 400, latin | ≤ 20 KB |
| `plexmono-600.woff2` | IBM Plex Mono 600, latin | ≤ 20 KB |

Total ≤ 148 KB, all `font-display: swap`. `<link rel="preload" as="font" type="font/woff2" crossorigin>` on **`archivo-var.woff2` only** — it paints the nameplate. The other four load normally.

```css
@font-face{font-family:'Archivo Fallback';src:local('Arial'),local('Helvetica Neue');
  size-adjust:97%;ascent-override:92%;descent-override:24%;line-gap-override:0%}
@font-face{font-family:'Source Serif 4 Fallback';src:local('Georgia'),local('Times New Roman');
  size-adjust:104%;ascent-override:92%;descent-override:24%;line-gap-override:0%}
html{font-synthesis:none}  /* no synthetic bold, no synthetic oblique, ever */
```

**If the variable axes fail to load:** `d1`/`d2` fall back to `font-weight: 600` (not 400 — the serif looks papery otherwise), and the nameplate falls back to `wght: 800 / wdth: 100` with `letter-spacing: -0.045em`.

**Gate: measured CLS < 0.02, cold cache, at 1440 × 900 and 390 × 844.** This is a CI blocker, not a note. If it cannot be met, the italic instance is cut before anything structural is.

### 2.3 The nameplate is fitted, not guessed

The nameplate word is `DENEO` — five caps, Archivo `wght 800 / wdth 112`, `letter-spacing: -0.04em`. Its measured advance is **≈3.77em**. To fill the content well exactly, `font-size = content-width ÷ 3.77`.

- At 1440px: content = 1440 − 2×48 = 1344px → **356.5px** (22.28rem)
- At 390px: content = 390 − 2×20 = 350px → **92.8px** (5.80rem)

```css
.d0 { font-size: clamp(5.80rem, -0.32rem + var(--nameplate-fit), 22.28rem); }
```

`--nameplate-fit` is a **single calibration constant, default `25.11vw`.** It is tuned exactly once, by measuring the real rendered `scrollWidth` at 1440 after the font is self-hosted, and never touched again. Ship guards:

```css
.nameplate { overflow: clip; }
.d0 { text-wrap: nowrap; white-space: nowrap; display: block; }
```

Plus a dev-mode assertion and a CI check: `d0.scrollWidth <= d0.clientWidth + 1` at 320 / 360 / 390 / 768 / 1024 / 1280 / 1440 / 1920. **The nameplate word is a content contract: five characters, no more.** Any change to it requires re-measurement.

There is no "optically flush to both gutters" claim to defend and no rag to explain: the type is fitted to the well by construction.

### 2.4 The type scale

Root 16px. Fluid range 390 → 1440. The dramatic jump is `d1 → d0`: **92px → 357px, 3.88×**, and body → nameplate is **21×**. Nothing exists between 92 and 357.

| Token | `clamp()` | px @390 → @1440 | Family / axes | Leading | Tracking | FOR |
|---|---|---|---|---|---|---|
| `d0` | `clamp(5.80rem, -0.32rem + 25.11vw, 22.28rem)` | 93 → **357** | Archivo `wght 800, wdth 112` | `0.86` | `-0.04em` | The nameplate `DENEO`. **Once per site.** Home only. |
| `d1` | `clamp(2.5rem, 1.293rem + 4.95vw, 5.75rem)` | 40 → **92** | Source Serif 4 `wght 600, opsz 60` | `0.94` | `-0.025em` | Section headlines. **One per section, maximum.** |
| `d2` | `clamp(1.75rem, 1.332rem + 1.71vw, 2.875rem)` | 28 → **46** | Source Serif 4 `wght 600, opsz 60` | `1.04` | `-0.015em` | Case-study H2, pull quotes, footer wordmark, pager titles. |
| `led` | `clamp(1.75rem, 1.332rem + 1.71vw, 2.875rem)` | 28 → **46** | Archivo `wght 500→700, wdth 100→84` | `1.00` | `-0.02em` | **Ledger row titles only.** The press-squeeze target (§7.4). |
| `d3` | `clamp(1.25rem, 1.157rem + 0.381vw, 1.5rem)` | 20 → **24** | Source Serif 4 `wght 600, opsz 24` | `1.20` | `-0.01em` | Sub-heads, feature titles, method heads, spec-sheet terms. |
| `num` | `clamp(2.75rem, 2rem + 3.05vw, 4.75rem)` | 44 → **76** | Archivo `wght 700, tabular-nums` | `0.90` | `-0.03em` | Stat numerals, ledger and section index numerals. |
| `lede` | `clamp(1.1875rem, 1.095rem + 0.38vw, 1.4375rem)` | 19 → **23** | Source Serif 4 `wght 400, opsz 24` | `1.45` | `-0.005em` | Standfirst under a headline. Max 3 lines, max `58ch`. |
| `body` | `1.0625rem` | **17** fixed | Source Serif 4 `wght 400, opsz 17` | `1.62` | `0` | All paragraphs. Measure `62–70ch`. Colour `--ink-1`. |
| `body-i` | `1.0625rem` | **17** fixed | Source Serif 4 italic `wght 400, opsz 17` | `1.62` | `0` | Emphasis in running prose. **Replaces bold entirely in body text.** |
| `small` | `0.9375rem` | **15** fixed | Source Serif 4 `wght 400, opsz 12` | `1.55` | `0` | Captions, footnotes, form help, feature descriptions. Max `72ch`. |
| `micro` | `0.75rem` | **12** fixed | IBM Plex Mono 400, `uppercase` | `1.25` | `0.06em` | Slugs, stacks, statuses, nav links, button labels, meta lines, plate captions. |
| `nano` | `0.6875rem` | **11** fixed | IBM Plex Mono 600, `uppercase` | `1.20` | `0.09em` | Table `<th>`, spec-sheet keys, stat labels, field labels, footer column heads, colophon. |

`opsz` is set explicitly via `font-variation-settings` on every serif step. It is load-bearing, not a nicety: Source Serif 4 at 92px with `opsz` left at its default reads thin and papery, and the whole "engineered" claim dies with it.

`font-variant-numeric: tabular-nums` on `num`, `nano`, `micro`, and every numeric `<td>`.

### 2.5 Typographic law

1. **No eyebrows.** There is no repeating uppercase-mono kicker above any section, ever. Section identity is carried by (a) an Archivo index numeral in the spine column, sitting *on* the section rule, and (b) the `d1` headline. Mono appears only where content is genuinely tabular, labelled, or a slug.
2. **`d0` appears exactly once on the entire site.** A second instance means the direction was misunderstood.
3. **One `d1` and one `lede` per section.** No exceptions.
4. No gradient-clipped text. No `background-clip: text`. No `text-shadow`. No `-webkit-text-fill-color`.
5. Emphasis in prose is **italic**, never bold, never colour.
6. `text-wrap: balance` on `d0`/`d1`/`d2`/`d3`; `text-wrap: pretty` on `body`; `hyphens: none`.
7. **Nothing is `text-align: center`** except the 404 page and the `PLATE NOT SUPPLIED` block. Grep-gated.
8. No `text-transform: uppercase` above 15px. Large type is caps-as-authored.

---

## 3. Layout & rhythm

### 3.1 Container and grid

```
--page-max: 1440px
--gutter:   clamp(20px, 3.334vw, 48px)     /* = 48px at >=1440 */
--col-gap:  24px
```

12 columns. At 1440px: content **1344px**, column **exactly 90px**, gap 24px — an integer grid, deliberately.

```css
.grid-12{
  display:grid;
  grid-template-columns:repeat(12,minmax(0,1fr));
  gap:0 var(--col-gap);
  max-width:var(--page-max);
  margin-inline:auto;
  padding-inline:var(--gutter);
}
```

Breakpoints: `sm 640` (4 cols) · `md 768` (8 cols) · `lg 1024` (12 cols) · `xl 1280` (the spine appears) · `2xl 1536`.

### 3.2 The page wrapper — full-bleed without a scroll bug

```css
#page{ position:relative; overflow-x:clip; }
```

`clip`, **not** `hidden`. `overflow: hidden` creates a scroll container and re-parents every `position: sticky` element (the ledger plate, the masthead, the sticky section labels); `overflow: clip` does not. Every full-bleed element then bleeds safely:

```css
.bleed{ left:calc(50% - 50vw); width:100vw; }   /* clipped by #page, never scrolls */
```

This is the only sanctioned full-bleed technique. **CI: no horizontal page scroll at 320 / 360 / 390 / 768 / 1024 / 1280 / 1440 / 1920.**

### 3.3 The three asymmetric splits — reused everywhere

| Split | Grid lines | Cols | Where |
|---|---|---|---|
| **7 : 1 : 4** | content `2/9`, void `9/10`, rail `10/13` | 7 / — / 3 | The Ledger, nameplate row B, slab CTA, contact form + rail |
| **4 : 8** | label `1/5`, content `5/13` | 4 / 8 | Method, Spec Sheet, footer, case-study brief, challenges |
| **9 : 3** | plate `1/10`, data `10/13` | 9 / 3 | Case-study header, hero plate, gallery |

**Asymmetry law:** no two consecutive sections use the same split. Every block is flush left. Nothing is independently `max-width`-centred — everything sits in the grid.

### 3.4 The spine

At ≥1280px a single 1px `--rule-mid` vertical runs from the bottom of the nameplate section to the top of the footer, on the column-1/column-2 boundary:

```css
.spine{ position:absolute; left:var(--spine-x); top:0; bottom:0; width:1px;
        background:var(--rule-mid); }        /* 150px at 1440 */
```

A real absolutely-positioned element inside `#page`, `aria-hidden`, `inset-block`-bounded. It **does not break across sections**; through the two ink slabs a second segment element switches it to `--rule-slab-2`. This one continuous line is the primary "engineered" signal on the page.

Column 1 is the **spine column.** It holds nothing but index numerals (`num`, `--ink-3`), section counters and short mono keys. It is empty more often than it is full. Below 1280px the spine is removed and its numerals move inline, before the headline.

### 3.5 Section separation — four mechanisms, none of them glow

**a. The interrupted rule.** Every section boundary is `border-top: 1px solid var(--rule-strong)` on a `.bleed` element — edge to edge of the viewport, not the container. Sitting **on** that rule, in the spine column, is the section index knocking a visible gap in the line:

```css
.section-index{
  position:absolute; top:0; left:0; transform:translateY(-50%);
  background:var(--section-ground);          /* set per section, not inherited */
  padding-inline-end:12px;
  font:var(--nano); color:var(--ink-2);
}
```

The gap appears where the rule crosses the spine and nowhere else. This is the system's structural signature and it replaces the mono eyebrow *structurally*, not by decree.

**b. Ground shift.** `paper-0 → paper-1 → paper-0`, one step at a time.

**c. Solid-ink slabs.** Exactly two per page, `--ink-slab`, full-bleed, with **no** top hairline — the tonal jump is the boundary.

**d. Alignment.** Every section headline starts at the same x (grid line 2). The eye reads that vertical repetition as structure. This is the mechanism that replaces every card border on the current site.

**Banned in layout:** `backdrop-filter`; `box-shadow` in any form (**the compiled CSS contains zero `box-shadow` declarations** — the masthead uses a real `border-bottom`); `border-radius` above 2px; any `radial-gradient` or `linear-gradient`; any canvas; any per-section colour wash.

### 3.6 Vertical rhythm

Base unit **4px**. Sanctioned values only: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 176`. Any other vertical value is a bug.

| Context | ≥1280 | 768–1279 | <768 |
|---|---|---|---|
| Section padding-block (`--sec-y`) | 112 / 112 | 80 / 80 | 64 / 64 |
| Nameplate padding-block (`--sec-wide`) | 128 / 96 | 96 / 80 | 64 / 64 |
| Slab padding-block (`--sec-tight`) | 64 / 64 | 56 / 56 | 40 / 40 |
| Headline → lede | 24 | 24 | 20 |
| Lede → first block | 48 | 40 | 32 |
| Block → block within a section | 32 | 32 | 24 |
| Ruled list row gap | 0 — rows are separated by their own 1px bottom rule | | |
| Home ledger row height | 112 | 104 | auto, 24 pad |
| `/systems` ledger row height | 168 | 152 | auto, 24 pad |
| Table row height | 44 | 44 | auto, 16 pad |

`scroll-behavior: smooth` is **removed** from `html` — it fights the sticky plate and route-change scroll reset. Per-call: `scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })`.

---

## 4. Motion

Six permitted behaviours. Anything not on this list is banned and fails review.

| # | Where | What | Duration / easing |
|---|---|---|---|
| **M1** | **THE IMPRESSION** (§7) | Pass 1: strike bar `scaleX 0→1`, origin left. Pass 2: ledger title `font-variation-settings` `wdth 100→84, wght 500→700`. Pass 3: plate image `clip-path inset(0 0 100% 0)→inset(0)` + `y −6→0`; outgoing image `opacity 1→0, y 0→−8`. | 180ms `--ease-snap` / 200ms `linear` / 170ms `--ease-out` at 90ms delay / 90ms out. Row text colour hard-steps via `transition: color 0s linear 90ms`. Total 260ms. |
| **M2** | Nameplate, **first paint only** | `DENEO` clip-reveals up from its baseline (`inset(0 0 100% 0)` → `inset(0)`); headline / lede / colophon rail fade in at 80 / 140 / 200ms stagger. Fires once; `initial={false}` on remount. | 520ms nameplate `--ease-snap`, 240ms others |
| **M3** | Masthead scroll hairline | 1px `--accent` bar, `scaleX` = scroll progress, origin left | continuous, `transform` only |
| **M4** | Masthead slab inversion | ground + ink colour swap, driven by `IntersectionObserver` on `[data-ground="ink"]` with `rootMargin:"-72px 0px -100% 0px"` | 120ms `linear`, colour only |
| **M5** | Link hover / focus | underline `1px → 2px` `--accent`, drawn left→right (`scaleX 0→1`); secondary-CTA arrow `x: 0 → 4px` | 140ms `ease-out` |
| **M6** | Button / field | `--accent` fills the primary button from the left (`::before`, `scaleX 0→1`); field underline `1px --rule-strong → 2px --accent`; button `:active { translateY(1px) }` | 160ms `--ease-out` / 120ms `linear` / 60ms |

**Sections themselves never animate in.** There is no scroll-triggered fade, no stagger-on-view, no parallax, no marquee, no typewriter, no number count-up, no infinite pulse, no magnetic button, no custom cursor, no splash loader, no confetti, no toast.

Only `transform`, `opacity`, `clip-path` and `color`/`background-color` animate anywhere in the system. **Nothing animates `height`, `width`, `font-size`, `top` or `left`.** `font-variation-settings` in M1 Pass 2 is the single exception to the compositor-only rule; it is confined to one 12-glyph line inside a fixed-height row, so it triggers no reflow of any sibling.

### 4.1 Reduced motion

```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{
    animation-duration:.01ms!important; animation-iteration-count:1!important;
    transition-duration:.01ms!important; scroll-behavior:auto!important;
  }
  /* Re-enable the four legitimate COLOUR transitions explicitly, by class,
     so a future component cannot defeat the backstop by accident.
     A colour change is not motion; removing it produces a flash. */
  .masthead,.masthead *,
  .ledger-row,.ledger-row *,
  .link-underline,
  .field-underline { transition-duration:120ms!important; }
}
```

Plus `const reduce = useReducedMotion()` in JS:

- **M1** — strike bar renders at `scaleX: 1` with no transition; the press squeeze applies its end state instantly; the plate image swaps with a 100ms opacity crossfade and **zero** translation or clip. The interaction is fully intact, just not animated.
- **M2** — renders its final state, no clip, no fade.
- **M3** — becomes a static full-width 1px `--rule-hair`.
- **M4** — keeps its 120ms colour transition.
- **M5 / M6** — keep the colour and width change; drop the `scaleX` draw and the arrow translate.

**No content is hidden behind motion.** Every animation sits on top of a complete static end state. Removing all of them changes nothing a visitor can learn from any page.

---

## 5. Component grammar

### 5.1 Masthead / nav

Sticky, `height: 72px`, `z-index: 60`. Ground `--paper-0` — **opaque, no blur, no translucency, no shadow.** `border-bottom: 1px solid var(--rule-hair)`. Appearance never changes on scroll except the hairline (M3).

- **Left, flush to the gutter** (not the grid): `DENEO.AI` — Archivo `wght 700, wdth 100`, 15px, `letter-spacing: 0.02em`, `--ink-0`, with `.AI` in `--ink-2`.
- **Right:** `SYSTEMS · ABOUT · CONTACT` in `micro`, `--ink-1`, 32px apart. Then a 24px-tall 1px `--rule-mid` divider. Then the availability indicator (6px `--accent` square + `AVAILABLE` in `micro` `--ink-1`). Then `⌘K` as a real `<kbd>`: 11px mono, 1px `--rule-mid`, radius 2px, ground `--paper-2`.
- Link hover/focus: 1px `--accent` underline draws left→right at `bottom: -6px` (M5). Active route: **2px `--ink-0`** underline, permanent, no animation.
- **Scroll hairline:** 1px `--accent` bar pinned to the masthead's bottom edge, `scaleX` = scroll progress (M3). Replaces the deleted `ScrollProgress` glow bar.
- **Slab inversion (M4):** over a slab the masthead swaps to `--ink-slab` / `--slab-0` / `--rule-slab-2`.
- **`:focus-visible` everywhere:** `outline: 2px solid var(--accent); outline-offset: 3px`. **The ring stacks on top of any active/selected state, never replaces it.** A keyboard user on an already-selected ledger row sees both.
- **Mobile <768px:** links collapse to a `MENU` button opening a full-viewport `--paper-0` panel — `d2`-sized links stacked flush left, 1px `--rule-hair` between each, `role="dialog"`, focus-trapped, Escape closes. **No overlay blur.** There is no hamburger glyph; the word `MENU` in `micro` is the control.

### 5.2 There are no cards. There are ledger rows and plates.

#### 5.2.1 `<LedgerRow>`

An `<li>` wrapping `<a href="/systems/:slug" class="grid-12">`. **No border box, no image, no shadow, no lift, no scale.**

| Region | Content |
|---|---|
| col 1 | Index numeral from `project.order`, `num` Archivo 700 tabular, `--ink-3`, bleeding 12px left of the spine |
| cols 2–7 | Title at `led` (Archivo, see §7.4); 12px below, the **meta line** |
| cols 10–12 (`/systems` only) | `shortDesc` at `body`, `--ink-1`, max `70ch` |

**Meta line — every value derived, nothing typed, nothing constant:**

```
TICKETING · REACT + NODE + POSTGRES · ▪▪▪▪□□□ 4/7 · CANITICK.IT ↗
```

`micro`, `--ink-2`, ` · `-joined: `category` → the first three `techStack` entries → the **7-segment capability micro-bar** (§5.4) with its derived `n/7` → the live domain, or `NO PUBLIC URL` when `project.url` is `null` (`aftermath-events`). **No status glyph** — all seven records are `active` and a constant is not information (§1.6).

Row height 112px (home) / 168px (`/systems`). `border-bottom: 1px solid var(--rule-hair)`; the first row also gets `border-top`. **There is no idle hover state** — activation is the only state change (§7).

#### 5.2.2 `<Plate>` — the one image object

Shared by the ledger, the contact sheet, case-study heroes and galleries.

```
<figure>
  aspect-ratio: 1024/470
  border: 1px solid var(--keyline)          /* on paper */
  border-left: 6px solid var(--accent)      /* the registration bar */
  border-radius: 2px
  padding: 8px                              /* THE MAT — mandatory */
  background: var(--paper-0)                /* the mat colour */
  <img loading="lazy" decoding="async" width height
       style="background: url({lqip}) center/cover">
  <figcaption>   micro, --ink-2, aligned to the plate's INNER edge (8px in)
</figure>
```

**The mat is load-bearing.** Every screenshot in `/public/shots` is a dark-UI crop; without an 8px paper mat inside the keyline, a row of dark rectangles on cream reads as holes punched through the page. On a slab, the mat is `--ink-slab-2` and the keyline is `--rule-slab-2`. **On the contact sheet, the band ground is `--ink-slab`** so dark crops sit on ink where they belong.

No rounded corners beyond 2px, no shadow, no glass, no hover zoom, no lightbox, no skeleton.

Sources come from `PROJECT_SHOTS` in `src/lib/projectShots.js` and dimensions/`lqip` from `src/lib/shots.json`. **Verified inventory: 25 project screenshots across 5 slugs** — `ticketing-os` 1, `msgains` 13, `chookshed-studios` 8, `rugby-league-takeover` 2, `aftermath-events` 1. Plus `LOGO_SHOT`.

#### 5.2.3 `PLATE NOT SUPPLIED`

`caniscan` and `subsecta-arts` have no screenshots. They get a stated absence, never a placeholder:

- Ground `--paper-2` (or `--ink-slab-2` on a slab), 1px `--keyline`, the 6px `--accent` registration bar retained.
- The project's `architecture` sentence in `micro` `--ink-2` at `48ch`, vertically centred — **the one vertical centring permitted on the site.**
- Beneath it, `nano` `--ink-2`: `PLATE NOT SUPPLIED · SYSTEM IS PRIVATE`.

If this state is built lazily — empty box, spinner, placeholder icon — it reproduces exactly the failure being deleted. It is a first-class component with its own review.

### 5.3 Stat — a cell in a divided row, never a card

Four cells across grid lines `2/13`, separated by 1px `--rule-mid` **verticals only** (`border-left` on cells 2–4). `padding: 0 24px`; first cell `padding-left: 0`. The row carries `border-top: 1px solid var(--rule-strong); padding-top: 24px`.

```
7                        <- num, Archivo 700, --ink-0, tabular
SYSTEMS IN PRODUCTION    <- nano, --ink-2, 12px gap
```

Numeral first, label under. No icon, no accent, no border box, no count-up animation.

**Home strip, all four derived (§9.2):** `7 SYSTEMS IN PRODUCTION` · `6 LIVE DOMAINS` · `35 FEATURES SHIPPED` · `13 PROBLEMS WRITTEN UP`.

### 5.4 Capability micro-bar + the cross-reference

**The micro-bar** — seven 4px squares, 3px apart, baseline-aligned to the `micro` meta line. Filled = `--accent`; empty = `--ink-3` (3.23:1, non-text UI ✅). Followed by `n/7` in `micro` `--ink-2`, tabular. `aria-hidden`; the `n/7` text carries the meaning.

**The cross-reference table** (`/about`, §6.4) — the same data as a real `<table>`, 7 system rows × 7 capability columns, ■ present / □ absent, `<caption>`, and a `<tfoot>` row of column totals. Every cell derived at runtime from `SEED_PROJECTS[].features` / `.architecture`; empty cells left honestly empty. This is the module that answers "what has this person actually built" as one artefact.

**The capability set — seven columns, each justified by seed text. Do not add an eighth without seed evidence.**

| # | Capability | Present in | Total |
|---|---|---|---|
| C1 | `PAYMENTS` | ticketing-os, chookshed-studios, msgains | 3 |
| C2 | `QR / ACCESS CONTROL` | ticketing-os, caniscan | 2 |
| C3 | `OFFLINE-FIRST` | caniscan | 1 |
| C4 | `REALTIME SYNC` | ticketing-os, caniscan, subsecta-arts | 3 |
| C5 | `ROLE-SCOPED DATA` | ticketing-os, chookshed-studios, msgains, rugby-league-takeover | 4 |
| C6 | `SIGNED FILE DELIVERY` | chookshed-studios, msgains | 2 |
| C7 | `SUBMISSION WORKFLOW` | subsecta-arts, chookshed-studios, msgains | 3 |

Row totals in `order` sequence — ticketing-os **4**, caniscan **3**, subsecta-arts **2**, chookshed-studios **4**, msgains **4**, rugby-league-takeover **1**, aftermath-events **0**. Column totals `[3,2,1,3,4,2,3]`. **Grand total 18 of 49.**

`aftermath-events` has zero and that stays visible. A row of seven empty squares is what makes the four in `chookshed-studios` believable. Never fill a cell the seed text does not justify. Unit-tested: `capabilityTotal() === 18`, `capabilityRowSums() === [4,3,2,4,4,1,0]`, `capabilityColSums() === [3,2,1,3,4,2,3]`.

### 5.5 CTA — two forms, no third

**Primary button.** `height: 52px`, `padding-inline: 28px`, `border-radius: 2px`, ground `--ink-0`, label `--paper-0` (**16.54:1**). Label in Archivo `wght 700`, 13px, `letter-spacing: 0.08em`, uppercase — buttons are machine, not mono. Hover/focus: `--accent` floods in from the left via `::before` (`scaleX 0→1`, origin left, M6); the label stays `--paper-0` (**4.74:1 on accent ✅**). `:active { translateY(1px) }`. `:focus-visible { outline: 2px solid var(--ink-0); outline-offset: 3px }` — ink, not accent, because the accent is inside the button. On a slab the button inverts: ground `--paper-0`, label `--ink-0`, same accent flood.

**Secondary / text CTA.** Label in `micro` `--ink-0`, permanent 1px `--ink-0` underline at `bottom: -8px`, plus a 10px Archivo `→` 12px to its right. Hover/focus: underline → 2px `--accent`, arrow `translateX(4px)` (M5). Nothing else moves.

No tertiary button, no ghost outline button, no pill, no icon-only button outside the nav.

### 5.6 Form field — underline fields, not boxes

```
NAME *                                <- nano, --ink-2, 8px above; "*" in --accent (a mark)
Deneo                                 <- body, --ink-0
─────────────────────────────         <- 1px --rule-strong; the field's only edge
```

- `background: transparent`, `border: 0`, `border-bottom: 1px solid var(--rule-strong)`, `height: 52px`, no left padding, radius 0. Font size **16px minimum on mobile** to defeat iOS zoom.
- `::placeholder` → `--ink-2`, never italic.
- **Focus:** underline → 2px `--accent` (120ms), label → `--ink-0`, **plus** a real `outline: 2px solid var(--accent); outline-offset: 4px` so keyboard focus never rests on colour alone.
- **Filled:** underline stays `--rule-strong`.
- **Invalid:** 2px `--accent` underline; `aria-invalid="true"`; `aria-describedby` → the error node; message below in `small` **`--ink-0`** (16.54:1 on paper-0) prefixed by an `--accent` `✕` glyph; `role="alert"`. The word "required" also appears in the field's accessible description. **Colour is never the only signal.**
- **Success:** underline `--ink-0`; message in `small` `--ink-0` prefixed by a filled `■` (§1.6). Achromatic — a nominal result does not light a lamp.
- **Disabled:** ground `--paper-2`, text `--ink-2`, underline `--rule-hair`.

**Textarea** — the one boxed field: 1px `--rule-strong`, radius 2px, transparent ground, `padding: 12px`, `min-height: 140px`, `resize: vertical`. A live counter bottom-right **inside** the box: `nano`, `--ink-2`, tabular — `0240 / 1200`.

**`<SwitchBank>` replaces every `<select>`.** A `role="radiogroup"` of `<button role="radio">`, each `micro` `--ink-1`, `padding: 10px 16px`, sitting on a recessed `--paper-2` track with 1px `--rule-hair` verticals between options. Selected: label `--ink-0` + 2px `--accent` bottom rule. **One tab stop**, arrow-key navigable, `aria-checked`. Wraps below 768px. There is no native `<select>` anywhere on the marketing pages.

### 5.7 Status mark — not a pill

An 8 × 8px glyph, 8px gap, then a `micro` label. No container, no rounded pill, no translucent tint, no dot. Geometry and colour per §1.6. Squares, because a specification uses squares.

```
■ LIVE            filled --ink-0      label --ink-0
◧ IN PROGRESS     half   --ink-1      label --ink-1
□ PLANNED         hollow --ink-3      label --ink-2
```

Permitted locations: roadmap tables, form validation, and the single `AVAILABLE` indicator. Nowhere else (§1.6).

### 5.8 Ruled table

A real `<table>` with `<caption>` and `<th scope="row">`.

- `<thead>` cells: `nano`, `--ink-2`, `border-bottom: 1px solid var(--rule-strong)`, `padding-bottom: 8px`, left-aligned (numerics right).
- `<tbody>` rows: `border-bottom: 1px solid var(--rule-hair)`, height 44px. Zebra `--paper-0` / `--paper-1`.
- Row label `<th>`: `micro` `--ink-1`, fixed width.
- Values: `micro` or `small` `--ink-1`, `tabular-nums`.
- Wide tables live in `overflow-x: auto` with `border-right: 1px solid var(--rule-hair)` as the scroll edge — **never a gradient fade.** Never squashed below 768px.

**Dotted-leader `<dl>`** (the spec sheet): `dt` in `nano` `--ink-2`, `dd` in `body` `--ink-1`, joined by a flexible spacer carrying `border-bottom: 1px dotted var(--rule-mid)`; row height 44px. The most print-native detail on the site, and it costs nothing.

### 5.9 Footer

Ground `--paper-0`, `border-top: 1px solid var(--rule-strong)`, `padding-block: var(--sec-y) 32px`. **4 : 8 split.** Height ≈340px.

- **Cols 1–4:** the wordmark `DENEO.AI` at `d2` (46px, Source Serif 4 600, `--ink-0`) — a small nameplate reprise. The availability indicator 24px below.
- **Cols 5–12:** three mono columns, each a `nano` head over `micro` links at 12px rhythm, 1px `--rule-mid` verticals between columns — `SYSTEMS` (all 7 titles, derived) / `SITE` (Systems, About, Contact, Login) / `ELSEWHERE` (email + the 6 live domains, derived).
- **Bottom rail**, above a 1px `--rule-hair`: flush left, `micro` `--ink-2` — `© 2026 DENEO.AI · REACT 18 + VITE · LAST DEPLOY {buildDate}`. Flush right — `SET IN ARCHIVO, SOURCE SERIF 4 AND IBM PLEX MONO`. A real colophon; the only place the build brags, and it does it at 12px.

No back-to-top button. No social icon circles. No newsletter box.

### 5.10 Case-study section

The unit that composes `/systems/:slug`. A `<section>` on the **4 : 8** split with a clause number:

- Cols 1–4, `position: sticky; top: 104px`: the clause number in `num` `--ink-3` (`01`, `02`…) and the clause label at `d2` `--ink-0` (`The problem`, `The build`, `The architecture`). Sticky so the label holds while its prose scrolls.
- Cols 5–12: prose at `body` `--ink-1`, max `66ch`, straight from `SEED_PROJECTS`. Sub-items get a `d3` head and a 1px `--rule-hair` between.
- The section's index numeral knocks a gap in the section rule where it crosses the spine (§3.5a).

Below 1024px the sticky label unsticks and renders inline above its prose.

### 5.11 Command palette (⌘K) — keep, restyle

The one interactive element retained conceptually from the current build. Shell: `--paper-0`, 1px `--rule-strong`, radius 2px, `max-width: 640px`, `top: 15vh`. Backdrop `rgba(18,16,12,0.55)` — **flat, no `backdrop-filter`, no shadow** (the 1px rule and the flat scrim do the work).

Header row 48px: `Search` glyph 14px `--ink-2`, input transparent `body` `--ink-0`, and at the right a derived count in `nano` `--ink-2` — `7 SYSTEMS · 4 PAGES`. Result rows 44px, 1px `--rule-hair` between, label `micro` `--ink-1`, group heads `nano` `--ink-2`. Active row: ground `--paper-1` + a 2px `--accent` left edge — no radius, no translate. Footer strip 32px `--paper-1`: `↑↓ NAVIGATE · ↵ OPEN · ESC CLOSE` in `nano` `--ink-2`. Motion: opacity 0→1, 120ms. No scale, no spring.

### 5.12 Icon policy — five glyphs, site-wide

`lucide-react` is retained, restricted to exactly: **`ArrowUpRight`, `Check`, `Minus`, `Search`, `X`.** Always 14px, `strokeWidth: 1.5`, always inline with text, never inside a container, never above 16px, never as section decoration, never as a "feature icon". **Lint-gated** (§9.6). This one rule kills the icon-card-grid tell permanently.

---

## 6. Page plans

Heights are targets at **1440 × 900**. Every value is a maximum.

### 6.1 `/` — home. Target **4,632px**, hard ceiling **5,200px** (current: 8,578px)

| # | Section | Ground | Split | ≈h | Composition |
|---|---|---|---|---|---|
| — | Masthead (sticky) | `paper-0` | — | **72** | §5.1 |
| **1** | **NAMEPLATE** | `paper-0` | 7 : 1 : 4 | **1,060** | `padding-block: 128 96`. **Row A:** `DENEO` at `d0` (357px, fitted per §2.3), one line. **Row B** (48px below): cols 2–8, headline at `d1`, two lines — *"Seven platforms in production, built and operated by one person."* 24px below, the lede at `58ch` (cols 2–7): *"Ticketing, door operations, client portals and the business automation behind them — from the data model to the deployment."* Cols 10–12: the **colophon rail**, `nano` keys / `micro` values on 1px `--rule-hair` row rules — `STATUS · AVAILABLE FOR WORK` (accent square) · `BASE · AUSTRALIA` · `STACK · REACT · NODE · POSTGRES · STRIPE` · `SURFACE · PUBLIC + GATED`. **Row C** (64px below, `border-top: 1px solid var(--rule-strong)`): the 4 divided stat cells (§5.3, all derived). Then primary `START A CONVERSATION` and secondary `VIEW THE SYSTEMS →`, 32px apart. **No 100vh, no hero image, no canvas, no collage.** |
| **2** | **THE LEDGER** | `paper-0` | 7 : 1 : 4 | **1,180** | The signature interaction (§7). `01` in the spine, knocking the section rule. `d1` cols 2–8: *"Seven systems, six of them on public domains."* One-line lede. Then 7 `LedgerRow`s at 112px against the sticky plate (cols 10–12). Closing secondary CTA: `ALL SEVEN, WITH SPECIFICATIONS →`. |
| **3** | **THE CONTACT SHEET** | **`ink-slab`** | full | **440** | `data-ground="ink"`. No top hairline. `padding-block: var(--sec-tight)`. `02` in the spine in `--ink-3`. One `d3` line in `--slab-0`: *"Six screens from four of the seven builds."* Then a horizontal row of **6 plates** at 380 × 174 (native 1024 × 470), 24px apart, `overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: var(--gutter)`; first plate flush to the gutter, last bleeding past the right edge to signal scrollability. Sources (verified present in `public/shots`): `e3f8a3e70_image`, `398b1bc6e_msgains1`, `b458213d8_msgains2`, `6d49a9d43_chookshed1`, `477945adc_chookshed3`, `428d42180_image`. `micro` `--slab-1` caption under each — `CANITICK.IT · EVENT DASHBOARD`. Wrapper `role="region" aria-label="Screenshot contact sheet" tabindex="0"`; ← → scroll by one plate. **No motion, no hover state, no lightbox.** The band is on ink so the dark crops sit on ink, not punched into cream. |
| **4** | **METHOD** | `paper-1` | 4 : 8 | **620** | Cols 1–4 sticky (`top: 104px`): `03` + `d1` *"Four decisions that show up in every build."* Cols 5–11: four blocks, each a `d3` head over one `body` paragraph at `66ch`, 32px apart with a 1px `--rule-hair` between. **The heads, all falsifiable, all from the seed's own `challenges`:** *"A PostgreSQL advisory lock with a TTL, because two buyers can select the same seat in the same second."* / *"An idempotent Stripe handler plus a polling fallback, because webhook delivery is not guaranteed."* / *"A service worker and IndexedDB, because venue WiFi fails at the door."* / *"User-scoped queries at the API layer, because frontend filtering is not access control."* Col 12: **marginalia** in `nano` `--ink-2`, hanging in the right margin, each aligned to its paragraph's first baseline — `PG ADVISORY LOCKS, TTL-BOUND` · `IDEMPOTENT WEBHOOK + POLL` · `SERVICE WORKER + INDEXEDDB + DELTA SYNC` · `SCOPED AT THE API, NOT THE UI`. |
| **5** | **SPEC SHEET** | `paper-0` | 4 : 8 | **460** | Cols 1–4: `04` + `d1` *"Eight things every engagement includes."* Cols 5–12: an 8-row dotted-leader `<dl>` (§5.8), 44px rows — `SCOPE / one operator, end to end` · `FRONT END / React 18 and Vite, no framework tax` · `DATA / PostgreSQL, migrations in the repo` · `PAYMENTS / Stripe, idempotent webhooks` · `AUTH / role-aware routing, enforced server-side` · `FILES / object storage, signed URLs, short TTL` · `ADMIN / a gated back office, not a CMS bolt-on` · `HANDOVER / your repo, your keys, your database`. |
| **6** | **INK SLAB — CTA** | **`ink-slab`** | 7 : 1 : 4 | **460** | `data-ground="ink"`. Cols 2–8: `d1` in `--slab-0` — *"Tell me what has to work, and what happens if it doesn't."* Then the `lede` in `--slab-1` (8.67:1) from the seed line about taking a small number of projects at a time. Then the inverted primary button. Cols 10–12: `micro` `--ink-3` (5.03:1) direct-contact block — `EMAIL` · `RESPONSE · WITHIN 2 BUSINESS DAYS` · `TIMEZONE · AEST (UTC+10)`. |
| **7** | **FOOTER** | `paper-0` | 4 : 8 | **340** | §5.9 |

**Total ≈ 4,632px.** Ground sequence `paper-0 → paper-0 → ink → paper-1 → paper-0 → ink → paper-0`: exactly two slabs. Sections 1 and 2 share a ground and are separated by the full-bleed hairline plus alignment — which is the point (§3.5).

**Where the 3,946px went:** no 100vh hero; `py-32` (128px) → 112/64; the 4-up icon-card grid deleted; the node-diagram section deleted; the principles section folded into METHOD; three sections of eyebrow + centred headline + centred lede collapsed into section rules; the collage and all 7 black-box mockups replaced by 6 real plates in one 440px band.

**CI: `document.body.scrollHeight <= 5200` at 1440 × 900. Build fails above it.**

### 6.2 `/systems` — ≈2,612px

| Section | Ground | ≈h | Composition |
|---|---|---|---|
| Masthead | `paper-0` | 72 | |
| **HEADER** | `paper-0` | 300 | `d1` *"All seven systems, with the problem each one solved."* + lede. A derived `nano` count line: `07 RECORDS · 06 PUBLIC DOMAINS · 18 / 49 CAPABILITIES MAPPED`. |
| **FILTER RAIL** | `paper-0` | 64 | `border-block: 1px solid var(--rule-hair)`. A real `role="tablist"` of `micro` buttons over the 6 distinct `category` values, derived: `ALL 07 · TICKETING 01 · REALTIME 01 · COMMUNITY 01 · STUDIO 01 · FITNESS 01 · EVENT 02`. Active tab: 2px `--ink-0` underline. Right-aligned, a live `nano` count `07 / 07 SHOWN`. **Filtering is instant — no `AnimatePresence`, no `layout` prop, no reflow animation.** |
| **THE LEDGER** | `paper-0` | 1,176 | 7 rows × 168px. Same grammar as §5.2.1 with the `shortDesc` line in cols 10–12. **The sticky plate is present here too** — same component, same interaction, same reduced-motion path (§7). |
| **TOTALS STRIP** | `paper-1` | 200 | A ruled strip of the four derived stat cells (§5.3) plus a `micro` line: `25 SCREENSHOTS ACROSS 5 SYSTEMS · 2 SYSTEMS PRIVATE`. |
| **INK SLAB — CTA** | `ink-slab` | 460 | As home §6. |
| **FOOTER** | `paper-0` | 340 | |

### 6.3 `/systems/:slug` — 3,600–5,280px, driven entirely by `projectSeedData.js`

| # | Section | Ground | Split | ≈h | Composition |
|---|---|---|---|---|---|
| 1 | **CASE HEADER** | `paper-0` | 9 : 3 | 620 | Two `micro` pager links above the title: `← 03 SUBSECTA` / `05 MSGAINS FITNESS →`. Cols 1–9: the project title at **`d1`** (never `d0` — that belongs to the nameplate alone) with its `order` numeral in the spine; below, `summary` as `lede` at `58ch`. Cols 10–12: the **fact rail**, `nano`/`micro` rows on 1px `--rule-hair` — `CATEGORY` · `LIVE AT` (accent-underlined external link + `ArrowUpRight`) **or** `NO PUBLIC URL` when `url` is `null` · `STACK` (each `techStack` entry on its own `micro` line) · `CAPABILITIES` (the micro-bar + `n/7`) · `FEATURES` (derived count) · `PROBLEMS WRITTEN UP` (derived count) · `TAGS`. |
| 2 | **HERO PLATE** | `paper-1` | full | 560 | `heroShot(slug)` at full content width in the 1024/470 box, 8px mat, 1px keyline, 6px registration bar, `micro` caption. For `caniscan` and `subsecta-arts`: `PLATE NOT SUPPLIED` (§5.2.3). |
| 3 | **THE BRIEF** | `paper-0` | 4 : 8 | 700 | Three case-study sections (§5.10) straight from the data — `problem`, `solution`, `architecture` — under `d2` clause labels *The problem* / *The build* / *The architecture*, `body` at `66ch`, 48px apart, 1px `--rule-hair` between. |
| 4 | **FEATURES** | `paper-1` | full | 620 | A numbered `<ol>` in **two type columns** (`columns: 2; column-gap: 64px; column-rule: 1px solid var(--rule-hair)`), each item a `num` index in `--ink-3` + `d3` title + `small` `--ink-2` desc, 32px apart. A numbered specification, not a grid of icon cards. |
| 5 | **INK SLAB — WHAT WAS HARD** | `ink-slab` | 4 : 8 | 540 | `challenges` as 1–3 rows: `d3` `--slab-0` title + `body` `--slab-1` desc, 1px `--rule-slab` between. **This is the section that proves engineering, so it gets the loudest treatment on the page.** |
| 6 | **GALLERY** | `paper-2` | 9 : 3 | 0 / 528 / 928 | Two-up plate grid, 32px gap, `micro` captions from `PROJECT_SHOTS`. **Capped at the first 4 plates**, remainder behind a `<details>` disclosure labelled `SHOW ALL 13 SCREENS` — no animation. Renders **not at all** when the slug has ≤1 shot (`ticketing-os`, `aftermath-events`, `caniscan`, `subsecta-arts`). `msgains` (13) and `chookshed-studios` (8) get the disclosure; `rugby-league-takeover` (2) gets one row. |
| 7 | **ROADMAP** | `paper-0` | 4 : 8 | 440 | A ruled table of `roadmap[]` — `ITEM · DETAIL · STATE`, 44px rows, the three-state status mark in the state column (§5.7). **The only place the status vocabulary carries real information.** |
| 8 | **INK SLAB — CTA** | `ink-slab` | 7 : 1 : 4 | 460 | As home. Note: this page has two slabs (5 and 8) — at the ceiling, by design. |
| — | **FOOTER** | `paper-0` | 4 : 8 | 340 | |

`gallery: []` on all seven records today. That field is not used — the gallery reads `PROJECT_SHOTS`.

### 6.4 `/about` — ≈3,812px

| # | Section | Ground | Split | ≈h | Composition |
|---|---|---|---|---|---|
| 1 | **HEADER** | `paper-0` | 7 : 1 : 4 | 560 | `d1` *"I have built and shipped seven platforms since 2021, and I still operate six of them."* + lede. Right rail: the colophon (base, stack, availability, response window). |
| 2 | **THE LONG VERSION** | `paper-1` | 4 : 8 | 820 | Sticky `01` + label in cols 1–4. One continuous prose run at `body`, `66ch`, 4–5 paragraphs, **italic for emphasis, never bold**, plus **one pull quote** at `d2` breaking into the left margin (cols 1–8, `border-left: 3px solid var(--accent)`, `padding-left: 24px`). The pull quote is the only 3px accent rule on the page and contains **no accent text** (§1.4). |
| 3 | **THE RECORD** | `paper-0` | full | 480 | A real `<table>`. `nano` `<th>` row with `border-bottom: 1px solid var(--rule-strong)`; 7 rows — `№ · SYSTEM · DOMAIN · CATEGORY · CAPABILITIES · SCREENS`. `DOMAIN` renders the live host or `PRIVATE`; `SCREENS` is the derived screenshot count (1 / 0 / 0 / 8 / 13 / 2 / 1). Zebra `paper-0` / `paper-1`, 1px `--rule-hair` rows, tabular numerals, `<caption class="nano">SEVEN SYSTEMS, GENERATED FROM THE PROJECT RECORDS</caption>`. `overflow-x: auto` below 768px. |
| 4 | **THE CROSS-REFERENCE** | `paper-1` | full | 520 | §5.4 as a full `<table>`: 7 rows × 7 capability columns, ■ / □, `<tfoot>` totals `[3,2,1,3,4,2,3]`, `<caption>` `18 OF 49 CROSSPOINTS PRESENT`. Column heads in `nano`, rotated **only below 1024px** — at desktop they fit horizontally, and rotated 10px labels are banned. **This section replaces a list of tool names.** A tool list is a mood board; this is evidence. |
| 5 | **THREE PROBLEMS** | `paper-0` | 4 : 8 | 560 | Cols 1–4: `04` + `d1` *"Three problems I get hired to solve."* Cols 5–12: three rows, `border-top: 1px solid var(--rule-hair)`, ~170px each: a 90px cell holding `01` at `num` in `--ink-3`, then a `d3` head in `--ink-0` + `body` in `--ink-1` at `56ch`. Heads are named failures: *"Selling the same seat twice"* · *"Scanning a ticket with no WiFi at the door"* · *"Running a studio out of WeTransfer and a spreadsheet"* — the third is the `chookshed-studios` `problem` field, near-verbatim. **No icons. Three wide rows, not a 4-up grid.** |
| 6 | **INK SLAB — CTA** | `ink-slab` | 7 : 1 : 4 | 460 | |
| — | **FOOTER** | `paper-0` | 4 : 8 | 340 | |

### 6.5 `/contact` — ≈1,652px. **No hero.**

**A contact page with a hero is a tell.** This rule is written down so a future contributor cannot undo it. The masthead's bottom rule is the only thing above the headline.

| # | Section | Ground | Split | ≈h | Composition |
|---|---|---|---|---|---|
| 1 | **HEADER** | `paper-0` | 4 : 8 | 300 | `d1` *"What are you building, and what is it replacing?"* + a two-line lede. |
| 2 | **THE BRIEF FORM** | `paper-0` | 7 : 1 : 4 | 940 | Cols 2–8: `<fieldset>` groups with `nano` legends and 1px `--rule-hair` between — **WHO** (name, email, organisation) · **WHAT** (project type as a `SwitchBank`: `TICKETING · EVENT OPS · BUSINESS AUTOMATION · CLIENT PORTAL · SOMETHING ELSE`; budget band the same; message `<textarea>` with the 1,200-char counter) · **WHEN** (timeline `SwitchBank`). Submit = primary `SEND THE BRIEF`. Validation on blur and on submit; an `aria-live="polite"` error summary above the button; focus moves to the first invalid field. Success replaces the form in place with a `d2` line, a `micro` reference number and a `body` line about the 2-business-day response — **no toast, no confetti, no modal, no redirect.** Cols 10–12, sticky `top: 104px`: **WHAT HAPPENS NEXT** as a numbered `micro`/`small` list on 1px rules — `01 I read it properly` · `02 A reply within 2 business days` · `03 A 30-minute call` · `04 A written scope with a fixed price` — plus the direct email as an accent-underlined `micro` link for people who will not use a form. |
| — | **FOOTER** | `paper-0` | 4 : 8 | 340 | No slab CTA — this page **is** the CTA. |

### 6.6 `/admin/*` — required work, scoped explicitly

The admin area is **not** protected by the shadcn rebuild alone. All 18 files in `src/components/admin/` and the pages in `src/pages/admin/` carry hardcoded classes, not variables — measured: **69 × `cyan-300`, 31 × `cyan-400`, 9 × `cyan-200`, 5 × `cyan-100`, 6 × `backdrop-blur`, 5 × `#050A14`, 3 × `#00D4FF`, 3 × `bg-gradient`, 2 × `from-cyan`.** These will not be fixed by touching `:root`.

**Decision: `/admin` is ported in the same release, as an extension of the ink slab.** It is the one place on the site a fully dark, dense, ruled surface is exactly right, it sits behind auth so it is outside the "two slabs per page" budget, and the `--slab-*` ink ramp already clears AA on it (16.28 / 8.67 / 5.03).

Required admin work, itemised:
1. Grounds → `--ink-slab` / `--ink-slab-2`; ink → `--slab-0` / `--slab-1` / `--ink-3`; rules → `--rule-slab` / `--rule-slab-2`.
2. `AdminStatusPill.jsx` → the `StatusMark` glyph vocabulary (§5.7), on the slab ink ramp.
3. All tables (`ClientTable`, `InquiryTable`, `InvoiceTable`) → `RuledTable` on slab tokens.
4. All modals (`ClientModal`, `InquiryModal`, `InvoiceModal`) → flat scrim, 1px `--rule-slab-2`, radius 2px, **no `backdrop-blur`, no shadow**.
5. All inputs → `RuledField` on slab tokens.
6. **`recharts` needs its own theming pass**: `AnalyticsCharts.jsx` and `src/components/ui/chart.jsx` consume `--chart-1..5`, which are rewritten to the ink ramp in §1.9. Axes, grid lines and tooltips go to `--rule-slab-2` / `--slab-1`. Series colour is achromatic ink steps with `--accent` reserved for the single highlighted series.
7. `AdminPipelineBoard.jsx` uses `@hello-pangea/dnd`? **No — verified zero imports.** Remove the dependency (§8.4).

---

## 7. Signature interaction — THE IMPRESSION

**Where:** home section 2 and the `/systems` ledger. One component, `<Ledger rows plate />`, used by both.

### 7.1 What a visitor sees

A printed ledger of seven systems. Selecting a line — with a pointer or with the keyboard — **strikes a full-bleed black bar through it**, the row's name **compresses and thickens as the bar passes under it**, and a real screenshot **clips down into a plate** on the right like a second pass on a press. The plate keeps a permanent 6px vermilion registration bar down its left edge. Nothing resets on pointer-leave, so the page always holds a composed frame — including at first paint, in a screenshot, and if pointer events never fire at all.

### 7.2 Structure (≥1024px), 7 : 1 : 4

```
col 1     cols 2–7                                          cols 10–12
01        CANITICK.IT                                        ┌──────────────┐  sticky, top:104px
          TICKETING · REACT + NODE + POSTGRES ·              │▌ screenshot  │  aspect 1024/470
          ▪▪▪▪□□□ 4/7 · CANITICK.IT ↗                        └──────────────┘  8px mat, 1px keyline
──────────────────────────────────────────────────────       TICKETING-OS
02        CANISCAN                                           4 / 7 CAPABILITIES
          REALTIME · REACT + NODE + POSTGRES ·               REACT · NODE · POSTGRES · STRIPE
          ▪▪▪□□□□ 3/7 · CANISCAN.IT ↗                        CANITICK.IT ↗
──────────────────────────────────────────────────────
```

`<ul role="list">`; rows are `<a href="/systems/:slug">`. Plate is `<aside aria-hidden="true">` — it is a visual duplicate of information already in the row. The static mono readout beneath the plate is derived, not decorative.

### 7.3 Selection model

```jsx
const [active, setActive] = useState(0);   // MOUNTS COMPOSED. Never null.
```

- `onPointerEnter` and `onFocus` on a row both call the same `select(i)`.
- **Roving tabindex:** `tabIndex={i === active ? 0 : -1}`. `onKeyDown`: ArrowDown/ArrowRight → `select(min(i+1,6))` + `focus()`; ArrowUp/ArrowLeft → `select(max(i-1,0))` + `focus()`; Home/End → first/last; Enter/Space → native `<a>` navigation. All movement keys `preventDefault()`.
- `onPointerLeave` on the list does **not** reset.
- `active` is a single integer, never a set. **Test: exactly one `[data-active="true"]` node exists at all times.**

### 7.4 Pass 1 — THE STRIKE

```jsx
<motion.div
  aria-hidden
  className="absolute inset-y-0 -z-10"
  style={{ left:'calc(50% - 50vw)', width:'100vw',
           background:'var(--ink-0)', transformOrigin:'left' }}
  initial={{ scaleX: reduce ? 1 : 0 }}
  animate={{ scaleX: 1 }}
  transition={reduce ? { duration: 0 } : { duration: 0.18, ease: [0.16,1,0.3,1] }}
/>
```

Full-bleed is safe because `#page` carries `overflow-x: clip` (§3.2) — the `100vw` overflow is clipped and can never create horizontal scroll, and `clip` does not create a scroll container, so the sticky plate and sticky masthead are unaffected. **Same values at every breakpoint** — there is no separate mobile bleed rule to get wrong.

The row's own text flips with a **hard step**, never fading through grey:

```css
.ledger-row[data-active="true"]           { color: var(--paper-0);
                                            transition: color 0s linear 90ms; }
.ledger-row[data-active="true"] .idx      { color: var(--ink-3); }    /* 5.03:1 on ink */
.ledger-row[data-active="true"] .meta     { color: var(--slab-1); }   /* 8.67:1 on ink */
@media (prefers-reduced-motion: reduce){
  .ledger-row[data-active="true"]         { transition: none; }
}
```

### 7.5 Pass 2 — THE PRESS SQUEEZE

The row title is set in **Archivo** (the machine sets the register), which is why this move is possible: Source Serif 4 has no width axis.

```css
.ledger-row .title{
  font-family: var(--font-machine);
  font-size: clamp(1.75rem, 1.332rem + 1.71vw, 2.875rem);   /* CONSTANT. Never animated. */
  line-height: 1.0; letter-spacing: -0.02em;
  font-variation-settings: 'wght' 500, 'wdth' 100;
  color: var(--ink-2);
  transition: font-variation-settings 200ms linear;
}
.ledger-row[data-active="true"] .title{
  font-variation-settings: 'wght' 700, 'wdth' 84;
  color: var(--paper-0);
}
```

The letterforms **narrow and thicken at constant size** as the black bar passes under them: the name reads as *compressed by the press*, an effect no template produces. Critically, `font-size`, `height`, `top` and `left` are **never** animated — the row height is fixed, so this is one 12-glyph shaping pass inside a fixed box, with zero reflow of any sibling. That is the difference between this and the naive version, which animates `height` and `font-size` across five rows and janks on mid-tier Android.

**Feature gate — measure the axis, do not ask about the property.** `CSS.supports('font-variation-settings', "'wdth' 84")` tests *property* support, not whether the loaded font actually has a `wdth` axis, so it is useless here:

```js
// src/lib/probeWidthAxis.js — runs once, memoised.
export function probeWidthAxis(){
  const s = document.createElement('span');
  s.textContent = 'CANITICK.IT';
  s.style.cssText =
    'position:absolute;visibility:hidden;white-space:pre;font:700 100px Archivo;';
  document.body.appendChild(s);
  s.style.fontVariationSettings = "'wdth' 125";
  const wide = s.offsetWidth;
  s.style.fontVariationSettings = "'wdth' 62";
  const narrow = s.offsetWidth;
  s.remove();
  return wide - narrow > 4;   // the axis is live only if the advance actually moves
}
```

If it returns `false`, hold `'wdth' 100` in both states and morph `wght 500 → 700` only. The interaction still reads; it just does not squeeze. Call it after `document.fonts.ready`.

### 7.6 Pass 3 — THE IMPRESSION

```jsx
<AnimatePresence mode="popLayout" initial={false}>
  <motion.img key={shot.name} src={shot.src}
    width={shot.width} height={shot.height}
    alt="" aria-hidden decoding="async"
    style={{ background:`url(${shot.lqip}) center/cover` }}
    initial={reduce ? { opacity:0 } : { clipPath:'inset(0 0 100% 0)', y:-6 }}
    animate={reduce ? { opacity:1 } : { clipPath:'inset(0 0 0% 0)',  y:0  }}
    exit=   {reduce ? { opacity:0 } : { opacity:0, y:-8 }}
    transition={reduce
      ? { duration:0.10 }
      : { duration:0.17, delay:0.09, ease:[0.2,0,0,1], exit:{ duration:0.09 } }} />
</AnimatePresence>
```

**There is no vermilion "registration pass" flash.** It was cut: a coloured wipe behind every image swap is the one moment this direction would read as a premium template, and the press metaphor is already carried structurally by the permanent 6px registration bar. Two passes, 260ms total, `transform` / `opacity` / `clip-path` only — compositor-only, no layout thrash.

### 7.7 The residue — informational, not decorative

What makes the still frame worth looking at is that it is **complete**, not that it is garnished:

1. The plate's permanent `border-left: 6px solid var(--accent)` registration bar.
2. The 8px `--paper-0` mat inside the 1px `--keyline`, so the dark crop reads as a mounted print rather than a hole.
3. The static mono readout beneath the plate — slug · `n/7 CAPABILITIES` · stack · live domain (or `NO PUBLIC URL`), all derived. **The interaction carries information.**

There is **no 96px accent folio numeral.** It was designed to be screenshotted, and designed-to-be-screenshotted is itself a tell.

### 7.8 No-screenshot state

`caniscan` and `subsecta-arts` render `PLATE NOT SUPPLIED` (§5.2.3) with the 6px registration bar retained and Pass 3 replaced by a 100ms opacity crossfade of the text block. The interaction never reads as broken, and the site's own promise of truthful product storytelling survives contact with the data.

### 7.9 Accessibility contract

- The plate and everything inside it is `aria-hidden="true"`.
- Each row's accessible name is complete on its own, via visible text plus one `<span class="sr-only">`: `"01. CANITICK.IT — ticketing — React, Node.js, PostgreSQL — 4 of 7 capabilities — live at canitick.it"`.
- Row `:focus-visible`: `outline: 2px solid var(--accent); outline-offset: -2px` — **inset**, so it reads against the black strike bar as well as against paper (2px non-text UI component; 3.44:1 vs `--ink-0`, 4.74:1 vs `--paper-0`, both ✅ ≥3:1). **The ring stacks on top of the active styling; it never replaces it.**
- Keyboard-only users get the identical three passes, because focus and hover share one `select()`.
- The plate is not a live region — no announcement spam on arrow-key traversal.

### 7.10 Below 1024px

The plate is **unmounted via `matchMedia`, not CSS-hidden**, so phones never download the images twice. Each row renders its own inline plate at 100% width beneath its meta line, `loading="lazy"`. The strike bar still fires on `:focus-visible` and on tap. Row height becomes `auto` with 24px padding.

### 7.11 Invariants to test

1. Exactly one `[data-active="true"]` node at all times.
2. `active === 0` on mount, before any interaction.
3. Tab reaches the list as one stop; arrows traverse all seven; each focus produces the identical visual state as hover.
4. With `prefers-reduced-motion: reduce`, every end state is identical to the animated version.
5. No horizontal scroll at any of the eight test widths with a row active.
6. `probeWidthAxis()` returning `false` leaves the interaction fully functional.

---

## 8. Deletions

All paths below were verified against the working tree.

### 8.1 Files — delete outright (44)

```
src/components/hero/InteractiveGridField.jsx        particle / constellation canvas
src/components/hero/EnhancedProductCollage.jsx      the fake console collage
src/components/hero/HeroSectionNew.jsx              gradient-word headline + collage
src/components/sections/SystemArchitectureShowcase.jsx   animated node diagram
src/components/sections/FrontendCraftSection.jsx    4-up lucide-icon-in-rounded-square grid
src/components/sections/EngineeringPrinciplesSection.jsx
src/components/sections/PremiumCTASection.jsx
src/components/sections/PremiumFeaturedProject.jsx
src/components/sections/SystemsIndexPanel.jsx
src/components/home/CapabilityPanel.jsx
src/components/home/WhatIBuildNew.jsx
src/components/home/FeaturedSystemsNew.jsx
src/components/home/PremiumProjectCard.jsx
src/components/showcase/AftermathRichMockup.jsx     ← the eight broken black boxes
src/components/showcase/CaniscanRichMockup.jsx
src/components/showcase/CanitickRichMockup.jsx
src/components/showcase/ChookshedRichMockup.jsx
src/components/showcase/MsgainsRichMockup.jsx
src/components/showcase/RugbyRichMockup.jsx
src/components/showcase/SubsectaRichMockup.jsx
src/components/showcase/ScreenshotDeck.jsx          → kit/ContactSheet.jsx
src/components/ds/GlassCard.jsx                     glassmorphism
src/components/ds/GlassModal.jsx                    glassmorphism
src/components/ds/AnimatedGrid.jsx                  animated grid background
src/components/ds/SectionHeader.jsx                 eyebrow generator #1
src/components/ds/TestimonialCard.jsx               no testimonials exist in the data
src/components/ds/MetricCard.jsx                    → kit/StatCell.jsx
src/components/ds/CTASection.jsx
src/components/ds/HeroLayout.jsx
src/components/ds/ProjectBadge.jsx
src/components/ds/TechBadge.jsx                     stacks are mono text, not chips
src/components/ds/TimelineItem.jsx
src/components/ds/ProjectCard.jsx                   → kit/LedgerRow.jsx
src/components/ds/StatusBadge.jsx                   → kit/StatusMark.jsx
src/components/ds/CommandPalette.jsx                duplicate of command/CommandMenu.jsx
src/components/ds/ContactForm.jsx                   → kit/BriefForm.jsx
src/components/contact/PremiumContactForm.jsx       → kit/BriefForm.jsx
src/components/ui/SpotlightCard.jsx                 cursor-follow glow
src/components/ui/MagneticButton.jsx                magnetic hover
src/components/ui/ScrollProgress.jsx                → the 1px masthead hairline (M3)
src/components/ui/BackToTop.jsx                     the floating glow circle
src/components/ui/SectionHeading.jsx                eyebrow generator #2
src/components/ui/StatusBadge.jsx                   duplicate of ds/StatusBadge.jsx
src/components/ui/CommandButton.jsx                 folded into the masthead <kbd>
```

**Rewrite in place:** `layout/NavBar.jsx` · `layout/Footer.jsx` · `layout/GlobalLayout.jsx` (adds `#page` + `.spine`) · `ds/Button.jsx` · `ds/ProjectDetailLayout.jsx` · `ui/Shot.jsx` → `kit/Plate.jsx` (keep its `shots.json` lookup) · `command/CommandMenu.jsx` (§5.11) · all of `case-study/*` (retarget to §5.10) · all of `src/components/admin/*` (§6.6).

**Keep untouched:** `src/components/ui/*` shadcn primitives (they resolve through the rebuilt token block in §1.9) · `AdminProtectedRoute.jsx` · `ProtectedRoute.jsx` · `AuthLayout.jsx` · `GoogleIcon.jsx` · `UserNotRegisteredError.jsx` · `ui/PWAUpdatePrompt.jsx` · `ui/RouteFallback.jsx`.

### 8.2 CSS — delete from `src/index.css`

The `@import` of Instrument Serif / Inter / JetBrains Mono → self-hosted `@font-face` per §2.2.

Utilities **and all their call sites**: `.text-gradient` · `.text-gradient-subtle` · `.text-shimmer` · `.glass` · `.glass-elevated` · `.aurora-bg` · `.animate-aurora` · `.glow-blue` · `.glow-cyan` · `.border-glow` · `.glow-indigo` · `.glow-emerald` · `.glow-amber` · `.animate-pulse-glow` · `.animate-float-up` · `.grid-bg` · `.grid-bg-dense` · `.bg-section-premium` · `.bg-section-indigo` · `.bg-section-emerald` · `.system-panel` · `.system-panel-elevated` · **`.eyebrow`** · `.eyebrow-accent` · `.cursor-blink` · `.display-1` · `.display-2` · `.lede` (redefined per §2.4).

Keyframes: `aurora` · `pulse-glow` · `blink-cursor` · `scan-line` · `float-up` · `grid-fade` · `text-shimmer`.

Variables: every `--blue-*` · `--cyan-*` · `--navy-*` · `--glow-*` · `--bg-*` · `--border-subtle` · `--border-active` · `--text-primary/secondary/muted` · all seven `--accent-{emerald,teal,violet,indigo,amber,rose,pink}` · all eight `--project-*` · `--chart-3/4/5` · every `--sidebar-*`.

From `html`: `color-scheme: dark` → `light`; delete `scroll-behavior: smooth`; delete `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale` (they thin type on light grounds). From `body`: delete `overflow-x: hidden` (replaced by `overflow-x: clip` on `#page`) and the hardcoded `#050A14` / `#F0F4FF`. Delete the 4px cyan `::-webkit-scrollbar` overrides (use `scrollbar-color`). Restyle `.skip-link`: radius 2px, ground `--ink-0`, text `--paper-0`, 2px `--accent` bottom rule.

### 8.3 `tailwind.config.js` — delete

`darkMode: ["class"]` · `colors.navy` · `colors.electric` · `colors.cyan` · `colors.sidebar` · **all six `boxShadow` entries** (`glow-blue`, `glow-cyan`, `glow-blue-lg`, `glow-cyan-lg`, `panel`, `card-hover`) · `backgroundImage.blue-glow` · `.cyan-glow` · `.gradient-radial` · `.gradient-conic` · keyframes and animations `aurora`, `pulse-glow`, `scan`, `float-node` · `fontSize['display-xl'|'display-lg'|'display-md']` · `fontFamily.heading/body/display`.

### 8.4 Dependencies — remove from `package.json`

Verified **zero** references in `src/`: `three` (~600 KB) · `canvas-confetti` · `html2canvas` · `jspdf` · `react-leaflet` · `react-quill` · `lodash` · `@hello-pangea/dnd`.

`moment` — **remove outright.** Both grep hits are English prose ("at the worst possible moment", "the moment they are needed"); there is no `import moment` anywhere. No `date-fns` migration is required.

`next-themes` — remove after repointing its single consumer `src/components/ui/sonner.jsx` to a hardcoded light theme. The site has one appearance.

**Keep:** `recharts` (admin analytics — needs the theming pass in §6.6) · `framer-motion` · `lucide-react` (five glyphs, §5.12) · `date-fns` · `cmdk` · all Radix packages.

### 8.5 Data — stop rendering

`SEED_PROJECTS[].color` on all seven records. **Keep the field** (it is part of the entity schema); **no component may read it.** Per-project brand colours are the single largest source of the "arbitrary per-section colour wash" tell and are replaced by one vermilion for all seven. Grep-gated (§9.6).

`SEED_PROJECTS[].status` is not rendered in any index, ledger, table or header, because all seven values are `'active'` (§1.6). It is rendered **only** for `roadmap[].status`, where `planned` and `in_progress` genuinely occur.

`SEED_PROJECTS[].gallery` is `[]` on all seven and is unused; the gallery reads `PROJECT_SHOTS`.

### 8.6 Patterns — banned at code review

Centred section stacks · any `backdrop-filter` · any `box-shadow` · any gradient of any kind · any `border-radius > 2px` · any repeating mono eyebrow · any 4-up icon-card grid · any per-section colour wash · any scroll-triggered section reveal · any number count-up · any status column over a constant · any hand-drawn fake UI or invented data · any accent letterform · any motion not in the six-row inventory in §4.

---

## 9. Implementation notes for the build swarm

### 9.1 Order of work — build these first, in this order

1. **`src/design/tokens.css`** — §1.8 + §1.9 verbatim. Nothing else can be built until this lands.
2. **`src/design/type.css`** — the twelve steps of §2.4 as classes (`.d0 … .nano`) with `font-variation-settings` per step, plus the five `@font-face` blocks and the two fallback faces of §2.2.
3. **`src/lib/derive.js`** — §9.2. **No number may be typed into JSX before this exists.**
4. **`src/components/layout/Page.jsx`** — `#page` wrapper (`position: relative; overflow-x: clip`) + `<Spine />` + `<Section>` with its interrupted rule and index (§3.5a).
5. **`src/components/kit/`** — the shared primitives, in this order: `Plate.jsx`, `StatusMark.jsx`, `RuledTable.jsx`, `DottedList.jsx`, `StatCell.jsx`, `CapabilityBar.jsx`, `Key.jsx` (primary button), `TextLink.jsx`, `RuledField.jsx`, `SwitchBank.jsx`, `BriefForm.jsx`, `ContactSheet.jsx`, `LedgerRow.jsx`.
6. **`src/components/ledger/`** — `Ledger.jsx`, `LedgerPlate.jsx`, `useLedgerSelection.js`, plus `src/lib/probeWidthAxis.js` (§7.5).
7. Pages, in order: `/` → `/systems` → `/systems/:slug` → `/about` → `/contact`.
8. `/admin` port (§6.6) — same release, not a follow-up.

### 9.2 `src/lib/derive.js` — every number on the site comes from here

**Law: no count, total, percentage or list length is typed into any component.** All of it is computed from `SEED_PROJECTS` and `PROJECT_SHOTS`, and all of it is unit-tested so a displayed claim can never drift from the data.

```js
export const systems            = () => [...SEED_PROJECTS].sort((a,b)=>a.order-b.order);
export const systemCount        = () => systems().length;                       // 7
export const liveDomainCount    = () => systems().filter(p=>p.url).length;      // 6
export const featureCount       = () => sum(systems(), p=>p.features.length);   // 35
export const challengeCount     = () => sum(systems(), p=>p.challenges.length); // 13
export const roadmapCount       = () => sum(systems(), p=>p.roadmap.length);    // 15
export const roadmapByState     = () => ({ in_progress:3, planned:12 });        // derived
export const categories         = () => uniq(systems().map(p=>p.category));     // 6
export const techIndex          = () => /* tech -> [slugs] */;                  // 11 keys
export const screenshotCount    = () => sum(Object.values(PROJECT_SHOTS), a=>a.length); // 25
export const slugsWithShots     = () => Object.keys(PROJECT_SHOTS).length;      // 5
export const capabilityMatrix   = () => /* 7x7 boolean, from CAPABILITY_MAP */;
export const capabilityRowSums  = () => [4,3,2,4,4,1,0];
export const capabilityColSums  = () => [3,2,1,3,4,2,3];
export const capabilityTotal    = () => 18;   // of 49
```

**Test fixtures — assert every one of these. They are the true values, verified against the seed file:**

| Assertion | Value |
|---|---|
| `systemCount()` | **7** |
| `liveDomainCount()` | **6** (only `aftermath-events` has `url: null`) |
| `featureCount()` | **35** (6 + 5 + 5 + 4 + 5 + 4 + 6) |
| `challengeCount()` | **13** (3 + 2 + 2 + 1 + 2 + 1 + 2) |
| `roadmapCount()` | **15**, of which `in_progress` **3**, `planned` **12** |
| `categories().length` | **6** (`ticketing`, `realtime`, `fitness`, `event`, `community`, `studio`) |
| `Object.keys(techIndex()).length` | **11**; React 7, Node.js 6, PostgreSQL 6, Stripe 3, WebSockets 2, TypeScript 1, Service Workers 1, S3-compatible storage 1, JavaScript 1, CSS 1, AI-assisted development 1 |
| `slugsWithShots()` | **5** |
| `screenshotCount()` | **25** (1 + 13 + 8 + 2 + 1) |
| `capabilityTotal()` | **18** of 49 |
| `capabilityRowSums()` | **[4, 3, 2, 4, 4, 1, 0]** in `order` sequence |
| `capabilityColSums()` | **[3, 2, 1, 3, 4, 2, 3]** |
| `roadmapByState().in_progress` | **3** (`ticketing-os` payout dashboard, `subsecta-arts` mix player, `chookshed-studios` gallery notification) |

Also assert the class of claim, not just the function: a test must confirm that the string rendered by the `/systems` count line **equals** `` `0${systemCount()} RECORDS · 0${liveDomainCount()} PUBLIC DOMAINS · ${capabilityTotal()} / 49 CAPABILITIES MAPPED` ``. A function returning the right number is not enough if the copy hardcodes a different one — that is exactly how "5 LIVE DOMAINS" got onto the page.

`CAPABILITY_MAP` lives in `src/lib/capabilities.js` as an explicit `{ slug: [capIds] }` literal with a source comment per entry naming the seed sentence that justifies it. It is **data with citations**, not inference.

### 9.3 Tailwind config additions

```js
theme.extend = {
  colors: {
    paper:   { 0:'var(--paper-0)', 1:'var(--paper-1)', 2:'var(--paper-2)' },
    slab:    { DEFAULT:'var(--ink-slab)', 2:'var(--ink-slab-2)',
               ink:'var(--slab-0)', dim:'var(--slab-1)' },
    ink:     { 0:'var(--ink-0)', 1:'var(--ink-1)', 2:'var(--ink-2)', 3:'var(--ink-3)' },
    signal:  'var(--accent)',
    rule:    { hair:'var(--rule-hair)', mid:'var(--rule-mid)', strong:'var(--rule-strong)',
               slab:'var(--rule-slab)', slab2:'var(--rule-slab-2)' },
    keyline: 'var(--keyline)',
    /* shadcn keys stay as-is — they resolve through the rebuilt HSL block in §1.9 */
  },
  fontFamily: {
    machine:['Archivo','Archivo Fallback','Helvetica','Arial','sans-serif'],
    voice:  ['Source Serif 4','Source Serif 4 Fallback','Georgia','serif'],
    facts:  ['IBM Plex Mono','ui-monospace','Courier New','monospace'],
  },
  fontSize: { /* d0 d1 d2 led d3 num lede body small micro nano — §2.4 clamps verbatim */ },
  spacing:  { 1:'4px', 2:'8px', 3:'12px', 4:'16px', 6:'24px', 8:'32px',
              12:'48px', 16:'64px', 24:'96px', 32:'128px', 44:'176px' },
  borderRadius: { none:'0', DEFAULT:'2px', sm:'2px', md:'2px', lg:'2px' }, // 2px is the ceiling
  boxShadow: { none:'none' },      // there is no other value
  gridTemplateColumns: { 12:'repeat(12, minmax(0,1fr))' },
  maxWidth: { page:'1440px' },
  transitionTimingFunction: { out:'cubic-bezier(0.2,0,0,1)', snap:'cubic-bezier(0.16,1,0.3,1)' },
};
plugins: [require('tailwindcss-animate')]   // keep — Radix primitives depend on it
```

### 9.4 Shared primitives — signatures

```
<Page>                                     #page wrapper + <Spine/>
<Section index ground split>               interrupted rule + index + padding
<Plate shot ground caption />              8px mat, 1px keyline, 6px registration bar
<PlateNotSupplied project ground />        the honest absence
<ContactSheet shots />                     scroll-snap band, ink ground
<LedgerRow project index variant />        'home' | 'systems'
<Ledger rows plate />                      the signature interaction
<CapabilityBar slug />                     7 squares + n/7, aria-hidden bar
<StatusMark state />                       glyph + micro label, roadmap/forms only
<StatCell label value />                   divided cell, no card
<RuledTable caption head rows foot />
<DottedList items />                       dotted-leader <dl>
<Key variant>                              primary button (machine type, accent flood)
<TextLink to arrow>                        secondary CTA
<RuledField label help error>              underline field
<SwitchBank name options value onChange>   replaces every <select>
<BriefForm />
```

### 9.5 Copy law, restated for reviewers

Every headline and every method head must contain **a number, a proper noun, or a named failure.** The following shapes are rejected on sight:

- Triple fragments with a negation kicker — *"One person. Seven systems. No agency in between."*
- Period-punctuated noun stacks — *"TICKETING. EVENT OPS. AUTOMATION."*
- Engineering aphorisms — *"Ship the boring parts first."* · *"Offline is a requirement, not a feature."*
- Renamed capability grids — a six-item list of capitalised noun phrases is a services grid whether it is called a ledger or not.

The marginalia in home §4 are already at the correct standard. Bring the headings **up** to the marginalia, never the reverse.

### 9.6 CI gates — machinery, not a checklist

Every item below is a mechanically checkable build blocker.

**Grep gates (fail on non-zero match):**

| Pattern | Scope |
|---|---|
| `backdrop-filter` | `src/` |
| `box-shadow` | compiled CSS — **count must be 0** |
| `background-clip:\s*text` \| `-webkit-text-fill-color` | `src/` |
| `linear-gradient` \| `radial-gradient` \| `conic-gradient` | `src/` |
| `rounded-(md\|lg\|xl\|2xl\|3xl\|full)` | `src/` |
| `text-center` | `src/pages/`, `src/components/` (allowlist: 404, `PlateNotSupplied`) |
| `050A14\|070B18\|0D1526\|00D4FF\|3B82F6\|60A5FA\|0EA5E9` | whole repo |
| `\.color\b` on a project object | `src/components/` |
| `\.status\b` on a project object | `src/components/` (allowlist: roadmap renderers) |
| hex literals outside the token list | `src/components/` |
| `lucide-react` imports outside `{ArrowUpRight, Check, Minus, Search, X}` | `src/` |
| `<select` | `src/pages/`, `src/components/kit/` |
| `scroll-behavior:\s*smooth` | `src/` |

**Assertion gates:**

- `document.body.scrollHeight <= 5200` at 1440 × 900 on `/`.
- Distinct chromatic hues in the compiled CSS = **1** (≈15°). Every other colour is neutral.
- `.d0` usages across the codebase = **1**.
- `d0.scrollWidth <= d0.clientWidth + 1` at 320 / 360 / 390 / 768 / 1024 / 1280 / 1440 / 1920.
- No horizontal document scroll at those same eight widths, on every route, with a ledger row active.
- Exactly one `[data-active="true"]` node in the ledger at all times; `active === 0` on mount.
- Measured **CLS < 0.02** cold-cached at 1440 × 900 and 390 × 844.
- Axe: **0** contrast violations. Spot-verify `--ink-1` on `--paper-0` = 12.79 and `--slab-1` on `--ink-slab` = 8.67.
- Every `derive.js` fixture in §9.2 passes, **including** the rendered-string equality tests.
- With `prefers-reduced-motion: reduce` forced: nothing on any route translates, scales or clips; the ledger still works end to end; every final state matches the animated version.
- Keyboard-only pass on `/`: both nameplate CTAs, the ledger (arrows traverse all seven, the plate updates), the contact sheet (arrows scroll it), the slab CTA and every footer link are reachable, each with a visible ring.

### 9.7 The contrast register — the pairs that ship

| Pair | Ratio | Verdict |
|---|---|---|
| `--ink-1` #2B2822 on `--paper-0` #F2EFE7 — **body copy** | **12.79** | ✅ AA + AAA |
| `--ink-1` on `--paper-1` #E9E5DA — body on alternate ground | **11.67** | ✅ |
| `--ink-0` #12100C on `--paper-0` — nameplate, headlines | **16.54** | ✅ |
| `--ink-2` #5A5449 on `--paper-0` — meta, mono labels | **6.53** | ✅ |
| `--ink-2` on `--paper-2` #DED9CA — **the lowest text pair on the site** | **5.32** | ✅ |
| `--slab-0` #F2EFE7 on `--ink-slab` #14120E — slab headlines | **16.28** | ✅ |
| `--slab-1` #B7B0A0 on `--ink-slab` — **slab body copy** | **8.67** | ✅ |
| `--ink-3` #8B8474 on `--ink-slab` — slab mono labels | **5.03** | ✅ |
| `--paper-0` on `--accent` #C43503 — primary button label | **4.74** | ✅ |
| `--accent` as a UI mark on `--paper-0` | 4.74 | ✅ ≥3:1 |
| `--accent` as a UI mark on `--ink-slab` — the inset focus ring | 3.44 | ✅ ≥3:1 |
| `--ink-3` as a non-text mark on `--paper-0` — hollow glyphs, empty segments | 3.23 | ✅ ≥3:1 |

**No text pair anywhere in the system is below 4.5:1. No display pair is below 3:1. The accent never sets text, so its 4.33 / 3.86 / 3.44 pairings can never be hit by a letterform.**
