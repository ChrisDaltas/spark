# Graphon product design system ("Paper & Ink")

Source of truth for every screen in this project. Extracted from the live graphon.ai CSS on Dec 4, 2026
(`research/raw/assets/painted/painted.css` and the site bundle), then extended only where a product UI needs
something the marketing site never had to draw (meters, alerts, tables, semantic states). Extensions are marked **(derived)**.

Three places hold the same system and must stay in sync:

| Where | What |
|---|---|
| `src/app/globals.css` | Code tokens. shadcn/ui variables mapped to Graphon values. |
| Paper file "graphon spark" → page **Design System** | Design tokens + component reference. |
| `/design-system` route | Living reference rendered from the real components. |

**Rule: build from tokens and `src/components/ui/*` only.** No raw hex, no arbitrary radii, no new fonts in feature code.
If a screen needs something missing, add it to the system first (here, in `globals.css`, in Paper), then use it.

## 0. Two surfaces: Paper and Tool (decided Dec 8, 2026)

The same palette and the same type family, worn two ways.

| | **Paper** (default) | **Tool** (`data-surface="tool"` on `<html>`) |
|---|---|---|
| Where | Marketing pages, pricing, emails, `/notes` | Spark, the product (`/spark/*`) |
| Corners | Square (`--radius: 0`) | 6px (`--radius: .375rem`); steps scale from it: xs 3, sm 4.5, md 6, lg 9, xl 12 |
| Edges (`--edge`) | Ink | A firm gray (`#A29E95`): outlines on controls, cards, menus (see Contrast) |
| Structure | 1px ink rules | 1px `--border` hairlines (nav, top bar, panes, sections) |
| Featured / focus shadow | Hard ink offset `6px 6px 0` | A soft 3px ring at 10% ink |
| Floating shadow | `0 18px 40px` at 10% | `0 8px 24px` at 8% + a 1px contact shadow |
| Menus, sheets | 6px cyan paint stripe on top | No stripe |
| Keys (`type-key`) | Caps, 0.06em tracking | Sentence case, no tracking (no all-caps in the product) |
| Buttons | Flat: square, 1px ink, no shadow (as graphon.ai) | Raised so they read as buttons: `outline` on a `--control` fill (near-white; `#242421` in dark) with `--control-shadow`; the ink button gets a top sheen (`--control-sheen`) and `--control-primary-shadow`; 1px press (`--control-press`). Hover on both: `default` darkens a little, `outline` takes the `--accent` fill |
| Sidebar ground | Paper | `--card` |
| Contrast | Hairlines: `--border` 1.24:1, hover fill 1.13:1, `--input` 1.7:1 (fine on an editorial page) | Firmer, for dense software (decided Dec 8, 2026): `--border` `#CCC8BF` 1.5:1 (dividers, card edges) · `--edge` `#A29E95` 2.35:1 (buttons, menus, framed things) · `--input` `#8A867E` 3.2:1 (form fields, check boxes; WCAG 1.4.11) · `--accent` `#E0DCD3` (hover, selected rows) · `--muted` `#E6E2DA` · muted text `#4A4843` 8:1 · subtle text `#5F5C56` 5.9:1 (raised Dec 8: small gray text needs more than the 4.5:1 floor to read easily). Dark: border `#33322F`, edge `#4D4B47`, input `#5F5D58`, accent `#2C2C29`, muted text `#B8B5AE` 9.5:1, subtle `#9A978F` 6.7:1 |
| Light / dark | Light (dark variant exists) | The person's setting: Light, Dark or Match system |
| Glow (`--glow`, `.glow`) | None | Full-screen onboarding only (sign-up): a soft cyan radial rising from the bottom edge, 16% in light, 20% in dark. Never behind product screens |

Why: Spark is software people work in for hours, not a page they read once. The paper look (square ink boxes,
cyan hovers, a serif mood) made it feel like a brochure. Cyan stays for what Graphon remembers (the Spark mark,
credit just added), never behind text. Feature code doesn't change between surfaces: components read `--radius`,
`--edge` and the shadow variables, and the tool surface resets them.

## 1. Principles (what makes it look like Graphon)

1. **Paper and ink.** Warm off-white ground `#F2F0EB`, near-black ink `#111`. No pure white pages, no grey UI chrome.
2. **Square on paper.** On the paper surface radius is 0 everywhere: buttons, inputs, cards, menus, tags, meters, switches, checkboxes. Only avatars, status dots and radio buttons are round (a square radio reads as a checkbox). The tool surface (Spark) rounds the same parts to 6px (section 0).
3. **One brand color, plus functional status.** Cyan means "remembered": the Spark mark, credit just added, a thin edge on a recommendation. It is never a button fill and never behind text (the paint gradient was hard to read). Status is plain traffic light: green go, yellow slow down, red stop, blue info (section 2, Status).
4. **Rules, not shadows.** Structure comes from 1px hairlines. The only shadows are the hard offset on a featured card (`6px 6px 0 ink`) and a soft drop on floating menus.
5. **Two voices, two scales.** Fraunces headlines marketing pages and nothing else. Instrument Sans is the system font: it runs the whole product, headings, numbers and labels included. No monospace font anywhere.
6. **Solid buttons.** Ink buttons darken a little on hover, outline buttons take the `--accent` fill; text links underline with a 3px offset. No cyan paint on any button, tag or note.
7. **Plain, confident copy.** Short sentences, concrete numbers, a little dry wit in empty moments ("Curiosity, uncapped").

## 2. Color

