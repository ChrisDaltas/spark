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

## 1. Principles (what makes it look like Graphon)

1. **Paper and ink.** Warm off-white ground `#F2F0EB`, near-black ink `#111`. No pure white pages, no grey UI chrome.
2. **Square.** Radius is 0 everywhere: buttons, inputs, cards, menus, tags, meters, switches, checkboxes. Only avatars, status dots and radio buttons are round (a square radio reads as a checkbox).
3. **One saturated color.** Cyan means "remembered" on the site. In product it marks the single recommended action, the featured plan, hover, and progress. Never decoration.
4. **Rules, not shadows.** Structure comes from 1px hairlines. The only shadows are the hard offset on a featured card (`6px 6px 0 ink`) and a soft drop on floating menus.
5. **Three voices.** Fraunces speaks (titles, prices, big numbers). Instrument Sans works (body, controls). DM Mono labels (captions, keys, units, table heads, metadata).
6. **Hover turns cyan.** Any ink button fills with the cyan paint on hover; text links underline with a 3px offset.
7. **Plain, confident copy.** Short sentences, concrete numbers, a little dry wit in empty moments ("Curiosity, uncapped").

## 2. Color

### Core (from the site)
| Token (code) | Paper token | Light | Dark | Use |
|---|---|---|---|---|
| `--background` | `--color-background` | `#F2F0EB` | `#0D0D0C` | Page ground (site `--paper`) |
| `--foreground` | `--color-foreground` | `#111111` | `#EEECE6` | Text, rules (site `--ink`) |
| `--card` | `--color-card` | `#F7F6F2` | `#161614` | Raised surface (pricing cards) |
| `--popover` | — | `#F2F0EB` | `#0D0D0C` | Menus, dialogs: paper with 1px ink border |
| `--muted` / `--secondary` | `--color-muted` | `#EAE7E0` | `#1F1F1D` | Sunken surface, meter track |
| `--accent` | — | `#E6E3DC` | `#262624` | Row / menu-item hover |
| `--muted-foreground` | `--color-muted-foreground` | `#6B6862` | `#8D8A83` | Secondary text, mono labels |
| `--subtle-foreground` | `--color-subtle-foreground` | `#8D8A83` | `#6B6862` | Tertiary text, placeholder |
| `--border` | `--color-border` | `#DCD9D2` | `#262624` | Hairlines (site `--faint`) |
| `--input` | `--color-input` | `#BDB9B0` | `#3A3936` | Control borders |
| `--ring` | — | `#111111` | `#EEECE6` | Focus ring (2px, offset 2px) |
| `--primary` | `--color-primary` | `#111111` | `#EEECE6` | Primary button fill |
| `--primary-foreground` | `--color-primary-foreground` | `#F2F0EB` | `#0D0D0C` | Text on primary |
| `--brand` | `--color-brand` | `#08C6CA` | `#08C6CA` | Cyan, flat |
| `--brand-strong` | `--color-brand-strong` | `#0E9AA0` | `#3FD5D9` | Checks, cyan text on paper |
| `--brand-foreground` | `--color-brand-foreground` | `#111111` | `#111111` | Text on cyan |
| `--pen` | `--color-pen` | `#2A3FB8` | `#9AAEFF` | Annotation / info (site token) |
| `--dark` | `--color-dark` | `#1A1917` | `#1A1917` | Inverted blocks on a light page (site `--dark`). Not the dark-mode ground. |

### Cyan paint (the signature surface)
```css
--brand-paint:
  repeating-linear-gradient(176deg, rgba(255,255,255,.13) 0 1px, transparent 1px 3px, rgba(0,60,66,.07) 3px 4px, transparent 4px 6px),
  linear-gradient(100deg, #00ECF0 0%, #0BD3D8 38%, #10B4BB 72%, #16A0A8 100%);
```
Always paired with a 1px ink edge (`box-shadow: inset 0 0 0 1px var(--foreground)`) and `#111` text. Utility: `.bg-paint`.

### File-type tones (chalky; never for status)
| Token | Hex | Means |
|---|---|---|
| `--tone-video` | `#D98C78` | video |
| `--tone-audio` | `#D4B160` | audio |
| `--tone-pdf` | `#9DB8C9` | pdf |
| `--tone-text` | `#9FB096` | txt, md |
| `--tone-data` | `#B3A5C4` | json, xlsx, csv |

