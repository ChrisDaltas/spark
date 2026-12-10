# Graphon product design system ("Paper & Ink")

Source of truth for every screen in this project. Extracted from the live graphon.ai CSS on Dec 4, 2026
(`research/raw/assets/painted/painted.css` and the site bundle), then extended only where a product UI needs
something the marketing site never had to draw (meters, alerts, tables, semantic states). Extensions are marked **(derived)**.

Three places hold the same system and must stay in sync:

| Where | What |
|---|---|
| `src/app/globals.css` | Code tokens. shadcn/ui variables mapped to Graphon values. |
| Paper file "graphon spark" → page **Design System** | Design tokens + component reference. |
| `/design-system` routes | Living reference rendered from the real components, with its own navigation: Foundations (colors, typography, space and shape), Components by group with every state, Page templates for web and mobile, and the Paper surface at `/design-system/paper`. |
| `/brand` routes | Brand is its own section beside the design system (decided Dec 9, 2026): Story (`/brand`), Logo (`/brand/logo`) and Brand in use (`/brand/in-use`). Same shell and page kit as the reference, its own navigation (`brandNav` in `nav-data.ts`). The old `/design-system/brand` addresses redirect. |
| `/` and `/prd` | The cover page (the way in to the demo, the design system, the PRD and the films) and the full PRD, read from `README.md`. Parts in `src/components/cover/*`. |

**Rule: build from tokens and `src/components/ui/*` only.** No raw hex, no arbitrary radii, no new fonts in feature code. Colors are named ramp steps (section 2), and `npm run lint` fails on anything else.
If a screen needs something missing, add it to the system first (here, in `globals.css`, in Paper), then use it.

## 0. Two surfaces: Paper and Tool (decided Dec 8, 2026)

The same palette and the same type family, worn two ways.

| | **Paper** (default) | **Tool** (`data-surface="tool"` on `<html>`) |
|---|---|---|
| Where | Marketing pages, pricing, emails, `/notes` | Spark, the product (`/spark/*`) |
| Corners | Square (`--radius: 0`) | 6px (`--radius: .375rem`); steps scale from it: xs 3, sm 4.5, md 6, lg 9, xl 12 |
| Edges (`--edge`) | Ink | A firm gray (sand-400; sand-700 in dark): outlines on controls, cards, menus (see Contrast) |
| Structure | 1px ink rules | 1px `--border` hairlines (nav, top bar, panes, sections) |
| Featured / focus shadow | Hard ink offset `6px 6px 0` | A soft 3px ring at 10% ink |
| Floating shadow | `0 18px 40px` at 10% | `0 8px 24px` at 8% + a 1px contact shadow |
| Menus, sheets | 6px cyan paint stripe on top | No stripe |
| Keys (`type-key`) | Caps, 0.06em tracking | Sentence case, no tracking (no all-caps in the product) |
| Buttons | Flat: square, 1px ink, no shadow (as graphon.ai) | Raised so they read as buttons: `outline` on a `--control` fill (sand-50; sand-900 in dark) with `--control-shadow`; the ink button gets a top sheen (`--control-sheen`) and `--control-primary-shadow`; 1px press (`--control-press`). Hover on both: `default` takes `--primary-hover`, `outline` takes the `--accent` fill |
| Sidebar ground | Paper | `--card` |
| Contrast | Hairlines: `--border` 1.24:1, hover fill 1.13:1, `--input` 1.7:1 (fine on an editorial page) | Firmer, for dense software (decided Dec 8, 2026; steps set Dec 10): `--border` sand-250, 1.5:1 (dividers, card edges) · `--edge` sand-400, 2.3:1 (buttons, menus, framed things) · `--input` sand-500, 3.0:1 (form fields, check boxes, radios; WCAG 1.4.11) · `--accent` sand-200 (hover, selected rows) · muted text sand-700, 8:1 · placeholder sand-600, 4.9:1. Dark keeps the same jobs on the same ramp (section 2) |
| Light / dark | Light only | The person's setting: Light, Dark or Match system |
| Glow (`--glow`, `.glow`) | None | Full-screen onboarding only (sign-up): a soft cyan radial rising from the bottom edge, 16% in light, 20% in dark. Never behind product screens |

Why: Spark is software people work in for hours, not a page they read once. The paper look (square ink boxes,
cyan hovers, a serif mood) made it feel like a brochure. Cyan stays for what Graphon remembers (the Spark mark,
credit just added), never behind text. Feature code doesn't change between surfaces: components read `--radius`,
`--edge` and the shadow variables, and the tool surface resets them.

## 1. Principles (what makes it look like Graphon)

1. **Paper and ink.** Warm off-white ground (sand-100), near-black ink (sand-950). No pure white pages, no cool gray UI chrome. Every color is a named step on a ramp (section 2).
2. **Square on paper.** On the paper surface radius is 0 everywhere: buttons, inputs, cards, menus, tags, meters, switches, checkboxes. Only avatars, status dots and radio buttons are round (a square radio reads as a checkbox). The tool surface (Spark) rounds the same parts to 6px (section 0).
3. **One brand color, plus functional status.** Cyan means "remembered": the Spark mark, credit just added, a thin edge on a recommendation. It is never a button fill and never behind text (the paint gradient was hard to read). Status is plain traffic light: green go, yellow slow down, red stop, blue info (section 2, Status).
4. **Rules, not shadows.** Structure comes from 1px hairlines. The only shadows are the hard offset on a featured card (`6px 6px 0 ink`) and a soft drop on floating menus.
5. **Two voices, two scales.** Fraunces headlines marketing pages and nothing else. Instrument Sans is the system font: it runs the whole product, headings, numbers and labels included. No monospace font anywhere.
6. **Solid buttons.** Ink buttons take `--primary-hover` on hover, outline buttons take the `--accent` fill; text links underline with a 3px offset. No cyan paint on any button, tag or note.
7. **Plain, confident copy.** Short sentences, concrete numbers, a little dry wit in empty moments ("Curiosity, uncapped").

**In Spark these read as six** (the list on `/design-system`): paper and ink; one brand color; text stays ink; hairlines, not shadows; one type family (Instrument Sans, no serif in the tool); say what happens. Square corners and the Fraunces voice belong to the paper surface only.

## 2. Color

**Every color is a named step on a ramp (decided Dec 10, 2026).** Three layers, and each one only talks to the next:

| Layer | Example | Where it is written |
|---|---|---|
| **Ramp step**: the value | `--sand-150: #E6E3DC` | Once, in the first color block of `globals.css` (mirrored in `src/lib/ramps.ts` for emails) |
| **Token**: the job | `--muted: var(--sand-150)` | `globals.css`, per theme and surface |
| **Class**: what code writes | `bg-muted` | Components and screens |