### Core (from the site)
| Token (code) | Paper token | Light | Dark | Use |
|---|---|---|---|---|
| `--background` | `--color-background` | `#F2F0EB` | `#0D0D0C` | Page ground (site `--paper`) |
| `--foreground` | `--color-foreground` | `#111111` | `#EEECE6` | Text, rules (site `--ink`) |
| `--card` | `--color-card` | `#F7F6F2` | `#161614` | Raised surface (pricing cards) |
| `--popover` | — | `#F2F0EB` | `#0D0D0C` | Menus, dialogs: paper with a 1px `--edge` border |
| `--edge` | `--color-edge` | ink (tool: `#A29E95`) | ink (tool: `#4D4B47`) | Outline of controls and framed things: buttons, menus, framed cards. Ink on paper, a firm gray in the tool (form fields use `--input`) |
| `--muted` / `--secondary` | `--color-muted` | `#EAE7E0` | `#1F1F1D` | Sunken surface, meter track |
| `--accent` | — | `#E6E3DC` | `#262624` | Row / menu-item hover |
| `--muted-foreground` | `--color-muted-foreground` | `#6B6862` | `#8D8A83` | Secondary text, labels |
| `--subtle-foreground` | `--color-subtle-foreground` | `#8D8A83` | `#6B6862` | Tertiary text, placeholder |
| `--border` | `--color-border` | `#DCD9D2` | `#262624` | Hairlines (site `--faint`) |
| `--input` | `--color-input` | `#BDB9B0` | `#3A3936` | Control borders |
| `--ring` | — | `#111111` | `#EEECE6` | Focus ring (2px, offset 2px) |
| `--primary` | `--color-primary` | `#111111` | `#EEECE6` | Primary button fill |
| `--primary-foreground` | `--color-primary-foreground` | `#F2F0EB` | `#0D0D0C` | Text on primary |
| `--brand` | `--color-brand` | `#08C6CA` | `#08C6CA` | Cyan, flat |
| `--brand-strong` | `--color-brand-strong` | `#0E9AA0` | `#3FD5D9` | Checks, cyan text on paper |
| `--brand-foreground` | `--color-brand-foreground` | `#111111` | `#111111` | Text on cyan |
| `--pen` | `--color-pen` | `#2A3FB8` | `#9AAEFF` | The one blue: annotation and info (`--info` points here) |
| `--dark` | `--color-dark` | `#1A1917` | `#1A1917` | Inverted blocks on a light page (site `--dark`). Not the dark-mode ground. |

### Cyan paint (the signature surface)
```css
--brand-paint:
  repeating-linear-gradient(176deg, rgba(255,255,255,.13) 0 1px, transparent 1px 3px, rgba(0,60,66,.07) 3px 4px, transparent 4px 6px),
  linear-gradient(100deg, #00ECF0 0%, #0BD3D8 38%, #10B4BB 72%, #16A0A8 100%);
```
`#111` text on top. Utility: `.bg-paint`. Buttons and tags pair it with a single 1px ink border (`border-(--brand-edge)`). Small fills go without an edge: the topped-up segment of a meter, the left bar of a callout, the "2 months free" note.

### File-type tones (chalky; never for status)
| Token | Hex | Means |
|---|---|---|
| `--tone-video` | `#D98C78` | video |
| `--tone-audio` | `#D4B160` | audio |
| `--tone-pdf` | `#9DB8C9` | pdf |
| `--tone-text` | `#9FB096` | txt, md |
| `--tone-data` | `#B3A5C4` | json, xlsx, csv |

Charts use these five in this order (`--chart-1` … `--chart-5`).

### Stage **(derived)**
Neutral software around Graphon: browser chrome and a Gmail-style mail client, used only to show Graphon's emails or app inside someone else's product (the inbox preview). Never for Graphon's own UI. Always light.

| Token | Value | Use |
|---|---|---|
| `--stage-chrome` | `#DEE1E6` | Tab strip, selected folder, compose button |
| `--stage-field` | `#EEF1F5` | Search, address bar, icon-button hover, label chip |
| `--stage-canvas` | `#F6F8FC` | Mail app background, read rows |
| `--stage-surface` | `#FFFFFF` | Message list and message panel, unread rows |
| `--stage-text` / `--stage-muted` / `--stage-rule` | `#1F1F1F` / `#5F6368` / `#E3E6EA` | Text and the active tab, secondary text, row rules |
| `--stage-close` / `-minimize` / `-zoom` | `#FF5F57` / `#FEBC2E` / `#28C840` | Window buttons |

One gray per job (decided Dec 8, 2026): selected and compose share chrome, hover shares field, the active tab is text. Plus `font-stage` (the system UI stack, nothing loaded), `rounded-stage` 8px, `rounded-stage-window` 12px, `rounded-stage-pill`, and `shadow-stage` for the window. Letter avatars reuse the file-type tones; the Spark sender's avatar is ink.