Charts use these five in this order (`--chart-1` … `--chart-5`).

### Status **(derived)**
| Token | Hex | Use |
|---|---|---|
| `--success` | `#456E50` | Payment confirmed, top-up applied. Safe as text (5.1:1 on paper). |
| `--warning` | `#B98A1F` | 80% used. Bars, borders and icons only (2.7:1: never text). |
| `--warning-strong` | `#8A6410` | Warning as text (4.7:1). |
| `--destructive` | `#B4483A` | 100% used, failed payment, form errors (the site's own error color; 4.7:1). |
| `--pen` | `#2A3FB8` | Neutral info (borrowed from Core). |

Usage meter: fill is ink below 80%, `--warning` 80–99%, `--destructive` at 100%. The count turns `--warning-strong` / `--destructive` with it. Cyan paint is reserved for credit just added (the "topped up" segment).

## 3. Typography

| Role | Font | Size / line | Weight | Tracking | Notes |
|---|---|---|---|---|---|
| Page title | Fraunces | 64–104 / 0.92 | 400 | -0.0175em | ends with a period on the site ("Pricing.") |
| H2 | Fraunces | 36–56 / 1.0 | 400 | -0.012em | |
| H3 / card title | Fraunces | 26 / 1.15 | 400 | -0.01em | |
| Big number / price | Fraunces | 44 / 1.0 | 400 | -0.01em | tabular-nums |
| Lede | Instrument Sans | 19 / 1.5 | 400 | 0 | |
| Body | Instrument Sans | 16 / 1.55 | 400 | 0 | |
| UI / button | Instrument Sans | 14 / 1.0 | 500 | 0 | |
| List item | Instrument Sans | 15 / 1.45 | 400 (limits 500) | 0 | |
| Label / caption | DM Mono | 11 / 1.6 | 400 | 0.02em | `--muted-foreground`, sentence case |
| Key (footer, table head) | DM Mono | 11 / 1.6 | 400 | 0.08em | UPPERCASE |
| Large CTA | Fraunces | 17 / 1.2 | 400 | 0 | 44px buttons in hero/footer |

Sizes 13, 15 and 17 are component-internal (small buttons, list items, display buttons) and have no named token; 34 (`--text-2xl` in Paper) is the small-screen H2.

Fraunces always uses `font-variation-settings: "SOFT" 100, "WONK" 1, "opsz" 144` and weight 400. Never bold a serif; contrast comes from size.

## 4. Space, layout, shape
- Spacing scale: 4, 8, 12, 16, 24, 32, 56, 96. Gutter 32 (20 under 600px). Content wrap 1280.
- Breakpoints: 640, 900, 1100.
- Radius: 0. Borders: 1px `--border` default, 1px `--foreground` for emphasis, 1.5px `--foreground` for featured, 1px dashed `--muted-foreground` for "lesser / optional" (the Free plan row).
- Shadows: `--shadow-featured: 6px 6px 0 var(--foreground)`; `--shadow-float: 0 18px 40px rgba(17,17,17,.10)`.
- Section rhythm: a 1px ink rule on top, a 240px label column + content column on wide screens.

## 5. Components

| Component | Spec |
|---|---|
| **Button** | h40, px16, 14/500 sans, square, 1px ink border. `default` ink fill / paper text. `outline` transparent / ink text. `brand` cyan paint / `#111` text / ink edge (one per view). `secondary` muted fill. `ghost` no border, accent fill on hover. `link` underlined text. `destructive` `--destructive` fill. Sizes: `sm` h32 px12 13px, `lg` h44 px20 15px, `display` h44 px20 Fraunces 17 (hero and footer CTAs). Hover on default and outline: cyan paint, `#111` text. Disabled: 45% opacity. |
| **Segmented toggle** | Inline-flex, 1px ink border, items h38 px18 14/500. Selected: ink fill, paper text. Optional mono badge on cyan paint ("2 months free"). |
| **Tag / badge** | 12/500 sans, px10 py4, square. `brand`: cyan paint + ink edge ("Most popular"). `default`: ink fill. `secondary`: muted fill. `outline`: 1px `--border`, DM Mono 11 muted. `success` / `warning` / `destructive`: 1px status border, status text (warning text uses `--warning-strong`). `tone`: no border, tone color at 32% on paper, DM Mono 11 ink, 6px tone square. |
| **Input / select / textarea** | h40, px12, 15px sans, paper bg, 1px `--input`, square. Focus: border ink, no glow. Error: border `--destructive` + 12.5px message. Label above: DM Mono 11 muted. |
| **Card** | `--card` bg, 1px `--border`, padding 24–28. Title Fraunces 26. `featured`: 1.5px ink + hard shadow. `dashed`: transparent bg, 1px dashed muted. |
| **Plan card** | Card + name (icon 20 + Fraunces 26) + price (Fraunces 44 + "per month" 14 muted) + full-width button + limits list (15/500, 16px line icons) + features list (15/400, check in `--brand-strong`). Lists separated by 1px `--border` with 20px padding. |
| **Meter** **(derived)** | Track h8 `--muted`, fill square. Label row above: mono key left, "480 / 500" tabular right. Ticks at 50 / 80 optional. |
| **Alert / banner** **(derived)** | Paper bg, 1px ink border, 4px left bar in status color (cyan paint for promo). Title 15/600 sans, body 14 muted, one primary action + optional text link. 50% uses `info` (pen) and is dismissible; 80% (`warning`) and 100% (`destructive`) persist. The 100% banner may carry the view's one brand button. |
| **Table** | Header DM Mono 11 uppercase 0.08em, 1px ink bottom rule. Rows 1px `--border`, 12×14 padding, numbers tabular and right-aligned. |
| **Menu / popover / dialog** | Paper bg, 1px ink border, a 6px stripe on top (cyan paint between two 1px ink lines, as on the site's nav menus), `--shadow-float`. Item hover: `--accent` fill. Dialog: max-width 512, padding 28. |
| **Tabs** | Underline style: 14/500, 2px ink underline on the active tab, 1px `--border` baseline. |
| **Switch / checkbox / radio** | Switch and checkbox are square; radio stays round. 1px ink border, checked = ink fill with paper mark. Switch track h20 w36, thumb 14 square. |
| **Citation chip** | Mono 11, 1px `--border`, 8px tone square by file type, e.g. `▪ video 01:42:10`. |
| **Nav** | h60, sticky, paper (blurred paper once scrolled). Logo lockup 32px high. Links 14/400. Right side: outline "Try now" + ink "Book a demo". |
| **Footer** | DM Mono 13 links in 4 columns, uppercase mono keys at 60% opacity, closing line "nothing here is ever lost (except our keys)". Concept builds add: "Concept by Chris Daltas. Not an official Graphon page." |

## 6. Language
- Unit is **credits** in UI. Explain once: "1 credit = 1 query."
- Plans: Free, Personal, Team, Business, Enterprise. Intervals: Monthly, Yearly ("2 months free").
- Buttons say what happens: "Add 1,000 credits", "Upgrade to Team", "Continue to checkout".
- No AGI talk in product. Lead with what the user can do in the next five minutes.

## 7. Code map
| Thing | File |
|---|---|
| Tokens, utilities (`bg-paint`, `label-mono`, `key-mono`, `wrap`, `paint-top`) | `src/app/globals.css` |
| Fonts | `src/app/layout.tsx` (next/font: Fraunces with SOFT/WONK/opsz axes, Instrument Sans, DM Mono) |
| shadcn primitives, restyled | `src/components/ui/*` |
| Added primitives | `ui/segmented.tsx` (Monthly/Yearly), `ui/meter.tsx` (usage), `ui/file-chip.tsx` (citations) |
| Plan card + parts | `src/components/plan-card.tsx`, data in `src/lib/plans.ts` |
| Logo | `src/components/brand/logo.tsx` |
| Living reference | `src/app/design-system/page.tsx` → `/design-system` |

Adding a shadcn component: `npx shadcn@latest add <name>`, then restyle it to this spec (square, no shadow, ink focus) and add it to `/design-system` before using it.

## 8. Assets
- Logos: `public/brand/graphon-lockup-black.svg`, `graphon-lockup-white.svg` (from the live site; Graphon's property, used for a concept presented to Graphon).
- Icons: lucide-react, 16px, stroke 1.5, `currentColor`.
- Painted illustrations are Graphon's; reference them, don't redraw them. Use flat tone blocks as placeholders.