Rules, checked by `npm run lint` (`scripts/check-tokens.mjs`):
- No hex, `rgb()`, `oklch()`, `color-mix()` or color keyword (`red`, `black`) outside the ramp block. A token is `var(--step)`, or `color-mix(in srgb, var(--step) N%, transparent)` when it needs to be see-through.
- See-through colors come in nine strengths: 5, 10, 15, 20, 30, 40, 50, 60, 90%. (The paint texture keeps graphon.ai's own 13% and 7% stripes.)
- Feature code never names a step (`var(--sand-200)`, `bg-(--sand-200)`); it uses token classes. Only the color reference, the emails and the print spec on `/brand/in-use` read steps (`src/lib/ramps.ts`); the check holds an allow-list.
- No shade made on the spot: no opacity modifier on a color class (`bg-accent/60`, `bg-(--accent)/50`), no filter class (`brightness-90`, `invert`), no Tailwind palette class (`bg-red-500`, `text-white`) and no Tailwind default shadow (`shadow-lg`, `drop-shadow-md`). The default palette and shadows are switched off; the shadows that exist are `featured`, `float`, `control`, `control-primary` and the three stage ones.
- A new color is a new step first (here, `globals.css`, `ramps.ts`), then a token. If two steps would be closer than the next pair on the ramp, use the existing one.
- Light and dark declare the same token names; so do tool and tool-dark.

Why: before this the stylesheet held 116 opaque colors and 25 see-through ones, 19 pairs of neutrals a person could not tell apart, and components kept minting more with hex and `color-mix`. Naming the steps is what stops that (audit and reviews on `/notes`).

### The ramps

**sand** · the warm neutral, one ramp for both themes. Paper is sand-100, ink is sand-950, and dark mode swaps them.

| Step | Value | Light | Dark |
|---|---|---|---|
| `sand-50` | `#FDFCFA` | card, control (tool) | |
| `sand-100` | `#F2F0EB` | background | foreground |
| `sand-150` | `#E6E3DC` | muted · accent (paper) | |
| `sand-200` | `#DCD9D2` | border (paper) · accent (tool) | |
| `sand-250` | `#CCC8BF` | border (tool) | primary-hover |
| `sand-300` | `#BDB9B0` | input (paper) | muted text (tool) |
| `sand-400` | `#A29E95` | edge (tool) | subtle text (tool) |
| `sand-500` | `#8D8A83` | subtle text (paper) · input (tool) | muted text (paper) |
| `sand-600` | `#6B6862` | muted text (paper) · subtle text (tool) | input (tool) · subtle text (paper) |
| `sand-700` | `#4A4843` | muted text (tool) | edge (tool) · input (paper) |
| `sand-800` | `#33322F` | primary-hover | border, accent (tool) |
| `sand-850` | `#262624` | | muted · border, accent (paper) |
| `sand-900` | `#1A1917` | | card · control (tool) |
| `sand-950` | `#111111` | foreground | background |

`black` `#000000` is the one extra value: scrims and shadows in dark mode, where ink would not show on ink. There is no white: sheens and the label on a delete button are sand-50.

**Hues** · eight ramps with the same five steps, each step with one job.

| Ramp | 50 · soft ground, light | 300 · icon, dark | 500 · solid, both themes | 700 · icon, light | 950 · soft ground, dark |
|---|---|---|---|---|---|
| `red` | `#F2D5CF` | `#FF9A93` | `#F0473C` | `#B3261E` | `#421D1A` |
| `orange` | `#F4DDCA` | `#FFB27A` | `#FF7A1A` | `#A84A08` | `#452813` |
| `yellow` | `#F4E7C5` | `#FFD970` | `#FFB800` | `#7A5800` | `#45360D` |
| `green` | `#D0E6D5` | `#74E0A3` | `#1FB25F` | `#13733D` | `#143422` |
| `cyan` | `#CDE9E6` | `#6FE6E8` | `#08C6CA` | `#06777A` | `#0F393A` |
| `blue` | `#D3DBEE` | `#9AAEFF` | `#2F6BFF` | `#2A3FB8` | `#182545` |
| `violet` | `#E1D8ED` | `#BEA6FF` | `#8757F5` | `#5A34BA` | `#2B2043` |
| `pink` | `#F2D5DE` | `#FF9CCB` | `#F0489B` | `#AD226C` | `#421D2F` |

Plus `red-600` `#DC2626`: "stop" (`--destructive`) in light only, a step deeper than the hue so a light label reads on it (sand-50 on red-600 is 4.7:1). `blue-700` is graphon.ai's pen blue and `cyan-500` is the brand cyan: they are steps on these ramps, not separate colors.

**Fenced sets** · named and closed. Not ramps, not Spark's palette, and nothing may be added to them.

| Set | Steps | For |
|---|---|---|
| `chalk` | `chalk-red` `#D98C78` · `chalk-yellow` `#D4B160` · `chalk-blue` `#9DB8C9` · `chalk-green` `#9FB096` · `chalk-violet` `#B3A5C4` · `chalk-pink` `#CFA0AC` | graphon.ai's illustration pastels: file types on marketing pages and in emails |
| `paint` | `paint-1` `#00ECF0` · `paint-2` `#0BD3D8` · `paint-3` `#10B4BB` · `paint-4` `#16A0A8` · `paint-shade` `#003C42` | The stops of graphon.ai's cyan paint texture (`--brand-paint`, `.bg-paint`). Only the 6px stripe on paper-surface menus and sheets |
| `mail` | `mail-chrome` `#DEE1E6` · `mail-field` `#EEF1F5` · `mail-canvas` `#F6F8FC` · `mail-surface` `#FFFFFF` · `mail-text` `#1F1F1F` · `mail-muted` `#5F6368` · `mail-shadow` `#3C4043` · `mail-close` `#FF5F57` · `mail-zoom` `#28C840` | Someone else's software: the inbox preview around an email (the `--stage-*` tokens) |

### Tokens: which step does which job

| Token | Paper (light) | Tool light | Tool dark | Use |
|---|---|---|---|---|
| `--background` | sand-100 | sand-100 | sand-950 | Page ground |
| `--foreground` | sand-950 | sand-950 | sand-100 | Text, icons |
| `--card` | sand-50 | sand-50 | sand-900 | Cards, side nav, panels |
| `--control` | none | sand-50 | sand-900 | Outline buttons, option chips, the composer. The same step as `--card` in both themes: the edge and shadow do the lifting |
| `--muted` (= `--secondary`) | sand-150 | sand-150 | sand-850 | Meter tracks, skeletons, quiet tags, a quiet row state |
| `--accent` | sand-150 | sand-200 | sand-800 | Hover and selected rows |
| `--border` | sand-200 | sand-250 | sand-800 | Dividers, card edges |
| `--edge` | ink | sand-400 | sand-700 | Outline of buttons, menus, framed things |
| `--input` | sand-300 | sand-500 | sand-600 | Form fields, check boxes, radios (3:1 in the tool) |
| `--muted-foreground` | sand-600 | sand-700 | sand-300 | Secondary text, labels |
| `--subtle-foreground` | sand-500 | sand-600 | sand-400 | Placeholders only |
| `--primary-hover` | sand-800 | sand-800 | sand-250 | The ink button, hovered (`hover:bg-primary-hover`) |
| `--brand` | cyan-500 | cyan-500 | cyan-500 | Cyan, flat. `--brand-foreground` is sand-950 |
| `--success` / `--warning` | green-500 / yellow-500 | same | same | Status fills |
| `--destructive` | red-600 | red-600 | red-500 | Stop. Light: label sand-50 (4.7:1), hover red-700. Dark: the hue's own solid, which reads on ink (5.1:1), with an ink label (5.1:1) and hover red-300 |
| `--info` | blue-700 (pen) | blue-500 | blue-500 | Neutral notes |
| `--scrim` | sand-950 at 40% | same | black at 60% | Behind a dialog or sheet. Always dark |
| `--veil` | sand-100 at 90% | same | sand-950 at 90% | A sticky bar the page shows through (`bg-veil`) |

Names for the same thing, so they never drift: `--popover` and `--primary-foreground` are `--background`; `--primary`, `--ring` and every `*-foreground` are `--foreground`; `--sidebar` is `--background` on paper and `--card` in the tool. The paper surface has a dark set too (background sand-950, card sand-900, border sand-850) but no page renders it: marketing pages and emails are always light.

Removed on Dec 10, 2026, with what replaced them: `--brand-strong` (links stay ink and thicken their underline; the plan check is `text-hue-cyan-strong`), `--pen` (`blue-700`, through `--info`), `--dark` (`sand-900`), `--brand-edge` (`--edge`), `--brand-paint-pressed`, the seven unused `--sidebar-*`, the dark chalk tones, and the lighter dark-theme hue solids (a hue's solid is now one step in both themes).

Contrast, measured on `/design-system/color`: tool light · text 16.6:1, muted text 8.0, placeholder 4.9 (5.4 in the composer), border 1.5, edge 2.3, field outline 3.0. Tool dark · text 16.6, muted text 9.6, placeholder 7.1 (6.6 in the composer), border 1.5, edge 2.1, field outline 3.4, hover on a control 1.37. Paper · muted text 4.9, border 1.24, field outline 1.7 (fine on an editorial page). This reverses one Dec 8 number: placeholder text in light was 5.9:1 and is now 4.9:1. It is used for placeholders only, and it bought one fewer gray.

### Accent hues (Spark, decided Dec 9, 2026)
Eight hues that say **what kind of thing this is**: a source, a file type, a category, a series in a chart. Why: with only cyan and four chalky tones, every connected source, file and chart series looked the same. The pattern comes from shipped products (Dovetail, Jasper, Canva, hilos, Plane; references on `/notes`): chrome stays neutral, and color arrives with content.

Each hue has three jobs, each a step on its ramp. **Solid** (`--hue-blue`, step 500) is a fill or a mark: a chart bar, a file chip's square, a sticker. **Soft** (`--hue-blue-soft`, step 50 in light and 950 in dark) is a tinted ground. **Strong** (`--hue-blue-strong`, step 700 in light and 300 in dark) is an icon on the soft ground.

| Hue | Means |
|---|---|
| `red` | video, health |
| `orange` | rides and runs, series 2 |
| `yellow` | audio, warning |
| `green` | text, sheets, success |
| `cyan` | Spark itself (the brand cyan) |
| `blue` | pdf, watch, info |
| `violet` | data, mail |
| `pink` | photos |

Classes: `bg-hue-blue`, `bg-hue-blue-soft`, `text-hue-blue-strong` (and the literal maps `hueSolid`, `hueSoft`, `hueText` in `ui/icon-tile.tsx`). Checked: strong on soft is at least 4.1:1 in light (cyan is the lowest) and 7:1 in dark; ink on soft is at least 10:1.

Rules:
- **A hue belongs to a thing, not to a screen.** Photos are pink in the nav, on the home panel, on the source's own page and in a chart.
- **Hue goes on icons, tiles, squares, bars and edges. Never on words**, never on a button, never as a page or card ground.
- **Destructive is not a hue.** Red as a hue means video or health; "stop" stays `--destructive`.
- Sources: photos pink, health red, watch blue, rides orange, mail violet, sheets green (`sourceHues` in `spark/connect-sources.tsx`).

### File types and charts
`--tone-video`, `-audio`, `-pdf`, `-text`, `-data`, `-photo`. On the paper surface and in emails they are the chalk set (red, yellow, blue, green, violet, pink). **In Spark they point at the hues** (decided Dec 9, 2026): video red, audio yellow, pdf blue, text green, data violet, photo pink. Never for status.

Charts: `--chart-1` … `--chart-8` are the hues in this order on every surface: blue, orange, green, pink, violet, yellow, cyan, red. Neighbors never share a hue family.

### Status: the functional palette (decided Dec 8, 2026)
Plain traffic-light meanings, the same everywhere (app, pricing, emails). **One color per meaning**: bars, dots, edges, icons, alert and banner edges. There are no "strong" shades: they existed for colored text, and text is never colored.

**Don't color text (decided Dec 8, 2026).** Text is ink or muted, always: counts, percentages, tag labels, alert titles, menu items, form errors, link hovers. Status shows in the fill next to it (the bar, the tag's dot, the banner's edge, a small icon).

| Meaning | Token | Step | Use |
|---|---|---|---|
| **Go** (green) | `--success` | green-500 | Plenty left, paid, topped up, connected |
| **Slow down** (yellow) | `--warning` | yellow-500 | 80% used, getting close, needs attention soon |
| **Stop** (red) | `--destructive` | red-600 in light, red-500 in dark | Out of credits, failed payment, errors, can't |
| **Info** (blue) | `--info` | blue-700 on paper, blue-500 in Spark | Neutral notes, tips |

Green, yellow and info are the hue ramps' own steps, so a status color and its hue are the same value on every surface and in emails.

Usage meter and credit bar: green below 80%, yellow 80–99%, red at 100%; the percentage and counts stay ink. Credit just added (a top-up) is a flat `--brand` cyan segment. Emails read the same steps by name (`src/lib/email-tokens.ts`).

### Disabled and dimmed
Two element opacities, and no others: **45%** for anything disabled (`opacity-45`), **60%** for something deliberately quiet (a count inside a chip, a step not yet reached). Never an opacity to make a new color.

### Stage **(derived)**
Neutral software around Graphon: browser chrome and a Gmail-style mail client, used only to show Graphon's emails or app inside someone else's product (the inbox preview). Never for Graphon's own UI. Always light. Values are the `mail` set above.

| Token | Step | Use |
|---|---|---|
| `--stage-chrome` · `--stage-rule` | mail-chrome | Tab strip, selected folder, compose button, row rules |
| `--stage-field` | mail-field | Search, address bar, icon-button hover, label chip |
| `--stage-canvas` | mail-canvas | Mail app background, read rows |
| `--stage-surface` | mail-surface | Message list and message panel, unread rows |
| `--stage-text` / `--stage-muted` | mail-text / mail-muted | Text and the active tab, secondary text |
| `--stage-close` / `-minimize` / `-zoom` | mail-close / yellow-500 / mail-zoom | Window buttons |

One gray per job (decided Dec 8, 2026): selected and compose share chrome, hover shares field, the active tab is text. Plus `font-stage` (the system UI stack, nothing loaded), `rounded-stage` 8px, `rounded-stage-window` 12px, `rounded-stage-pill`, and three shadows built from mail-shadow: `shadow-stage` (the window), `shadow-stage-row` (a hovered row), `shadow-stage-raised` (compose). Letter avatars reuse the file-type tones; the Spark sender's avatar is ink.

## 3. Typography

**Two scales that never mix.** Each scale is bound to one font. In code they are composite utilities (`type-*`) that set font, size, line height, weight and tracking together, so a size cannot be paired with the wrong font. In Paper the size tokens carry the scale in their name (`--text-display-*` vs `--text-heading-*`, `--text-body-*`, `--text-ui`, `--text-caption`, `--text-stat`).

### Scale 1 · Display · Fraunces
**Marketing page headlines only**: landing, pricing page, email hero, footer closer. Never in product UI (dashboards, settings, dialogs, tables, banners). Always weight 400 with `font-variation-settings: "SOFT" 100, "WONK" 1, "opsz" 144`. Never bold; contrast comes from size.

| Utility | Paper token | Size / line | Tracking | Use |
|---|---|---|---|---|
| `type-display-2xl` | `--text-display-2xl` | 104 / 0.92 (fluid: 6.4vw, so 92 on a 1440 page, 104 from 1625 up, never under 52) | -0.0175em | Page title, ends with a period ("Pricing.") |
| `type-display-xl` | `--text-display-xl` | 64 / 0.96 (clamps to 40) | -0.0175em | Long page titles, small-screen hero |
| `type-display-lg` | `--text-display-lg` | 56 / 1.0 (clamps to 36) | -0.012em | Section headline |
| `type-display-md` | `--text-display-md` | 44 / 1.0 | -0.0105em | Prices on the pricing page |
| `type-display-sm` | `--text-display-sm` | 34 / 1.05 | -0.0105em | Sub-headline, step title |
| `type-display-xs` | `--text-display-xs` | 26 / 1.15 | -0.01em | Plan names, marketing card titles |
| `type-display-2xs` | `--text-display-2xs` | 20 / 1.15 | -0.005em | Nav menu titles |

One exception to "headlines": the `display` button size (Fraunces 17) for hero and footer CTAs on marketing pages.

### Scale 2 · Sans · Instrument Sans (the system font)
**All product UI**: every heading, number, control and sentence in the app. Also body copy on marketing pages. Headings are 600; body is 400; controls are 500. **(Heading and stat steps are derived: the marketing site never needed sans headings.)**

| Utility | Paper token | Size / line | Weight | Tracking | Use |
|---|---|---|---|---|---|
| `type-stat` | `--text-stat` | 40 / 1.0 | 600 | -0.025em, tabular | The big number in product ("480") |
| `type-heading-xl` | `--text-heading-xl` | 32 / 1.15 | 600 | -0.02em | App page title |
| `type-heading-lg` | `--text-heading-lg` | 24 / 1.2 | 600 | -0.015em | Section title, dialog title |
| `type-heading-md` | `--text-heading-md` | 19 / 1.3 | 600 | -0.01em | Card title |
| `type-heading-sm` | `--text-heading-sm` | 15 / 1.4 | 600 | -0.005em | Banner title, list group title |
| `type-body-lg` | `--text-body-lg` | 19 / 1.5 | 400 | 0 | Lede |
| `type-body` | `--text-body` | 16 / 1.55 | 400 | 0 | Body |
| `type-body-sm` | `--text-body-sm` | 14 / 1.5 | 400 | 0 | Secondary body, table cells, descriptions |
| `type-ui` | `--text-ui` | 14 / 1.0 | 500 | 0 | Buttons, nav, tabs, controls |
| `type-caption` | `--text-caption` | 13 / 1.45 | 400 | 0 | Help text, errors, fine print |

List items inside plan cards are 15 / 1.45 (limits 500, features 400): a component-internal size.

### Labels · Instrument Sans (not a scale)
| Utility | Paper token | Spec | Use |
|---|---|---|---|
| `type-label` | `--text-label` | Instrument Sans 12 / 1.5, 400, `--muted-foreground`, sentence case | Captions, units, metadata, field labels |
| `type-key` | `--text-label` | Instrument Sans 12 / 1.5, 500, 0.06em, UPPERCASE | Column heads, meter keys, footer keys |

### Small sizes a control may set on its own
Below a heading, a size is always one of these, by name. No pixel value is typed in a class (`text-[13px]` fails lint), and Tailwind's larger sizes (`text-lg` and up) are not used: headings go through the `type-*` utilities.

| Size | How it is written | Use |
|---|---|---|
| 10 | `text-[length:var(--text-micro)]` | Initials in a small avatar, diagram labels |
| 12 | `text-xs` or `text-[length:var(--text-label)]` | Tags, counts, timecodes |
| 13 | `text-[length:var(--text-caption)]` | Numbers in tables, small buttons, the compact nav |
| 14 | `text-sm` | Controls, menus, table text |
| 15 | `text-[length:var(--text-field)]` | What people type: inputs, selects, large buttons |
| 16 | `text-base` | Body |
| 17 | `text-[length:var(--text-cta)]` | The display button on marketing pages; the Spark lockup in a top bar |

The long form is on purpose: the class merger reads `text-[length:…]` as a size, where a short `text-caption` would be taken for a color and dropped. Logo and type specimens (brand pages, the typography page) and the mail-client stage are the only places that set other sizes.

### Which scale where
| Surface | Headlines | Everything else |
|---|---|---|
| Marketing pages (landing, pricing, emails) | Display | Sans + labels |
| Product UI (app, dialogs, banners, settings) | Sans headings | Sans + labels |

The plan card is a marketing component (it mirrors graphon.ai/pricing), so its plan name and price use the display scale. In-product plan pickers use sans headings.

## 4. Space, layout, shape
- Spacing: every length is a step of the 4px scale, written as the step (`w-80` is 320, `size-4.5` is 18, `mt-0.75` is 3). No pixel value is typed in a class (`max-w-[640px]` fails lint). The one exception is a grid's track list (`grid-cols-[148px_minmax(0,1fr)]`), where the template is the layout. Rhythm between blocks stays on 4, 8, 12, 16, 24, 32, 56, 96. Gutter 32 (20 under 600px).
- Widths with a name: `max-w-measure` 640 (a column of reading text) · `max-w-chat` 720 (the conversation and its composer) · `max-w-doc` 760 (a settings page or long document) · `wrap` 1280 (the page).
- Underlines sit 3px below their text, set once on `<html>`; there are no `underline-offset` classes. A text link's hover thickens the underline (`hover:decoration-2`); it does not change color.
- Breakpoints: 640, 900, 1100.
- Radius: `--radius` (0 on paper, 6px in the tool); components use `rounded-xs` … `rounded-xl`, which scale from it. Borders: 1px `--border` default, 1px `--edge` for emphasis and control outlines, 1.5px `--edge` for featured (`--border-featured`), 1px dashed `--muted-foreground` for "lesser / optional" (the Free plan row).
- Shadows: `shadow-featured` reads `--featured-shadow` (paper `6px 6px 0` ink; tool a 3px ring); `shadow-float` reads `--float-shadow` (paper `0 18px 40px` at 10%; tool `0 8px 24px` at 8% plus a contact shadow; darker in dark mode). `shadow-control` / `shadow-control-primary` read the button shadows (none on paper).
- Section rhythm: a 1px ink rule on top, a 240px label column + content column on wide screens.
- App shell widths (from 1100 up; 640–1099 is always the 56px rail): side nav 240 open or a 56px rail collapsed (no dragging, as in Perplexity); the conversation never narrower than `--chat-min` (480); right panes 320 up to whatever leaves the conversation 480. Widths are kept between visits.

## 5. Components

| Component | Spec |
|---|---|
| **Button** | h40, px16, 14/500 sans, 1px `--edge`, corners from `--radius`. `default` ink fill / paper text; hover is `--primary-hover`. `outline` `--control` fill (transparent on paper, raised near-white in the tool) / ink text, `--control-shadow`; hover `--accent` fill. `brand` = the one recommended action in a view; it looks like `default` (solid ink), so it reads at a glance. In the tool the ink button also carries `--control-sheen` and `--control-primary-shadow`, and every filled button presses 1px. `secondary` muted fill. `ghost` no border, accent fill on hover: only for icon buttons and tertiary moves ("Back"), never for an action people need to find. `link` underlined text. `destructive` `--destructive` fill. Sizes: `sm` h32 px12 13px, `lg` h44 px20 15px, `display` h44 px20 Fraunces 17 (hero and footer CTAs). Disabled: 45% opacity. No cyan paint. |
| **Segmented toggle** | Inline-flex, 1px ink border, items h38 px18 14/500. Selected: ink fill, paper text. Optional small note ("2 months free"): a green tint behind text in the segment's own color. |
| **Tag / badge** | 12/500 sans, px10 py4, square. `brand`: ink fill, paper text ("Most popular", "Recommended"). `default`: ink fill. `secondary`: muted fill. `outline`: 1px `--border`, label 12 muted. `success` / `warning` / `destructive`: 1px status border, ink text. `tone`: no border, tone color at 32% on paper, label 12 ink, 6px tone square. |
| **Input / select / textarea** | h40, px12, 15px sans, paper bg, 1px `--input`, square. Focus: border ink, no glow. Error: border `--destructive` + `type-caption` message in `--destructive`. Field label above: `type-label`. Inline option labels (beside a switch, checkbox or radio) are sans `type-body-sm` in ink, not a label. |
| **Card** | `--card` bg, 1px `--border`, padding 24–28. Title `type-heading-md` (sans). `featured`: 1.5px ink + hard shadow. `dashed`: transparent bg, 1px dashed muted. |
| **Plan card** | Marketing component. Card + name (icon 20 + `type-display-xs`) + one-line blurb (`type-body-sm` muted) + price (`type-display-md` + period 14 muted + a `type-label` note) + full-width button + limits list (15/500, 16px line icons) + features list (15/400, check in `--brand-strong`). Lists separated by 1px `--border` with 20px padding. Monthly: "$25 per month", note "or $250 per year · save $50". Yearly: the amount charged, "$250 per year", note "$20.83 / mo · save $50". Free: note "No card needed". The button links to sign-up with the plan and interval in the URL. On the pricing page the four self-serve plans are cards in one row (Free first) and Enterprise is a full-width strip below. |
| **Credit pack card** | Marketing component. Card + credits (`type-display-md` + "credits" 14 muted) + 1px `--border` rule + price (`type-heading-lg`) with the per-credit rate right-aligned in `type-label`. Optional ink tag on the top edge ("Best rate"). No button on the pricing page: packs are bought in the app. |
| **Meter** **(derived)** | Track h8 `--muted`, fill square. Label row above: `type-key` left, "480 / 500" tabular right, in ink. Ticks at 50 / 80 optional. |
| **Alert / banner** **(derived)** | Boxed: paper bg, 1px ink border, 4px left bar in the status color (info blue, success green, warning yellow, destructive red; flat cyan for a recommendation). Title `type-heading-sm`, body `type-body-sm` muted, one primary action + optional text link. Used inside a panel or a conversation (the credit panel, the out-of-credits message in the chat). For page-wide usage warnings use the page banner. |
| **Page banner** **(derived)** | Full-width strip at the top of the main column (beside the side nav, under the top bar). From 1100 up it stays put and the page scrolls beneath it; on phones it scrolls with the page. Paper bg, 1px ink bottom rule, the same 4px status bar on the left. One sentence in `type-body-sm`: a short ink title ("Running low on credits.") then what happens next in muted; it never repeats the percentage, which the credit bar already shows. One action on the right (wraps under the text on phones); an optional close button (32px, muted X). **Usage levels** (signed-in only, and only when there is something to do): no banner below 80% (the credit bar carries it); 80% `warning`, stays, brand button; 100% `destructive`, stays, ink button (the out-of-credits message in the chat carries the brand one, so a view never has two). The button is whatever the top-up-or-upgrade advice recommends ("Top up" or "Upgrade to Team") and opens Get more credits with it chosen. |
| **Table** | Header `type-key` (12 uppercase 0.06em), 1px ink bottom rule. Rows 1px `--border`, 12×14 padding, numbers tabular and right-aligned. |
| **Menu / popover / dialog** | Paper bg, 1px ink border, a 6px stripe on top (cyan paint between two 1px ink lines, as on the site's nav menus), `--shadow-float`. Item hover: `--accent` fill. Dialog: max-width 512 (600 for Get more credits), padding 28, header always left-aligned: optional `type-label` line, `type-heading-lg` title, `type-body-sm` muted description. Scrolls inside when taller than the window. |
| **Accordion** | 1px ink rule on top of the list, 1px `--border` under each item. Trigger: `type-heading-md`, 20px vertical padding, underline on hover, a 16px plus on the right that turns 45° into a cross when open. Content: `type-body` muted, max-width 640, 24px bottom padding. One item open at a time. |
| **Tabs** | Underline style: 14/500, 2px ink underline on the active tab, 1px `--border` baseline. |
| **Choice list** **(derived)** | Pick one of a few options that each need a sentence and a price (top up vs. plan, pack sizes). A radio group drawn as stacked rows, 8px apart. Row: 1px `--border`, ink on hover and when chosen, px16 py14. Columns: 16px round radio, then title (`type-heading-sm`, optional tag such as brand "Recommended") over a `type-body-sm` muted description, then the price right-aligned (`type-heading-sm` over a `type-label` note). The chosen row may open its own controls underneath, indented to the text column. |
| **Options** **(derived)** | "Choose all that apply" answers for onboarding questions (`src/components/ui/option.tsx`). Multi-select, built on Radix ToggleGroup (arrow keys move, Space toggles). **OptionChip**: pill, h40, px16, 14/500, `--control` fill + `--control-shadow`, 1px `--border`, `--edge` on hover; chosen = solid ink fill, paper text (like the tag chips). Optional 16px icon or a 24px two-letter tile (sources; no borrowed logos). Chips wrap. **OptionCard**: rounded-lg, px16 py14, a 16px check box beside `type-heading-sm` over one `type-body-sm` muted line; chosen = 2px ink edge and a filled check box. Two columns from 640. Chosen must be unmistakable in light and dark: never a tint alone. |
| **Switch / checkbox / radio** | Switch and checkbox are square; radio stays round. 1px ink border, checked = ink fill with paper mark. Switch track h20 w36, thumb 14 square. |
| **Side panel (sheet)** | Slides in from the right over a 20% ink scrim. Paper bg, 1px ink left border, the 6px cyan stripe across the top, `--shadow-float`. Width 420 (full width on phones). Header: `type-heading-lg` title + `type-body-sm` muted line, close button top right. Body scrolls. Footer is pinned: 1px ink rule on top, the panel's actions. |
| **Credit bar** **(derived)** | Lives in the top bar on every screen size. h36, 1px `--input` border (ink on hover), three parts: a key ("Credits", or "Free tries" for a visitor), a 96×6 meter, and the share used as a percentage in sans 13 tabular ("80%"); the exact count is one click away, in the credit panel. Fill and percentage follow the meter rule (ink, `--warning` from 80%, `--destructive` at 100%); unused top-up credits show as a cyan segment on the right (monthly credits are spent first, so the segment shrinks as they run out). Click opens the credit panel. On phones: no key, a 32px meter, 8px gaps, so the percentage still fits beside the menu, the logo and Pricing at 375px. |
| **Credit panel** **(derived)** | The side panel opened by the credit bar. Member: remaining credits in `type-stat`, in ink at every level (the meter beside it carries the status), the period meter with the projected run-out date, a warning or out-of-credits banner when it applies, "Where they went" (three rows with 6px bars), "Recent" (last five queries, −1 each), storage meter. Footer: "Top up" + "Upgrade plan", both opening Get more credits; from 80% the one the advice recommends is brand, the other outline (both outline before 80%). Then a small link "How credits work". The warning banner names the advice in one line. Visitor: free tries left, what a free account adds; footer "Sign up free" (ink, brand once none are left) and a small line "No card needed. See plans". |
| **Get more credits** **(derived)** | The one dialog for buying credits, opened from the credit panel, the usage banners and the out-of-credits gate (preselecting what was clicked). Three steps. **Choose:** `type-label` plan line, title, one sentence on usage so far and the projected run-out; a brand callout "Our suggestion: …" with the reason in numbers; a choice list of Top up (pack sizes as a full-width segmented control on phones, an auto top-up checkbox with its monthly cap), next plan monthly, next plan yearly, with "Recommended" on one; footer `type-label` "Top-up prices are placeholders" + ink "Continue · $15". **Review:** key/value rows (Order, Due today, After that, Credits) and a muted block that stands in for Stripe Checkout; ghost "Back" + brand "Continue to checkout (Stripe)". **Receipt:** green check + "Payment confirmed", title says what changed ("250 credits added", "You're on Team"), the period meter with the new total (top-up in cyan), receipt rows, ink "Back to work". Each step's footer is pinned under a 1px ink rule, so the main button stays on screen when the dialog scrolls (phones, short windows); on phones the button is full width. An upgrade starts the new plan's period at once: usage restarts and only unused top-up credits carry over. No card fields anywhere. |
| **Side nav** **(derived)** | For your work, as in ChatGPT and Claude: plan, pricing and credits live in the top bar. A column on the left from 1100 up, full height, sticky, `--sidebar` ground (`--card` in the tool), 1px `--border` right rule. Top: a 56px logo row (the Spark logo, and a collapse button on the right) whose bottom rule lines up with the top bar's; then, as in Claude, **"New Spark" is home** (`/spark`: where you start something new and where the sample data lives; there is no Home or Explore item). It is the first nav row, followed by **Sample data** (grid icon; the full gallery at `/spark/explore`): a 24px ink circle with a plus (`shadow-control-primary`, grows 5% on hover) + "New Spark" in 14/500 (a chat is a Spark). Like Claude's "New chat" it's an action, so it never wears the selected fill, only the hover one. Then **Your data** (decided Dec 9, 2026): one item per connected personal source, its kind's icon + its name ("Apple Photos", "Apple Health"), opening that source's page, where you prompt it; the rail shows the same icons. With nothing connected the group holds one muted line, "Connect your photos or health data and it shows up here." The nav holds no developer pages (decided Dec 9, 2026): Data sources, Connections and API are on the home panel's Developer tab and, for a member, under a "Developer" label in the account menu. Then **Projects** (folder icon), **Pinned** (pin icon, members only) and **Recent** (your recent Sparks, text only, truncated); for a visitor or a new account, Projects and Recent each show one muted line instead ("Projects keep related Sparks and files together.", "Your Sparks show up here as you ask."). There is no Workspace group any more (see above). Your chats come before settings-like places, as in Claude and ChatGPT. Each group title is a button with a 16px chevron, in the title's color at full strength (ink on hover), that folds the group away (kept on the device). Rows: 16px line icon + 13/500 sans, h32 px10, 6px corners in the tool, `leading-normal` so truncated labels keep their descenders; hover and current: `--accent` fill. Everything under New Spark scrolls as one. Foot, under a hairline: the account row for a member (its menu holds Appearance); for a visitor, one muted line and an outline "Sign up free". No concept line (removed Dec 9, 2026). **Collapse** to a 56px **rail**: the same destinations as 36px ink icon squares (`--accent` fill on hover and when current) with their names in tooltips (right), the New Spark square with an `--edge` outline, **Projects** (folder) and **Recent Sparks** (history) icons that open their lists to the right in a 280px menu (pinned first; the empty line when there are none), and the avatar at the foot. **Open and collapse, as in Perplexity** (decided Dec 8, 2026; replaces drag-to-resize): one click either way, animated 200ms. Open, the collapse button sits at the right of the logo row; collapsed, the Spark mark at the top of the rail turns into the open button on hover. The nav is a fixed 240 and always pushes the page; it never goes over it and can't be dragged. **From 640 to 1099** the nav is always the rail (no resize; there isn't room for the full nav), so it never disappears; the mark at its top opens the full nav in a 280px sheet from the left, over the page; in the sheet, Close (X) takes the collapse button's place in the logo row. **Phones (under 640)** have no rail: the same sheet opens from the top bar's menu button. |
| **Top bar** **(derived)** | Over the page column on every screen, h56, paper bg, 1px ink bottom rule. Plan and account things only: on the right, a ghost `sm` "Pricing" link, the credit bar, and for a visitor a ghost "Sign in" (from 900) and an ink `sm` "Sign up free" (from 640). Left is empty from 640 up, where the side nav or its rail is always there (pages keep their own headers below); on phones it holds the menu button and the logo. The ChatGPT / Claude pattern: "Get Plus" / "Free plan · Upgrade" up top, chats in the side nav. |
| **Resize handle** **(derived)** | A pane's resize edge. 8px hit area centred on the pane's 1px rule, `col-resize` cursor; on hover, focus or drag a 3px ink bar shows. A `separator` with its width as the value: arrow keys move it 16px (Shift 64), Home and End go to the limits; double-click resets. Used on each right pane's left edge (Sources in an example, Community on the home). |
| **Page shell** **(derived)** | The frame for the app's own pages (Billing, Data sources, Connections, API): max 1040, a `type-label` line (the workspace, or "Spark · no account yet"), a `type-heading-xl` title, an optional lede and actions on the right; then settings sections (1px ink rule, 240px label column). A visitor gets a "needs an account" section with Sign up free and "Show a signed-in account". |
| **Data sources page** **(derived)** | `/spark/data`. Actions: outline "Connect a source", ink "Upload files". **Storage:** the meter against the plan's storage. **Your sources:** a table of Source (name linking to its project, file-mix bar, "Updated"), Files (from 640), Size, From (from 900), Status (success "Indexed" or warning "Indexing · 64%", just the percentage on phones). **From Graphon:** curated public datasets (US case law), using none of your storage. |
| **Connections page** **(derived)** | `/spark/connections`. Tag chips: All, Connected (members), Files and storage, Apps, Public web. Each group is a section with a two-column grid of cards: a 40px ink-edged tile with two letters (no borrowed logos), the name, an outline **Concept** tag when Graphon's docs don't describe it, one line; under a rule, "Connected · feeds Turbine service" with a success check, or a note and an outline Connect. Files and storage (Amazon S3 with the CLI, upload, the S3-compatible API) are real; apps (Drive, Dropbox, OneDrive, Box, Zoom) and the web (a YouTube channel, a website) are concepts. |
| **API page** **(derived)** | `/spark/api`. Lede: every call spends the same credits as the app. **API keys:** a table (name, masked key "•••• 3f9a", role, created, last used), ink "Create key", and a note that workspace keys, roles and webhooks come with Team. **Connect an agent:** cards for the plugin, the MCP server and the CLI, each with a plan tag and, where there is one, a copy line (Instrument Sans in a 1px box with a copy button; no mono). **Endpoints:** the base URL as a copy line and the four APIs with doc links. **Usage:** the credits meter and a link to Billing. |
| **Tag chips** | A single-choice filter row over a gallery (All, Operations, Finance…). h32, px12, 13/500 sans, square, 1px `--input` edge, ink edge on hover, ink fill + paper text when chosen. Optional count in `type-label` at 60%. 6px apart, one line that scrolls sideways (no wrapping, no scrollbar). Built on Radix ToggleGroup, so arrow keys move between chips. Only chips with something behind them are shown. |
| **Spark logo** | Supplied artwork in `public/brand/spark/` (mark, wordmark, lockup), drawn inline in `currentColor` (ink on light, paper on dark). Used the way Claude uses its logo. **Wordmark** (`SparkLogo` / `SparkWordmark`) alone in the top-left corner and the phone top bar: sized by cap height, 15px; its box is cropped to the baseline and the p's descender overflows, so it centers optically with the row. **Mark** (`SparkMark`) everywhere else: 24px beside the home heading; 16px at the start of the latest answer's footer; 16px turning slowly beside "Reading N files…" (`spark-thinking`, still under reduced motion); 20px at the top of the collapsed rail, swapping to the open-nav icon on hover; the tab icon for `/spark` (`src/app/spark/icon.svg`, ink or paper by the OS theme). Never mark + wordmark together in the app. "by Graphon Labs" (`by`) only where the product is introduced; the nav footer says "Spark by Graphon Labs". Graphon Labs is to Spark what Anthropic is to Claude; the Graphon Labs lockup stays on the marketing site, unchanged. `src/components/brand/spark-logo.tsx`. |
| **Appearance** **(derived)** | Light, Dark or Match system (the default), a radio group under "Appearance" in the account menu. Stored on the device (`spark.theme`), applied before the first paint so dark never flashes paper. Spark only; the marketing pages stay on paper. |
| **Composer** (prompt box) | `src/components/ui/composer.tsx`. Like ChatGPT, Claude and Perplexity (decided Dec 8, 2026): a raised box, `--control` fill, 1px `--edge` (`--input` while focused), `--shadow-float`, 12px corners (`rounded-xl`). The text on top (16px, grows with what you type up to ~10 lines; Enter sends, Shift+Enter is a new line), then a toolbar row: the cost in `type-label` ("1 credit") and a 32px round ink send button on the right, quiet (`--muted` fill) until there's text. Anything that changes as you type goes in a centred `type-label` line under the box. Placeholder: "Describe what you're looking for" on the home, "Keep working with Bakery Line" in an example. On the home it sits right under the greeting, under the **Connect buttons**; in a conversation it's pinned to the bottom. |
| **Connect sources** **(derived)** | `src/components/spark/connect-sources.tsx`, data in `sources` (`src/lib/workspace.ts`). Replaces the kinds-of-data Connect buttons (decided Dec 9, 2026): personal sources are the product, so they are named and one click away, not inside menus. A row of outline `sm` buttons over the home's prompt box, each a 16px icon + the source's name: Photo Library, Health, Garmin, Strava, then **More** (Email and Spreadsheets, marked "Soon"). **A source is named for the thing in a person's life, not for one company's app** (Chris, Dec 10, 2026): it is "Photo Library" on whatever device they use, and "Health", where Apple Health is one option. The device or service is picked in the Source dialog (`from` on the source). A button opens the **Source dialog**. A connected source's button gains a 16px check and opens its page instead. Icons are generic by kind (photos, health, watch, rides, mail, sheets); no borrowed logos. Wraps from 640; on phones the row scrolls sideways edge to edge. |
| **Example card** | A sample dataset: a sandbox of real files to try Spark on, and an idea of what to do with your own (not a community feed). `--card` bg, 1px `--border` (gray edge on hover). A 16:9 photographic cover on top (`public/examples/<slug>.jpg`, made with Higgsfield, no text or logos), then the **file-mix bar** (6px, one segment per file type sized by its share, file-type tones, 1px gaps), then: `type-key` (field) and `type-label` file count on one row, `type-heading-md` title, the first question to try in quotes (`type-body-sm` muted), file-type chips, and a footer row under a hairline: "Free to try · no account" in `type-label` on the left, an always-visible "Try it →" (14/500, the arrow nudges on hover) on the right. `compact` (in the right pane): no file chips (the file-mix bar shows the mix). |
| **Example cover + file-mix bar** | Each sample dataset has a photographic 16:9 cover in `public/examples/<slug>.jpg` (decided Dec 8, 2026: real-looking thumbnails, so a sample reads as real files, not an idea): a documentary-style photo of what the files show, no text or logos (made with Higgsfield, GPT Image 2.6; `coverSrc(slug)` in `src/lib/spark-examples.ts`). Under it, the file-mix bar: 6px tall, one segment per file type sized by its share of the files, in the file-type tones, 1px gaps. Emails draw the bar as a one-row table under the image. |
| **Answer** (a result) | The prompt as a `type-heading-md` line, no label (Spark isn't pitched as question-and-answer; dropped "Your question" Dec 8). Result: `type-body` with a 2px ink rule on the left; sources are 18px numbered squares inline, repeated below as citation chips ("1 · Tunnel oven manual · p. 87"); a `type-label` line states the cost and how many sources across which file types. Suggested next questions are outline `sm` buttons that grow in height to fit a wrapped question, under a `type-key` "Keep going". The cost line reads "Saved result · free" on the prepared first result. Searches inside photos and video show **Moments** instead of a paragraph and chips. At 0 credits they give way to a boxed destructive banner, "Add credits to keep going", that names the recommended option with its price and carries the view's brand button (the page banner above already says what is paused and what is safe). |
| **Spark home** **(derived)** | `/spark`. As in Perplexity (decided Dec 9, 2026; replaces the three-column home with a right pane): one centred column, max 720, scrolling as one, starting ~14vh down from 1100 up. The Spark mark (32px), then a centred `type-heading-lg` heading ("Good afternoon, Maya"; a visitor gets "What are you working on?"), no pitch line (only a new account gets one muted line, "Your workspace is ready…"). Then the **Connect sources** row, centred, and the prompt box (placeholder "Describe what you're looking for", no hint line). Under it, **suggestions**: three sample prompts as round outline `sm` buttons, each with a 20px round crop of the sample's cover and its `starter` text ("Why is the bread dry?"), laid out like the Connect sources row so the two line up (decided Dec 10, 2026; the old single row cut the third prompt off mid-word): centred and wrapping from 640, and on phones one line that scrolls sideways edge to edge. A 32px round shuffle button for the next three is the last item in the row. Then **Made with Spark** (decided Dec 9, 2026; replaces the featured sample card): what people made, shown as the videos themselves, so a visitor who doesn't know what to ask sees real output first. A `type-key` title with a "See all sample data" link at the right, then two columns of 16:9 video stills (8px corners, 1px `--edge`), each with a 40px paper play disc, the length in an ink tag at the bottom right, the title (`type-body-sm` 500) and "@handle · from Photo Library" (`type-label`). A tile opens the sample it was made from. Sample data and connections live in the **Home side panel**. **While you type** (2+ characters) the suggestions and gallery give way to the closest samples (up to four) in one bordered list under the box, like a search box's suggestions: a 48px cover crop, the title and first prompt; the first row is marked "Enter", and Enter opens it. A pasted link adds the "Build a dataset from this" info banner (concept). **Sample data** (`/spark/explore`, in the nav under New Spark) is the full gallery: a `type-heading-lg` title, a muted line, field chips and full example cards, up to four columns. |
| **Home side panel** **(derived)** | `src/components/spark/home-panel.tsx`. After Claude Code's side panel (decided Dec 9, 2026). A 320px column on the right of the home from 1280 up, `--sidebar` ground, 1px left rule, scrolls on its own; a 36px panel button at the top right of the page hides and shows it (kept on the device). On top, a two-way **Segmented** for the two kinds of user: Personal / Developer. Under it, **sections**: a `type-ui` 500 title with a 16px chevron that folds it, then compact **rows** (40px: a 24px icon or cover crop, the name in `type-body-sm`, and on the right either a `type-label` status like "8,412 items" or a small outlined action, 1px `--input` edge, ink on hover). Hairlines between sections. **An action is always the verb for the thing ("Connect", "Create", "Install", "Set up"), never "Sign up"**. **Personal** (the same for everyone): **Your data** first, every personal source by name: "Connect" opens the **Source dialog**, a connected one shows its item count and opens its page, one not yet built shows "Soon" in muted text. Then Sample data (four samples with cover crops + "All sample data"). **Developer:** Workspace first (Data sources, Connections, API: the developer pages, moved here from the side nav on Dec 9, 2026, each with a count for a member: "3 sources", "2 connected", "2 keys"), then Usage (credits or free tries with a 40px meter in the status colors), API keys, Agents and tools (plugin, MCP server, CLI; the MCP server shows "Personal" until the plan includes it), Storage (S3, the S3-compatible API). Text stays ink or muted; only the meter fill carries color. Made with Spark moved to the home's centre column. **Below 1280** the same panel opens as a 320px sheet from the right, from the panel button at the top right of the home, under a `type-heading-sm` title "Your data and tools". |
| **Source dialog** **(derived)** | `src/components/spark/source-dialog.tsx`. Connecting a personal source: **free, and no account** (decided Dec 9, 2026: people try it on their own data and see the value before anyone asks them to sign up). The standard **Dialog** at 440px. Title "Connect your photo library" ("Connect Garmin" for a named service), one muted line on what it lets you do. A bordered box, `type-key` label "Free to try", three lines with 16px checks: what you can bring ("One album, up to 100 photos and videos"; for data sources "Your Health export, up to 5 GB"), "5 free tries to see what it finds", "No account and no card". A member's box reads "On your Personal plan" with the plan's storage and credits. Sources that can come from more than one place add a **Select**, `type-key` label "Connect from": a photo library lists devices and services (iPhone or iPad, Android phone, Mac, Windows PC, Google Photos) and starts on the device you're using, with a `type-label` line "Picked for the device you're on."; Health lists Apple Health, Google Health, Samsung Health, Oura. Photo libraries add a **radio list of albums** (40px rows in one bordered box: radio, name, item count at the right). Then one muted line on what an account adds ("Want all of it, kept up to date? A free account adds 100 GB storage and 100 credits a month."). Footer: a `type-label` note that the source's own permission step is skipped in the demo, outline "See plans", primary "Connect" ("Connecting…" for a second). It then opens the **Connected source page**. No credentials are ever asked for. |
| **Connect dialog** **(derived)** | `src/components/spark/connect-dialog.tsx`. For developer tools only (the side panel's Developer tab: Create a key, Install the plugin or CLI, Set up storage), which need an account because a key belongs to one. The standard **Dialog** at 440px: title, one muted line on what it does, a bordered box with a `type-key` label ("On the Free plan" / "On your Personal plan") listing the plan's API features with 16px checks, one muted line on the next plan up, then outline "See plans" and the primary ("Create a free account" for a visitor, "Continue" for a member). When the plan doesn't include the thing (the MCP server on Free), the line says which plan does and the only button is "See plans". |
| **Connected source page** **(derived)** | `/spark/my/[id]`, `connected-workspace.tsx` over `ExampleWorkspace` with `own`. Where you prompt one connected source, reached from its item in the side nav (decided Dec 9, 2026). Same layout as a sample: header, the **Make menu**, the conversation, Sources on the right. Differences: the header shows the source's name, what was connected and "free try" for a visitor ("Favorites album · 86 items · free try"), plus an outline `xs` "Disconnect"; the prompt box reads "Ask your photo library"; nothing is a saved result, so every prompt, including the menu's, spends a free try (visitor, 5 in all) or a credit, and the menu says how many are left. Sources ends with a bordered note for a visitor: "This is a free try", the limit, and an outline "Create a free account". Sign-up is only pressed when the free tries run out (the usual out-of-credits alert). Not connected: a centred icon, "Garmin isn't connected", one line and a "Connect Garmin" button. In the concept a sample plays the source's part, sized to what was connected. |
| **Sign-up** **(derived)** | `/signup` (Perplexity pattern; Mobbin refs on /notes). Full screen on the tool surface with `.glow`: the wordmark top left, a close X top right (back to /spark), a concept footer. One step at a time in a 620px column (720 for Welcome), each fading up 8px (none under reduced motion); the step title takes focus. **Account**: the mark, `type-heading-xl` "Create your Spark account", "Free to start. No card needed.", three outline `lg` buttons (Google, Microsoft, email; placeholders that collect nothing), a concept line, "Already have an account? Sign in" (`?mode=signin` swaps the copy and goes to a returning account). **Welcome**: `type-key` "Welcome to Spark", "One answer from all your files", two quiet cards (one small row of file chips, a `type-heading-sm` title, one short muted line; no box inside a box), Get started. **Three questions**: your work (option chips that map to sample-data fields), what you want Spark to do (option cards + a "Something else…" field), where your files live (option chips with two-letter tiles). Answered questions stack above, faded to 55%: the question on the left, the answer in a right-aligned `--accent` bubble; clicking one goes back to it. Footer: ghost Back, ink `lg` Next ("Skip" while nothing is chosen) with a ⌘↵ hint; ⌘↵ / Ctrl↵ works anywhere. **Plan** (its own screen, no stack): Monthly / Yearly, a choice list of Free / Personal / Team (Business too if picked on /pricing) with price asides; the plan the answers point to gets a brand "Suggested" tag and a one-line reason beside the mark (team → Team; build or research → Personal; else Free). A plan picked on /pricing comes preselected. Paid plans go to **Check out**: a summary card and "Continue to checkout (Stripe)", a placeholder that charges nothing. Then "Setting up your workspace…" with the turning mark, and `/spark?demo=new-<plan>`: a Claude-style greeting ("Good afternoon, Maya") beside the mark, sample data from the chosen fields first ("Sample data for finance and operations"), starter questions from those fields, and an empty nav ("show up here as you work"). Answers stay in this browser (`spark.profile`). |
| **Moments** **(derived)** | `Moments` in `src/components/spark/example-workspace.tsx`, for results with `moments: true` (searches inside photos and video, decided Dec 8, 2026: Spark returns the moments themselves, not a paragraph about them). A one-line summary in `type-body`, then a grid of stills (2 columns, 3 from 640): each a 16:9 image (`thumb`, 6px corners, 1px `--edge`) with its number in an 18px paper square top left and, for video, the timestamp in an ink tag bottom left and a 36px paper play disc on hover; under it what happens (`type-body-sm` 500, from the citation's `label`) and the date (`type-label`). No left rule and no chips: the stills are the sources. Clicking one opens that file in the Sources pane at that moment, the preview showing the still with a play disc and the timestamp. Footer: "Saved result · free · 6 moments in 6 of 8,412 files". |
| **Make menu** **(derived)** | `MakeMenu` in `example-workspace.tsx`. What a sample with `makes` opens on (decided Dec 9, 2026): a `type-heading-md` "What do you want to make?", a muted line ("Pick one and Spark runs the prompt on the N files in X. Free to try."), then one card per thing to make, 1 column on phones, 3 from 640. Card: `--card` ground, 1px border, ink border on hover, 8px inset; on top a 16:9 strip of three stills with 1px rules for photo and video samples, or a `--muted` block with the kind's 24px icon for data samples; then the kind (`type-label` with a 14px icon: Video, Album, Chart, Table, Summary), the title (`type-body-sm` 500) and the prompt Spark will run, in quotes (`type-label`). Picking one sends that prompt as the first turn, shows the files being read ("Reading 3 files…", as for any prompt), then lands the result ("Saved result · free"). Under a result, "Keep going" holds that make's follow-ups (1 credit each) and "Make something else · free" the other makes, as outline buttons with their icon. `?make=n` runs one straight away; the home's suggestion chips and Made with Spark tiles use it, the side panel's Sample data rows open the menu. |
| **Sources pane** **(derived)** | The right pane inside an example (same width rules as the home pane, 42%, max 600). Header: `type-heading-md` "Sources" + a `type-label` status that follows the conversation ("38 files · the last answer cites 5", "Reading 2 files…"). Then a preview of the focused file at the cited place: a tone-filled 16:9 frame with a play or audio mark and the timestamp in an ink tag for video and audio, a grid with the cited row outlined for data, ruled lines with the cited ones in the tone for documents; a caption row with the file name and the place. Then the file list: name, file-type chip and size; cited files carry their citation number in a 20px ink-edged square and come first; the focused one has the accent fill and the 2px ink left rule; while an answer is being worked out the files being read show "reading" and the rest dim to 45%. Then "and 33 more in this dataset", an outline "Use your own files" (a visitor's note: "Needs a free account, so your files are saved"; a member's: "Try the same with your files · 100 GB storage on Personal"), and "More from the community" (two compact cards). While an answer is being read the last answer's numbers are hidden. **Behaviour:** a new answer takes ~1.4s ("Reading N files…" in the chat and the pane), then the pane focuses its first citation; clicking any citation in the chat focuses that file. **Below 1024:** a Chat / Sources segmented control in the sticky header switches the whole view; both views keep the back link and the title. |
| **Citation chip** | Label 12, 1px `--border`, px8 py4, 8px tone square by file type. As a file-type tag: `▪ video`. Under an answer: number, file name, place, e.g. `▪ 3 · Line 2 operator training · 31:20`. |
| **Nav** | h60, sticky, paper (blurred paper once scrolled). Logo lockup 32px high. Links 14/400. Right side: outline "Book a demo" + ink "Try Spark" (the live site has outline "Try now" + ink "Book a demo"; self-serve flips the emphasis). |
| **Icon tile** **(derived)** | `ui/icon-tile.tsx`. A soft-hue square with a strong-hue icon: 24 (`sm`, 14px icon), 32 (default, 16px) or 40 (`lg`, 20px). Radius `rounded-md`, or `rounded-sm` at 24. The lead of a source row, a category card, a stat. One hue per kind of thing (see Accent hues). |
| **Avatar** **(derived)** | `ui/avatar.tsx`. Initials in a circle: 24, 32 or 40. `ink` (you) or `muted` (someone else, 1px edge). No photos in the concept. |
| **Spinner / Skeleton** **(derived)** | `ui/spinner.tsx`: a 16px quarter-ring in the text color, for an action in progress (in a button, before its label; in a line of text). `ui/skeleton.tsx`: a muted bar that pulses, for content that is loading; keep the frame (card, table head) and swap only the text. Both hold still under reduced motion. |
| **Empty** **(derived)** | `ui/empty.tsx`. One icon in ink (32px; the Spark mark for first run), a `type-heading-lg` title, one muted line, then at most one primary action and one quiet one. Centred, 480px at most. `size="sm"` for panes and cards: 24px icon, `type-heading-sm` title. `heading="h1"` when it is the whole page. For nothing yet, nothing found, not connected, and failed. |
| **Field** **(derived)** | `ui/field.tsx`: `Field` stacks a label, the control and one line under it: `FieldHelp`, or `FieldError` in its place. The error is ink text behind a small red icon, with the control's edge in `--destructive`; set `aria-invalid` and `aria-describedby`. Optional fields say "optional" beside the label; required ones say nothing. |
| **Toast** | `ui/sonner.tsx`, on Spark's own theme hook. Bottom centre, one at a time, four seconds. Popover ground, edge outline, float shadow; title 14/500 and one muted line; the status shows as a small colored icon. At most one action, and only to undo or retry. Never for an error a person must fix. |
| **Switch** | 36 × 20 with a 1px edge. Track and thumb take the radius steps, so they are rounded in Spark and square on paper. Off: clear track, ink thumb. On: ink track, paper thumb. Takes the focus outline like every control. |
| **States (every control)** | Rest, hover, keyboard focus, pressed, selected or on, disabled, working, error. **Focus** is one rule everywhere: a 2px ink outline 2px away from the edge, on `:focus-visible` only. **Disabled** is 45% strength with no pointer events. **Working** disables the control, sets `aria-busy`, and puts a Spinner before a label that does not change width. Each state is drawn on `/design-system/components/*`. |
| **Marketing section** | 1px ink rule on top, 32px above the content and 96px below. A 240px label column (`type-label`, numbered "02 · Top-ups", optional outline tag such as "Proposed") and a content column that opens with a `type-display-lg` headline. `wide` stacks the label above for full-width content (plan cards). |
| **Email** **(derived)** | Marketing look, simple HTML: tables and inline styles only, values from `src/lib/email-tokens.ts` (a literal mirror of the light tokens; emails are always light). 600px column on paper, 1px ink edge, the 6px cyan stripe on top. Fonts load from Google Fonts with fallbacks (Helvetica/Arial, Georgia). **Every email, in this order:** header (logo, small tag "Spark · Personal plan"); the line "Hi Maya, thanks for trying **Spark by Graphon**." ("using" once they pay: receipts and Team emails, so a paying customer isn't thanked for a trial); the usage box (`--card`, ink edge: key and reset date, Used and Left in 32px sans 600, "400 of 500 credits", the 8px bar with the meter colours and cyan for unused top-up credits, one sentence on pace); the message (caps kicker such as "80% used · Dec 18", a Fraunces 34 headline with the site's axes (`"SOFT" 100, "WONK" 1, "opsz" 144`), the email hero being the one product place display type is allowed, body 16/25, an optional boxed callout); one button (brand for the main action, at most one per email) and at most one text link; "From the community" (19px sans 600, the `type-heading-md` size), three equal-height example cards (cover, file-mix bar, text) with "Made with N credits" aligned along the bottom and one line that sets the reader's balance against those costs ("your 100 credits left would make Bakery Line (42 credits) twice"); a feedback row ("How is Spark so far?" + "Give feedback →"); the footer at 12px (why you got it, what you can turn off, the site's closing line, "Concept for Graphon's review"). Phones (≤520px): 20px side padding, 28px headline, columns stack with 12px between them and none after the last. **Usage emails go out at every 20%.** 20/40/60% can be turned off; 80%, 100% and receipts can't. Team: admins get usage emails (80% adds who used what); members are only emailed when they are stopped, once, saying the admins know. Links open the app in the matching state (`/spark?demo=p80&credits=topup`). |
| **Billing page** **(derived)** | `/spark/billing`, in the app shell. Title block (`type-label` workspace, `type-heading-xl` "Billing and plan"), then six settings sections, each a 1px ink rule with a 240px label column (`type-heading-md` title, `type-body-sm` muted line) beside the content on wide screens, stacked on phones. **Plan:** name in `type-heading-lg` + outline interval tag, key/value rows (Price, Includes, Renews); when the advice says the next plan costs less, a brand boxed banner with the sum and an ink "Upgrade to Team" button, otherwise an outline "Change plan"; plus a "Compare plans" text link. **This period:** credits left in `type-stat` (meter colours), the credits meter with the projection, the storage meter, an outline "Top up". **Usage history:** six bars (five months + this one): ink up to the plan's monthly credits, cyan paint above it for top-up credits, this month's remaining pace as a dashed outline; a dashed ink line at the plan's credits, labelled in `type-label`; month and count under each bar; a `type-label` legend. **Auto top-up:** switch with a sentence, then (when on) Pack and Monthly limit selects and a boxed banner "What happens" naming the charge, the card and the ceiling. **Payment:** card on file, billing email, tax ID as rows; "Manage in Stripe" outline (disabled in the concept). **Invoices:** table (date, description, amount, status; status hidden on phones), newest first, this session's purchases on top. No brand button of its own: the page banner carries it from 80%. A visitor sees "No plan yet" with Sign up free. |
| **Account menu** | The account row at the foot of the side nav (32px ink circle with initials, name, plan in `type-label`). Opens upwards. Menu: name and plan as the label, "Billing and plan", "Give feedback", a rule, "See the emails". |
| **Inbox preview** **(derived)** | `/emails/inbox`. Shows the emails as a customer meets them, in a Gmail-style client inside a browser window, built only from stage tokens (no Graphon type, colour or squareness inside the window). Window: 12px corners, stage shadow, a tab strip with window buttons and one tab, an address bar. App: header (menu, Gmail logo + "Gmail", search pill, icons, avatar), folders with a Compose pill and a selected Inbox with its unread count, the list on a white panel (toolbar, Primary / Promotions / Social tabs, 40px rows: checkbox, star, sender, subject - preheader, date; unread bold on white, read on canvas). Opening a row shows the message: toolbar, subject + "Inbox" chip, sender row (avatar, name, address, date, "to me"), the email itself in an iframe at full width, Reply and Forward pills. Phones: the Gmail app layout (search field with avatar, rows with a letter avatar and three lines, a Compose button bottom right). Two inboxes: Maya (owner: her Personal usage emails, the out-of-credits email and the top-up receipt, plus the Northside Ops admin email, among ordinary mail) and Sam (member). The upgrade receipt belongs to the heavy-use story (Personal → Team), so it is only on `/emails`. Gmail's own logo (`public/third-party/gmail-logo.svg`, a third-party asset, so its colours live in the file, not in tokens) in the header and the tab; the address bar stays mail.example.com. A trademark line sits under the window. |
| **Footer** | Sans 13 links in 4 columns, `type-key` heads at 60% opacity, closing line "nothing here is ever lost (except our keys)". Concept builds add: "Concept by Chris Daltas. Not an official Graphon page." |

## 5b. Page templates (decided Dec 9, 2026)
Six layouts cover every page in Spark. Each is drawn to scale, and shown as the real page, at `/design-system/templates/web` (1440 × 900) and `/design-system/templates/mobile` (375 × 812).

| Template | Web | Mobile |
|---|---|---|
| **Frame** | Side nav 240 (rail 56; a drawer under 640), top bar 56, usage banner under it from 80% used, the page scrolls by itself. | Nav is a 280 drawer; top bar 56 with menu, wordmark, credit bar; 20px inset; targets at least 40px tall. |
| **Home** | Prompt column 720 max, centred in the space left of the 320 home panel (from 1280). Heading, sources, prompt box, starters. | One column; the sources row scrolls sideways; the panel is a sheet. |
| **Workspace** | Conversation 720 max (never under 480) with the prompt box pinned; a sources pane, 360 by default, 320 to 560. | The pane becomes a tab or sheet; the prompt box stays above the keyboard. |
| **Gallery** | Up to 1400 wide; title, one row of filter chips, cards three across (two from 640). | One card per row; chips scroll sideways. |
| **Settings page** | A 1040 column; title 32/600; sections 56 apart, each owning its action. No save bar. | Sections 40 apart; tables keep two columns. |
| **Full-screen flow** | No nav. A 56 bar (logo, step, close) and a 480 column: one question, one primary button. | The button is full width, 44 tall, at the end of the step. |
| **Empty page** | The Empty component centred under the top bar. | The same, inside the 20px inset. |

**Cover page and PRD (decided Dec 9, 2026).** `/` is the way in to the whole concept and `/prd` is the full product requirements. Both wear the tool surface and the sans scale (no display type: they are part of the product's world, not graphon.ai). Shared frame: a sticky 56 bar (`CoverNav`: the lockup, "A concept for Graphon Labs", four links: Product demo, Brand, Design system, PRD) and a one-line footer (`CoverFooter`: made for, by, date, concept label). The name, client, date and time spent live in `src/lib/concept.ts`.
- **Cover.** Sections sit in the 1280 wrap, each opened by a 1px rule and a `type-heading-lg` title. Order: what it is (a `type-stat` headline, one `type-body-lg` paragraph, four `lg` buttons (the demo as primary; Brand, Design system and PRD as outline, no icons so they fit one line), a made for / by / date / time spent row) beside the film player; four live previews (`LiveFrame`) of the demo, the brand, the design system and the PRD; **Walk the demo**, four numbered groups of direct links into the product in the order a person meets it (first visit, becoming a user, credits and paying, for developers), each group a bordered list of rows (`type-heading-sm` title, one `type-body-sm` line, an arrow) whose links carry the account state (`?demo=`); the plan in short (objective, eight decision cards, the six-stage path, the one success measure, "Learn more"); the brand in short (the idea at `type-heading-xl`, one paragraph, the four story beats as cards, read from `src/lib/brand-story.ts`); a grid of link cards with an Icon tile each; six numbers on how it was made.
- **Film player** (`src/components/cover/film-player.tsx`). One 16:9 screen with a still and a 64px round play button (paper fill, `--shadow-float`), and under it a list of the films (thumb 64, title, one line, length). Picking a row plays it; the playing row reads "Playing". Native controls appear once it starts.
- **PRD.** A 220 sticky contents column (from 1100) and a 760 text column. The body is `README.md`, read when the site is built and drawn with the system: sections `type-heading-xl` over a rule, sub-heads `type-heading-md`, `type-body` text, tables in a bordered card with `type-label` headers. The open questions are the system's accordion drawn as native `<details>` (ink rule on top, hairlines between, `type-heading-md` question, a plus that turns to a cross), written as `<details>` in the README so they also fold on GitHub.

**Brand story (decided Dec 9, 2026).** `/brand` is the brand in words; the copy lives in `src/lib/brand-story.ts` and the cover page reads the same file. The idea: "You already have the answer." The shorthand, in Chris's words (Dec 9, 2026): Google plus ChatGPT for your own stuff, whether that is a photo library, a client list, blueprints, user data or anything else. **Sell the outcome, not the mechanism** (Chris, Dec 9, 2026): a line says what people get and would pay for (the answer, in seconds, from what they already have), never how it works ("describe it", "one sentence away", "search by…"). Beside Graphon: "Graphon keeps. Spark finds." (Graphon's promise is that nothing is lost; Spark's is that all of it can be found.) Sections, in order: the idea (a `type-stat` line in a card), the story in four numbered beats, the name and the mark, a Graphon Labs / Spark table whose right column finishes the left, four personality traits in priority order (smart, exact, warm, open), voice as do and don't lines, what is true underneath (the only technology claims a writer may make unchecked), and the lines to use. Spark is described by what it gets you out of your own things; never as "memories" as a product name, and never with AGI talk.

**Arrows beside text (decided Dec 9, 2026).** An arrow icon centres on the capitals, but labels are mostly lowercase, so an arrow next to a text label drops 1px (`translate-y-px`) to meet the middle of the lowercase letters. An arrow in the top corner of a card whose first line is a `type-heading-sm` title takes `mt-[3px]` for the same reason. Icon-only buttons are not nudged.

## 5c. Showing states (for the reference and for tests)
- `data-show="hover" | "focus" | "active" | "highlight"` on a control draws that state without a pointer (the Tailwind variants are overridden in `globals.css`).
- `data-surface="tool"` with `data-theme="light"` or `"dark"` on any element makes a nested scope, so one page can show both themes side by side.
- `DialogContent`, `SheetContent`, `DropdownMenuContent` and `TooltipContent` take a `container` prop, so an open layer can be mounted inside a frame instead of over the page.
- `OptionGroup` takes `defaultValue`; `ChoiceItem` takes `disabled`.

## 6. Language
- Unit is **credits** in UI. Explain once: "1 credit = 1 query."
- A visitor with no account gets **free tries** (5), not credits. Saved results on a sample are free; each new prompt uses one.
- Plans: Free, Personal, Team, Business, Enterprise. Intervals: Monthly, Yearly ("2 months free").
- Buttons say what happens: "Add 1,000 credits", "Upgrade to Team", "Continue to checkout".
- No AGI talk in product. Lead with what the user can do in the next five minutes.

## 7. Code map
| Thing | File |
|---|---|
| Color ramps (the only place a value is written), tokens, utilities (`bg-paint`, `type-label`, `type-key`, `wrap`, `paint-top`), the tool surface | `src/app/globals.css` |
| The ramps as data, for emails and the color reference | `src/lib/ramps.ts` (must match `globals.css`; the lint check compares them) |
| The color rule, enforced | `scripts/check-tokens.mjs`, run by `npm run lint` |
| Tool surface + appearance | `src/components/spark/appearance.tsx` (`ToolSurface`, `useTheme`), the pre-paint script in `src/lib/appearance-script.ts`, inlined by `src/app/layout.tsx` |
| Sign-up flow, onboarding answers | `src/components/spark/signup-flow.tsx`, `src/lib/profile.ts` (questions, plan suggestion, `useProfile`), `src/app/signup/page.tsx` |
| Options (multi-select chips and cards) | `src/components/ui/option.tsx` |
| Fonts | `src/app/layout.tsx` (next/font: Fraunces with SOFT/WONK/opsz axes, Instrument Sans; no mono font) |
| shadcn primitives, restyled | `src/components/ui/*` |
| Added primitives | `ui/segmented.tsx` (Monthly/Yearly), `ui/meter.tsx` (usage), `ui/file-chip.tsx` (citations), `ui/accordion.tsx` (FAQ), `ui/sheet.tsx` (side panel), `ui/choice.tsx` (choice list), `ui/banner.tsx` (page banner), `ui/chip.tsx` (tag chips), `ui/resize-handle.tsx` (pane edges) |
| Plan card + parts | `src/components/plan-card.tsx`, data (plans, yearly maths, top-up packs) in `src/lib/plans.ts` |
| Marketing nav, footer, section | `src/components/site/site-nav.tsx`, `site-footer.tsx`, `site-section.tsx` |
| Pricing page | `src/app/pricing/page.tsx`, plans block in `src/components/pricing/plans-section.tsx` |
| Spark (app shell, home, example chat) | `src/app/spark/*`, components in `src/components/spark/*` (`side-nav` (side nav, rail, top bar, account menu), `shell` (nav width, collapse, overlap, pane widths), `page-shell`, `data-sources`, `connections`, `api-access`, `credit-bar`, `usage-banner`, `get-credits-dialog`, `spark-home`, `example-card`, `example-workspace`, `demo-provider`) |
| Mock data | `src/lib/spark-examples.ts` (examples and scripted answers), `src/lib/workspace.ts` (projects, pinned and recent Sparks, data sources, connections, API keys), `src/lib/demo.ts` (account states for the demo switch, and `creditAdvice()`: top up or upgrade) |
| Logo | `src/components/brand/logo.tsx` (Graphon Labs lockup, marketing), `src/components/brand/spark-logo.tsx` (Spark, the product) |
| Emails | Parts in `src/components/email/parts.tsx`, the nine emails in `emails.tsx`, tokens in `src/lib/email-tokens.ts`. Previews at `/emails`; the raw HTML a sending service would get at `/emails/<id>/html`. "Give feedback" lands on `/spark/feedback`. |
| Billing | `src/app/spark/billing/page.tsx`, `src/components/spark/billing.tsx`; history and invoices in `src/lib/demo.ts` (`usageHistory`, `pastInvoices`); auto top-up and purchases in `demo-provider.tsx` |
| Inbox preview | `src/app/emails/inbox/page.tsx`, `src/components/email/inbox.tsx`, mail data in `src/lib/inbox.ts`; stage tokens in `globals.css` |
| Living reference | `src/app/design-system/*` → `/design-system` (overview), `/color`, `/typography`, `/layout`, `/components` and `/components/{actions,forms,feedback,surfaces,spark}`, `/templates/{web,mobile}`, `/paper` (the marketing surface). Shared parts in `src/components/design-system/*`: `nav-data.ts` and `ds-nav.tsx` (navigation for both sections: `dsNav`, `brandNav`, and `DsNav section="design-system" | "brand"`), `kit.tsx` (`DsPage`, `DsSection`, `Specimen`, `States`, `Dual`, `Spec`, `Rules`), `tokens.tsx` (live token values and contrast), `demos.tsx` (open dialog, sheet, menu, tooltip, toasts), `templates.tsx` (`Blueprint`, `LiveFrame`) |
| Added in the Dec 9 pass | `ui/icon-tile.tsx` (and the hue class maps), `ui/avatar.tsx`, `ui/spinner.tsx`, `ui/skeleton.tsx`, `ui/empty.tsx`, `ui/field.tsx`; `SparkLockup` in `brand/spark-logo.tsx` |

Adding a shadcn component: `npx shadcn@latest add <name>`, then restyle it to this spec (`rounded-*` steps so it is square on paper and 6px in the tool, `border-edge` outlines, no shadow, ink focus) and add it to `/design-system` before using it.

## 8. Assets
- Logos: `public/brand/graphon-lockup-black.svg`, `graphon-lockup-white.svg` (from the live site; Graphon's property, used for a concept presented to Graphon).
- Spark logo: `public/brand/spark/*.svg`, drawn inline by `brand/spark-logo.tsx` as `SparkLockup` (mark and word, outside the product), `SparkLogo` (the word alone, the app's corner) and `SparkMark` (the product's voice). One color: ink or paper.
- Spark brand kit: `public/brand/spark/kit/{kit,tee,mug,cards,tote,cap,notebook,stickers}.jpg`. Mockups made with an image model (Nano Banana 3) from the logo artwork, to show the look; they are not print files. Paper and ink carry every object, cyan appears once per object (inside the mug, the card's edge), and the eight accent hues appear only on stickers. The flat print artwork (card front and back, sticker set) is drawn from the real logo on `/design-system/brand/in-use`.
- Spark films: `public/brand/spark/films/` holds two short films (`birthday-candles.mp4`, 0:40; `cooking-with-carol.mp4`, 0:35), the six-second `end-slug.mp4`, and a poster still for each. Shown on `/design-system/brand/in-use`. Every film ends on the slug: the lockup in paper on ink with the line "Relive every moment". The originals live in `/videos`.
- Icons: lucide-react, 16px, lucide's default 2px stroke, `currentColor` (decided Dec 8, 2026: 1.5 read too thin at 16px). Nav and rail icons are ink, not muted. The email client stage keeps its own thinner strokes, as a mail app's.
- Painted illustrations are Graphon's; reference them, don't redraw them. Use flat tone blocks as placeholders.