### Status: the functional palette (decided Dec 8, 2026)
Plain traffic-light meanings, the same everywhere (app, pricing, emails). **One color per meaning** (decided Dec 8, 2026): bars, dots, edges, icons, alert and banner edges. There are no "strong" shades: they existed for colored text, and text is never colored (the dark-brown "strong warning" didn't read as a warning anyway).

**Don't color text (decided Dec 8, 2026).** Text is ink or muted, always: counts, percentages, tag labels, alert titles, menu items, form errors. Status shows in the fill next to it (the bar, the tag's border, the banner's edge, a small icon).

| Meaning | Token | Light | Dark | Use |
|---|---|---|---|---|
| **Go** (green) | `--success` | `#16A34A` | `#22C55E` | Plenty left, paid, topped up, connected |
| **Slow down** (yellow) | `--warning` | `#EAB308` | `#EAB308` | 80% used, getting close, needs attention soon |
| **Stop** (red) | `--destructive` | `#DC2626` | `#EF4444` | Out of credits, failed payment, errors, can't |
| **Info** (blue) | `--info` = `--pen` | `#2A3FB8` | `#9AAEFF` | Neutral notes, tips. Pen is the only blue in the system: no second, almost-the-same blue for status, and the email stage is neutral gray (decided Dec 8, 2026) |

Usage meter and credit bar: green below 80%, yellow 80–99%, red at 100%; the percentage and counts stay ink. Credit just added (a top-up) is a flat `--brand` cyan segment. Emails use the same values (`src/lib/email-tokens.ts`).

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

### Which scale where
| Surface | Headlines | Everything else |
|---|---|---|
| Marketing pages (landing, pricing, emails) | Display | Sans + labels |
| Product UI (app, dialogs, banners, settings) | Sans headings | Sans + labels |

The plan card is a marketing component (it mirrors graphon.ai/pricing), so its plan name and price use the display scale. In-product plan pickers use sans headings.

## 4. Space, layout, shape
- Spacing scale: 4, 8, 12, 16, 24, 32, 56, 96. Gutter 32 (20 under 600px). Content wrap 1280.
- Breakpoints: 640, 900, 1100.
- Radius: `--radius` (0 on paper, 6px in the tool); components use `rounded-xs` … `rounded-xl`, which scale from it. Borders: 1px `--border` default, 1px `--edge` for emphasis and control outlines, 1.5px `--edge` for featured, 1px dashed `--muted-foreground` for "lesser / optional" (the Free plan row).
- Shadows: `shadow-featured` reads `--featured-shadow` (paper `6px 6px 0` ink; tool a 3px ring); `shadow-float` reads `--float-shadow` (paper `0 18px 40px` at 10%; tool `0 8px 24px` at 8% plus a contact shadow; darker in dark mode). `shadow-control` / `shadow-control-primary` read the button shadows (none on paper).
- Section rhythm: a 1px ink rule on top, a 240px label column + content column on wide screens.
- App shell widths (from 1024 up; 640–1023 is always the 56px rail): side nav 240 by default, 200–520 by drag, or a 56px rail when collapsed; the conversation never narrower than `--chat-min` (480); right panes 320 up to whatever leaves the conversation 480. Widths are kept between visits.

## 5. Components

| Component | Spec |
|---|---|
| **Button** | h40, px16, 14/500 sans, 1px `--edge`, corners from `--radius`. `default` ink fill / paper text; hover darkens it a little. `outline` `--control` fill (transparent on paper, raised near-white in the tool) / ink text, `--control-shadow`; hover `--accent` fill. `brand` = the one recommended action in a view; it looks like `default` (solid ink), so it reads at a glance. In the tool the ink button also carries `--control-sheen` and `--control-primary-shadow`, and every filled button presses 1px. `secondary` muted fill. `ghost` no border, accent fill on hover: only for icon buttons and tertiary moves ("Back"), never for an action people need to find. `link` underlined text. `destructive` `--destructive` fill. Sizes: `sm` h32 px12 13px, `lg` h44 px20 15px, `display` h44 px20 Fraunces 17 (hero and footer CTAs). Disabled: 45% opacity. No cyan paint. |
| **Segmented toggle** | Inline-flex, 1px ink border, items h38 px18 14/500. Selected: ink fill, paper text. Optional small note ("2 months free"): a green tint behind text in the segment's own color. |
| **Tag / badge** | 12/500 sans, px10 py4, square. `brand`: ink fill, paper text ("Most popular", "Recommended"). `default`: ink fill. `secondary`: muted fill. `outline`: 1px `--border`, label 12 muted. `success` / `warning` / `destructive`: 1px status border, ink text. `tone`: no border, tone color at 32% on paper, label 12 ink, 6px tone square. |
| **Input / select / textarea** | h40, px12, 15px sans, paper bg, 1px `--input`, square. Focus: border ink, no glow. Error: border `--destructive` + `type-caption` message in `--destructive`. Field label above: `type-label`. Inline option labels (beside a switch, checkbox or radio) are sans `type-body-sm` in ink, not a label. |
| **Card** | `--card` bg, 1px `--border`, padding 24–28. Title `type-heading-md` (sans). `featured`: 1.5px ink + hard shadow. `dashed`: transparent bg, 1px dashed muted. |
| **Plan card** | Marketing component. Card + name (icon 20 + `type-display-xs`) + one-line blurb (`type-body-sm` muted) + price (`type-display-md` + period 14 muted + a `type-label` note) + full-width button + limits list (15/500, 16px line icons) + features list (15/400, check in `--brand-strong`). Lists separated by 1px `--border` with 20px padding. Monthly: "$25 per month", note "or $250 per year · save $50". Yearly: the amount charged, "$250 per year", note "$20.83 / mo · save $50". Free: note "No card needed". The button links to sign-up with the plan and interval in the URL. On the pricing page the four self-serve plans are cards in one row (Free first) and Enterprise is a full-width strip below. |
| **Credit pack card** | Marketing component. Card + credits (`type-display-md` + "credits" 14 muted) + 1px `--border` rule + price (`type-heading-lg`) with the per-credit rate right-aligned in `type-label`. Optional ink tag on the top edge ("Best rate"). No button on the pricing page: packs are bought in the app. |
| **Meter** **(derived)** | Track h8 `--muted`, fill square. Label row above: `type-key` left, "480 / 500" tabular right, in ink. Ticks at 50 / 80 optional. |
| **Alert / banner** **(derived)** | Boxed: paper bg, 1px ink border, 4px left bar in the status color (info blue, success green, warning yellow, destructive red; flat cyan for a recommendation). Title `type-heading-sm`, body `type-body-sm` muted, one primary action + optional text link. Used inside a panel or a conversation (the credit panel, the out-of-credits message in the chat). For page-wide usage warnings use the page banner. |
| **Page banner** **(derived)** | Full-width strip at the top of the main column (beside the side nav, under the top bar). From 1024 up it stays put and the page scrolls beneath it; on phones it scrolls with the page. Paper bg, 1px ink bottom rule, the same 4px status bar on the left. One sentence in `type-body-sm`: a short ink title ("Running low on credits.") then what happens next in muted; it never repeats the percentage, which the credit bar already shows. One action on the right (wraps under the text on phones); an optional close button (32px, muted X). **Usage levels** (signed-in only, and only when there is something to do): no banner below 80% (the credit bar carries it); 80% `warning`, stays, brand button; 100% `destructive`, stays, ink button (the out-of-credits message in the chat carries the brand one, so a view never has two). The button is whatever the top-up-or-upgrade advice recommends ("Top up" or "Upgrade to Team") and opens Get more credits with it chosen. |
| **Table** | Header `type-key` (12 uppercase 0.06em), 1px ink bottom rule. Rows 1px `--border`, 12×14 padding, numbers tabular and right-aligned. |
| **Menu / popover / dialog** | Paper bg, 1px ink border, a 6px stripe on top (cyan paint between two 1px ink lines, as on the site's nav menus), `--shadow-float`. Item hover: `--accent` fill. Dialog: max-width 512 (600 for Get more credits), padding 28, header always left-aligned: optional `type-label` line, `type-heading-lg` title, `type-body-sm` muted description. Scrolls inside when taller than the window. |
| **Accordion** | 1px ink rule on top of the list, 1px `--border` under each item. Trigger: `type-heading-md`, 20px vertical padding, underline on hover, a 16px plus on the right that turns 45° into a cross when open. Content: `type-body` muted, max-width 640, 24px bottom padding. One item open at a time. |
| **Tabs** | Underline style: 14/500, 2px ink underline on the active tab, 1px `--border` baseline. |
| **Choice list** **(derived)** | Pick one of a few options that each need a sentence and a price (top up vs. plan, pack sizes). A radio group drawn as stacked rows, 8px apart. Row: 1px `--border`, ink on hover and when chosen, px16 py14. Columns: 16px round radio, then title (`type-heading-sm`, optional tag such as brand "Recommended") over a `type-body-sm` muted description, then the price right-aligned (`type-heading-sm` over a `type-label` note). The chosen row may open its own controls underneath, indented to the text column. |
| **Options** **(derived)** | "Choose all that apply" answers for onboarding questions (`src/components/ui/option.tsx`). Multi-select, built on Radix ToggleGroup (arrow keys move, Space toggles). **OptionChip**: pill, h40, px16, 14/500, `--control` fill + `--control-shadow`, 1px `--border`, `--edge` on hover; chosen = solid ink fill, paper text (like the tag chips). Optional 16px icon or a 24px two-letter tile (sources; no borrowed logos). Chips wrap. **OptionCard**: rounded-lg, px16 py14, a 16px check box beside `type-heading-sm` over one `type-body-sm` muted line; chosen = 2px ink edge and a filled check box. Two columns from 640. Chosen must be unmistakable in light and dark: never a tint alone. |
| **Switch / checkbox / radio** | Switch and checkbox are square; radio stays round. 1px ink border, checked = ink fill with paper mark. Switch track h20 w36, thumb 14 square. |
| **Side panel (sheet)** | Slides in from the right over a 20% ink scrim. Paper bg, 1px ink left border, the 6px cyan stripe across the top, `--shadow-float`. Width 420 (full width on phones). Header: `type-heading-lg` title + `type-body-sm` muted line, close button top right. Body scrolls. Footer is pinned: 1px ink rule on top, the panel's actions. |
| **Credit bar** **(derived)** | Lives in the top bar on every screen size. h36, 1px `--input` border (ink on hover), three parts: a key ("Credits", or "Free questions" for a visitor), a 96×6 meter, and the share used as a percentage in sans 13 tabular ("80%"); the exact count is one click away, in the credit panel. Fill and percentage follow the meter rule (ink, `--warning` from 80%, `--destructive` at 100%); unused top-up credits show as a cyan segment on the right (monthly credits are spent first, so the segment shrinks as they run out). Click opens the credit panel. On phones: no key, a 32px meter, 8px gaps, so the percentage still fits beside the menu, the logo and Pricing at 375px. |
| **Credit panel** **(derived)** | The side panel opened by the credit bar. Member: remaining credits in `type-stat`, in ink at every level (the meter beside it carries the status), the period meter with the projected run-out date, a warning or out-of-credits banner when it applies, "Where they went" (three rows with 6px bars), "Recent" (last five queries, −1 each), storage meter. Footer: "Top up" + "Upgrade plan", both opening Get more credits; from 80% the one the advice recommends is brand, the other outline (both outline before 80%). Then a small link "How credits work". The warning banner names the advice in one line. Visitor: free questions left, what a free account adds; footer "Sign up free" (ink, brand once none are left) and a small line "No card needed. See plans". |
| **Get more credits** **(derived)** | The one dialog for buying credits, opened from the credit panel, the usage banners and the out-of-credits gate (preselecting what was clicked). Three steps. **Choose:** `type-label` plan line, title, one sentence on usage so far and the projected run-out; a brand callout "Our suggestion: …" with the reason in numbers; a choice list of Top up (pack sizes as a full-width segmented control on phones, an auto top-up checkbox with its monthly cap), next plan monthly, next plan yearly, with "Recommended" on one; footer `type-label` "Top-up prices are placeholders" + ink "Continue · $15". **Review:** key/value rows (Order, Due today, After that, Credits) and a muted block that stands in for Stripe Checkout; ghost "Back" + brand "Continue to checkout (Stripe)". **Receipt:** green check + "Payment confirmed", title says what changed ("250 credits added", "You're on Team"), the period meter with the new total (top-up in cyan), receipt rows, ink "Back to work". Each step's footer is pinned under a 1px ink rule, so the main button stays on screen when the dialog scrolls (phones, short windows); on phones the button is full width. An upgrade starts the new plan's period at once: usage restarts and only unused top-up credits carry over. No card fields anywhere. |
| **Side nav** **(derived)** | For your work, as in ChatGPT and Claude: plan, pricing and credits live in the top bar. A column on the left from 1024 up, full height, sticky, `--sidebar` ground (`--card` in the tool), 1px `--border` right rule. Top: a 56px logo row (the Spark logo, and a collapse button on the right) whose bottom rule lines up with the top bar's; then, as in Claude, **"New Spark" is home** (`/spark`: where you start something new and where the sample data lives; there is no Home or Explore item). It is the first nav row: a 24px ink circle with a plus (`shadow-control-primary`, grows 5% on hover) + "New Spark" in 14/500 (a chat is a Spark). Like Claude's "New chat" it's an action, so it never wears the selected fill, only the hover one. Then **Projects** (folder icon), **Pinned** (pin icon, members only) and **Recent** (your recent Sparks, text only, truncated); for a visitor or a new account, Projects and Recent each show one muted line instead ("Projects keep related Sparks and files together.", "Your Sparks show up here as you ask."); then **Workspace** (`type-key`): Data sources, Connections, API. Your chats come before settings-like places, as in Claude and ChatGPT. Each group title is a button with a 16px chevron, in the title's color at full strength (ink on hover), that folds the group away (kept on the device). Rows: 16px line icon + 13/500 sans, h32 px10, 6px corners in the tool, `leading-normal` so truncated labels keep their descenders; hover and current: `--accent` fill. Everything under New Spark scrolls as one. Foot, under a hairline: the account row for a member (its menu holds Appearance); for a visitor, one muted line and an outline "Sign up free"; last, the concept line in `type-label`. **Collapse** to a 56px **rail**: the same destinations as 36px ink icon squares (`--accent` fill on hover and when current) with their names in tooltips (right), the New Spark square with an `--edge` outline, **Projects** (folder) and **Recent Sparks** (history) icons that open their lists to the right in a 280px menu (pinned first; the empty line when there are none), and the avatar at the foot. **Resize** by dragging its right edge (a resize handle): 200–520; drag it most of the way in and it collapses, drag the rail out and it opens; double-click resets to 240. **Over the page:** the nav pushes the page until the conversation (plus any right pane) is at its minimum; wider than that it goes over the page with `--shadow-float`. Click or tab into the page and it steps back to the width that fits; click or tab into the nav and it comes back out. **From 640 to 1023** the nav is always the rail (no resize; there isn't room for the full nav), so it never disappears; the mark at its top opens the full nav in a 280px sheet from the left, over the page. **Phones (under 640)** have no rail: the same sheet opens from the top bar's menu button. |
| **Top bar** **(derived)** | Over the page column on every screen, h56, paper bg, 1px ink bottom rule. Plan and account things only: on the right, a ghost `sm` "Pricing" link, the credit bar, and for a visitor a ghost "Sign in" (from 768) and an ink `sm` "Sign up free" (from 640). Left is empty from 640 up, where the side nav or its rail is always there (pages keep their own headers below); on phones it holds the menu button and the logo. The ChatGPT / Claude pattern: "Get Plus" / "Free plan · Upgrade" up top, chats in the side nav. |
| **Resize handle** **(derived)** | A pane's resize edge. 8px hit area centred on the pane's 1px rule, `col-resize` cursor; on hover, focus or drag a 3px ink bar shows. A `separator` with its width as the value: arrow keys move it 16px (Shift 64), Home and End go to the limits; double-click resets. Used on the side nav's right edge and on each right pane's left edge (Sources in an example, Community on the home). |
| **Page shell** **(derived)** | The frame for the app's own pages (Billing, Data sources, Connections, API): max 1040, a `type-label` line (the workspace, or "Spark · no account yet"), a `type-heading-xl` title, an optional lede and actions on the right; then settings sections (1px ink rule, 240px label column). A visitor gets a "needs an account" section with Sign up free and "Show a signed-in account". |
| **Data sources page** **(derived)** | `/spark/data`. Actions: outline "Connect a source", ink "Upload files". **Storage:** the meter against the plan's storage. **Your sources:** a table of Source (name linking to its project, file-mix bar, "Updated"), Files (from 640), Size, From (from 768), Status (success "Indexed" or warning "Indexing · 64%", just the percentage on phones). **From Graphon:** curated public datasets (US case law), using none of your storage. |
| **Connections page** **(derived)** | `/spark/connections`. Tag chips: All, Connected (members), Files and storage, Apps, Public web. Each group is a section with a two-column grid of cards: a 40px ink-edged tile with two letters (no borrowed logos), the name, an outline **Concept** tag when Graphon's docs don't describe it, one line; under a rule, "Connected · feeds Turbine service" with a success check, or a note and an outline Connect. Files and storage (Amazon S3 with the CLI, upload, the S3-compatible API) are real; apps (Drive, Dropbox, OneDrive, Box, Zoom) and the web (a YouTube channel, a website) are concepts. |
| **API page** **(derived)** | `/spark/api`. Lede: every call spends the same credits as the app. **API keys:** a table (name, masked key "•••• 3f9a", role, created, last used), ink "Create key", and a note that workspace keys, roles and webhooks come with Team. **Connect an agent:** cards for the plugin, the MCP server and the CLI, each with a plan tag and, where there is one, a copy line (Instrument Sans in a 1px box with a copy button; no mono). **Endpoints:** the base URL as a copy line and the four APIs with doc links. **Usage:** the credits meter and a link to Billing. |
| **Tag chips** | A single-choice filter row over a gallery (All, Operations, Finance…). h32, px12, 13/500 sans, square, 1px `--input` edge, ink edge on hover, ink fill + paper text when chosen. Optional count in `type-label` at 60%. 6px apart, one line that scrolls sideways (no wrapping, no scrollbar). Built on Radix ToggleGroup, so arrow keys move between chips. Only chips with something behind them are shown. |
| **Spark logo** | Supplied artwork in `public/brand/spark/` (mark, wordmark, lockup), drawn inline in `currentColor` (ink on light, paper on dark). Used the way Claude uses its logo. **Wordmark** (`SparkLogo` / `SparkWordmark`) alone in the top-left corner and the phone top bar: sized by cap height, 15px; its box is cropped to the baseline and the p's descender overflows, so it centers optically with the row. **Mark** (`SparkMark`) everywhere else: 24px beside the home heading; 16px at the start of the latest answer's footer; 16px turning slowly beside "Reading N files…" (`spark-thinking`, still under reduced motion); 20px at the top of the collapsed rail, swapping to the open-nav icon on hover; the tab icon for `/spark` (`src/app/spark/icon.svg`, ink or paper by the OS theme). Never mark + wordmark together in the app. "by Graphon Labs" (`by`) only where the product is introduced; the nav footer says "Spark by Graphon Labs". Graphon Labs is to Spark what Anthropic is to Claude; the Graphon Labs lockup stays on the marketing site, unchanged. `src/components/brand/spark-logo.tsx`. |
| **Appearance** **(derived)** | Light, Dark or Match system (the default), a radio group under "Appearance" in the account menu. Stored on the device (`spark.theme`), applied before the first paint so dark never flashes paper. Spark only; the marketing pages stay on paper. |
| **Composer** (prompt box) | `src/components/ui/composer.tsx`. Like ChatGPT, Claude and Perplexity (decided Dec 8, 2026): a raised box, `--control` fill, 1px `--edge` (`--input` while focused), `--shadow-float`, 12px corners (`rounded-xl`). The text on top (16px, grows with what you type up to ~10 lines; Enter sends, Shift+Enter is a new line), then a toolbar row: the cost in `type-label` ("1 credit") and a 32px round ink send button on the right, quiet (`--muted` fill) until there's text. Anything that changes as you type goes in a centred `type-label` line under the box. Placeholder: "Describe what you're looking for" on the home, "Keep working with Bakery Line" in an example. On the home it sits right under the greeting, under the **Connect buttons**; in a conversation it's pinned to the bottom. |
| **Connect buttons** **(derived)** | `src/components/spark/connect-kinds.tsx`, data in `connectKinds` (`src/lib/workspace.ts`). A row of outline `sm` buttons over the home's prompt box, one per kind of data, each a 16px icon + name: Photo library, Video library, Spreadsheets, Documents, Asset library. Each opens a menu: `type-key` title ("Connect a video library"), where that kind lives (YouTube channel, Vimeo, Frame.io, Zoom recordings…), a rule, Upload, and a `type-label` note ("Connectors are a concept." / for a visitor "Free account needed to connect."). A member goes on to Connections (Upload to Data sources); a visitor to sign-up. Wraps from 640; on phones the row scrolls sideways edge to edge. |
| **Example card** | A sample dataset: a sandbox of real files to try Spark on, and an idea of what to do with your own (not a community feed). `--card` bg, 1px `--border` (gray edge on hover). A 16:9 painted cover on top (`public/examples/<slug>.jpg`, made with Higgsfield in the illustration pastels, no text or logos), then the **file-mix bar** (6px, one segment per file type sized by its share, file-type tones, 1px gaps), then: `type-key` (field) and `type-label` file count on one row, `type-heading-md` title, the first question to try in quotes (`type-body-sm` muted), file-type chips, and a footer row under a hairline: "Free to try · no account" in `type-label` on the left, an always-visible "Try it →" (14/500, the arrow nudges on hover) on the right. `compact` (in the right pane): no file chips (the file-mix bar shows the mix). |
| **Example cover + file-mix bar** | Each sample dataset has a painted 16:9 cover in `public/examples/<slug>.jpg`: gouache texture in the illustration pastels on paper, no text, logos or real footage (made with Higgsfield, GPT Image 2.6; `coverSrc(slug)` in `src/lib/spark-examples.ts`). Under it, the file-mix bar: 6px tall, one segment per file type sized by its share of the files, in the file-type tones, 1px gaps. Emails draw the bar as a one-row table under the image. |
| **Answer** | Question: `type-key` "Your question" + `type-heading-md`. Answer: `type-body` with a 2px ink rule on the left; sources are 18px numbered squares inline, repeated below as citation chips ("1 · Tunnel oven manual · p. 87"); a `type-label` line states the cost and how many sources across which file types. Suggested next questions are outline `sm` buttons that grow in height to fit a wrapped question, under a `type-key` "Follow up". At 0 credits they give way to a boxed destructive banner, "Add credits to keep going", that names the recommended option with its price and carries the view's brand button (the page banner above already says what is paused and what is safe). |
| **Spark home** **(derived)** | `/spark`. Three columns: side nav, the question, the right pane (Mindtrip pattern). From 1024 up the app is exactly one screen tall: the top bar and the usage banner on top, then the middle column and the right pane, each scrolling on its own, so the pane always fits under the banner. Middle, centred in 680px: the Spark mark + `type-heading-lg` greeting ("Good afternoon, Maya"; a visitor gets "What are you working on?"), no pitch line under it (only a new account gets one muted line, "Your workspace is ready…"; Spark isn't pitched as remembering things or as question-and-answer), then the Connect buttons and the prompt box (placeholder "Describe what you're looking for") (see Composer). No starter questions above it (removed Dec 8). **Right pane** (46% of the width, max 720, `--card`, 1px ink left rule, scrolls on its own): at rest, "Try it on sample data" with a muted line ("Real files to play with, and ideas for your own. Free, no account."), tag chips and compact example cards (two columns from 1280), then "Get started" (three rows: try a sample dataset, build from a link, bring your own files). **It follows the composer:** from two characters typed it turns into the matches ("2 examples match 'margin'" + Clear), ranked by words in the title and field first, then the questions and file names; a pasted link adds a "Build a dataset from this" info banner (concept). Enter opens the top match. A 32px button at the pane's top right hides it; "Show sample data" (outline `sm`) at the top of the middle column, or typing, brings it back. **Below 1024** the pane's content follows the composer in the page. `/spark/explore` is the same gallery full width (up to four columns, full cards). |
| **Sign-up** **(derived)** | `/signup` (Perplexity pattern; Mobbin refs on /notes). Full screen on the tool surface with `.glow`: the wordmark top left, a close X top right (back to /spark), a concept footer. One step at a time in a 620px column (720 for Welcome), each fading up 8px (none under reduced motion); the step title takes focus. **Account**: the mark, `type-heading-xl` "Create your Spark account", "Free to start. No card needed.", three outline `lg` buttons (Google, Microsoft, email; placeholders that collect nothing), a concept line, "Already have an account? Sign in" (`?mode=signin` swaps the copy and goes to a returning account). **Welcome**: `type-key` "Welcome to Spark", "One answer from all your files", two quiet cards (one small row of file chips, a `type-heading-sm` title, one short muted line; no box inside a box), Get started. **Three questions**: your work (option chips that map to sample-data fields), what you want Spark to do (option cards + a "Something else…" field), where your files live (option chips with two-letter tiles). Answered questions stack above, faded to 55%: the question on the left, the answer in a right-aligned `--accent` bubble; clicking one goes back to it. Footer: ghost Back, ink `lg` Next ("Skip" while nothing is chosen) with a ⌘↵ hint; ⌘↵ / Ctrl↵ works anywhere. **Plan** (its own screen, no stack): Monthly / Yearly, a choice list of Free / Personal / Team (Business too if picked on /pricing) with price asides; the plan the answers point to gets a brand "Suggested" tag and a one-line reason beside the mark (team → Team; build or research → Personal; else Free). A plan picked on /pricing comes preselected. Paid plans go to **Check out**: a summary card and "Continue to checkout (Stripe)", a placeholder that charges nothing. Then "Setting up your workspace…" with the turning mark, and `/spark?demo=new-<plan>`: a Claude-style greeting ("Good afternoon, Maya") beside the mark, sample data from the chosen fields first ("Sample data for finance and operations"), starter questions from those fields, and an empty nav ("show up here as you work"). Answers stay in this browser (`spark.profile`). |
| **Sources pane** **(derived)** | The right pane inside an example (same width rules as the home pane, 42%, max 600). Header: `type-heading-md` "Sources" + a `type-label` status that follows the conversation ("38 files · the last answer cites 5", "Reading 2 files…"). Then a preview of the focused file at the cited place: a tone-filled 16:9 frame with a play or audio mark and the timestamp in an ink tag for video and audio, a grid with the cited row outlined for data, ruled lines with the cited ones in the tone for documents; a caption row with the file name and the place. Then the file list: name, file-type chip and size; cited files carry their citation number in a 20px ink-edged square and come first; the focused one has the accent fill and the 2px ink left rule; while an answer is being worked out the files being read show "reading" and the rest dim to 45%. Then "and 33 more in this dataset", an outline "Use your own files" (a visitor's note: "Needs a free account, so your files are saved"; a member's: "Try the same with your files · 100 GB storage on Personal"), and "More from the community" (two compact cards). While an answer is being read the last answer's numbers are hidden. **Behaviour:** a new answer takes ~1.4s ("Reading N files…" in the chat and the pane), then the pane focuses its first citation; clicking any citation in the chat focuses that file. **Below 1024:** a Chat / Sources segmented control in the sticky header switches the whole view; both views keep the back link and the title. |
| **Citation chip** | Label 12, 1px `--border`, px8 py4, 8px tone square by file type. As a file-type tag: `▪ video`. Under an answer: number, file name, place, e.g. `▪ 3 · Line 2 operator training · 31:20`. |
| **Nav** | h60, sticky, paper (blurred paper once scrolled). Logo lockup 32px high. Links 14/400. Right side: outline "Book a demo" + ink "Try Spark" (the live site has outline "Try now" + ink "Book a demo"; self-serve flips the emphasis). |
| **Marketing section** | 1px ink rule on top, 32px above the content and 96px below. A 240px label column (`type-label`, numbered "02 · Top-ups", optional outline tag such as "Proposed") and a content column that opens with a `type-display-lg` headline. `wide` stacks the label above for full-width content (plan cards). |
| **Email** **(derived)** | Marketing look, simple HTML: tables and inline styles only, values from `src/lib/email-tokens.ts` (a literal mirror of the light tokens; emails are always light). 600px column on paper, 1px ink edge, the 6px cyan stripe on top. Fonts load from Google Fonts with fallbacks (Helvetica/Arial, Georgia). **Every email, in this order:** header (logo, small tag "Spark · Personal plan"); the line "Hi Maya, thanks for trying **Spark by Graphon**." ("using" once they pay: receipts and Team emails, so a paying customer isn't thanked for a trial); the usage box (`--card`, ink edge: key and reset date, Used and Left in 32px sans 600, "400 of 500 credits", the 8px bar with the meter colours and cyan for unused top-up credits, one sentence on pace); the message (caps kicker such as "80% used · Dec 18", a Fraunces 34 headline with the site's axes (`"SOFT" 100, "WONK" 1, "opsz" 144`), the email hero being the one product place display type is allowed, body 16/25, an optional boxed callout); one button (brand for the main action, at most one per email) and at most one text link; "From the community" (19px sans 600, the `type-heading-md` size), three equal-height example cards (cover, file-mix bar, text) with "Made with N credits" aligned along the bottom and one line that sets the reader's balance against those costs ("your 100 credits left would make Bakery Line (42 credits) twice"); a feedback row ("How is Spark so far?" + "Give feedback →"); the footer at 12px (why you got it, what you can turn off, the site's closing line, "Concept for Graphon's review"). Phones (≤520px): 20px side padding, 28px headline, columns stack with 12px between them and none after the last. **Usage emails go out at every 20%.** 20/40/60% can be turned off; 80%, 100% and receipts can't. Team: admins get usage emails (80% adds who used what); members are only emailed when they are stopped, once, saying the admins know. Links open the app in the matching state (`/spark?demo=p80&credits=topup`). |
| **Billing page** **(derived)** | `/spark/billing`, in the app shell. Title block (`type-label` workspace, `type-heading-xl` "Billing and plan"), then six settings sections, each a 1px ink rule with a 240px label column (`type-heading-md` title, `type-body-sm` muted line) beside the content on wide screens, stacked on phones. **Plan:** name in `type-heading-lg` + outline interval tag, key/value rows (Price, Includes, Renews); when the advice says the next plan costs less, a brand boxed banner with the sum and an ink "Upgrade to Team" button, otherwise an outline "Change plan"; plus a "Compare plans" text link. **This period:** credits left in `type-stat` (meter colours), the credits meter with the projection, the storage meter, an outline "Top up". **Usage history:** six bars (five months + this one): ink up to the plan's monthly credits, cyan paint above it for top-up credits, this month's remaining pace as a dashed outline; a dashed ink line at the plan's credits, labelled in `type-label`; month and count under each bar; a `type-label` legend. **Auto top-up:** switch with a sentence, then (when on) Pack and Monthly limit selects and a boxed banner "What happens" naming the charge, the card and the ceiling. **Payment:** card on file, billing email, tax ID as rows; "Manage in Stripe" outline (disabled in the concept). **Invoices:** table (date, description, amount, status; status hidden on phones), newest first, this session's purchases on top. No brand button of its own: the page banner carries it from 80%. A visitor sees "No plan yet" with Sign up free. |
| **Account menu** | The account row at the foot of the side nav (32px ink circle with initials, name, plan in `type-label`). Opens upwards. Menu: name and plan as the label, "Billing and plan", "Give feedback", a rule, "See the emails". |
| **Inbox preview** **(derived)** | `/emails/inbox`. Shows the emails as a customer meets them, in a Gmail-style client inside a browser window, built only from stage tokens (no Graphon type, colour or squareness inside the window). Window: 12px corners, stage shadow, a tab strip with window buttons and one tab, an address bar. App: header (menu, Gmail logo + "Gmail", search pill, icons, avatar), folders with a Compose pill and a selected Inbox with its unread count, the list on a white panel (toolbar, Primary / Promotions / Social tabs, 40px rows: checkbox, star, sender, subject - preheader, date; unread bold on white, read on canvas). Opening a row shows the message: toolbar, subject + "Inbox" chip, sender row (avatar, name, address, date, "to me"), the email itself in an iframe at full width, Reply and Forward pills. Phones: the Gmail app layout (search field with avatar, rows with a letter avatar and three lines, a Compose button bottom right). Two inboxes: Maya (owner: her Personal usage emails, the out-of-credits email and the top-up receipt, plus the Northside Ops admin email, among ordinary mail) and Sam (member). The upgrade receipt belongs to the heavy-use story (Personal → Team), so it is only on `/emails`. Gmail's own logo (`public/third-party/gmail-logo.svg`, a third-party asset, so its colours live in the file, not in tokens) in the header and the tab; the address bar stays mail.example.com. A trademark line sits under the window. |
| **Footer** | Sans 13 links in 4 columns, `type-key` heads at 60% opacity, closing line "nothing here is ever lost (except our keys)". Concept builds add: "Concept by Chris Daltas. Not an official Graphon page." |

## 6. Language
- Unit is **credits** in UI. Explain once: "1 credit = 1 query."
- A visitor with no account gets **free questions** (5), not credits. Saved answers on an example are free; each new question uses one.
- Plans: Free, Personal, Team, Business, Enterprise. Intervals: Monthly, Yearly ("2 months free").
- Buttons say what happens: "Add 1,000 credits", "Upgrade to Team", "Continue to checkout".
- No AGI talk in product. Lead with what the user can do in the next five minutes.

## 7. Code map
| Thing | File |
|---|---|
| Tokens, utilities (`bg-paint`, `type-label`, `type-key`, `wrap`, `paint-top`), the tool surface | `src/app/globals.css` |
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
| Living reference | `src/app/design-system/page.tsx` → `/design-system` |

Adding a shadcn component: `npx shadcn@latest add <name>`, then restyle it to this spec (`rounded-*` steps so it is square on paper and 6px in the tool, `border-edge` outlines, no shadow, ink focus) and add it to `/design-system` before using it.

## 8. Assets
- Logos: `public/brand/graphon-lockup-black.svg`, `graphon-lockup-white.svg` (from the live site; Graphon's property, used for a concept presented to Graphon).
- Icons: lucide-react, 16px, lucide's default 2px stroke, `currentColor` (decided Dec 8, 2026: 1.5 read too thin at 16px). Nav and rail icons are ink, not muted. The email client stage keeps its own thinner strokes, as a mail app's.
- Painted illustrations are Graphon's; reference them, don't redraw them. Use flat tone blocks as placeholders.
