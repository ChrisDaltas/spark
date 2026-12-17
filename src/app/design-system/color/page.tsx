import type { Metadata } from "next"
import { Activity, Bike, Images, Mail, Sheet, Watch } from "lucide-react"
import { DsPage, DsSection, Rules, Spec, Specimen } from "@/components/design-system/kit"
import { BrandRamp, HueRamps, NeutralRamp } from "@/components/design-system/ramps"
import { Contrast, TokenStep } from "@/components/design-system/tokens"
import { Badge } from "@/components/ui/badge"
import { FileChip } from "@/components/ui/file-chip"
import { hueSolid, IconTile, type Hue } from "@/components/ui/icon-tile"

export const metadata: Metadata = { title: "Colors" }

type Token = { name: string; token: string; cls: string; use: string }

const groups: { id: string; title: string; note: string; tokens: Token[] }[] = [
  {
    id: "grounds",
    title: "Grounds",
    note: "Spark is a gray shell around a white canvas. The shell (the page around it and the side nav) is gray-100 in light and black in dark; the canvas, cards and fields are white, gray-950 in dark, where menus and dialogs float one step up. Muted and accent are the two quiet fills on the canvas.",
    tokens: [
      { name: "Background", token: "--background", cls: "bg-background", use: "The shell: the page around the canvas" },
      { name: "Sidebar", token: "--sidebar", cls: "bg-sidebar", use: "The side nav, on the shell" },
      { name: "Card", token: "--card", cls: "bg-card", use: "The canvas, cards, panels, the top bar" },
      { name: "Popover", token: "--popover", cls: "bg-popover", use: "Menus, dialogs, sheets" },
      { name: "Control", token: "--control", cls: "bg-control", use: "Outline buttons, the segmented strip" },
      { name: "Field fill", token: "--field-fill", cls: "bg-field-fill", use: "Inputs, selects, filter chips, check boxes" },
      { name: "Muted", token: "--muted", cls: "bg-muted", use: "Skeletons, meter tracks, quiet tags, row hover" },
      { name: "Accent", token: "--accent", cls: "bg-accent", use: "Hover and selected rows, nav hover" },
    ],
  },
  {
    id: "ink",
    title: "Ink",
    note: "Text is one of these, never any other color. Primary is the ink fill: the default button, the active filter pill, the selected segment.",
    tokens: [
      { name: "Foreground", token: "--foreground", cls: "bg-foreground", use: "Text, icons" },
      { name: "Muted text", token: "--muted-foreground", cls: "bg-muted-foreground", use: "Secondary text, labels, nav items at rest" },
      { name: "Placeholder", token: "--placeholder", cls: "bg-placeholder", use: "Placeholders in fields and the prompt box" },
      { name: "Subtle text", token: "--subtle-foreground", cls: "bg-subtle-foreground", use: "Disabled and decoration only" },
      { name: "Primary", token: "--primary", cls: "bg-primary", use: "The ink button, active pills, selected segments" },
      { name: "Primary hover", token: "--primary-hover", cls: "bg-primary-hover", use: "The ink button, hovered" },
    ],
  },
  {
    id: "lines",
    title: "Lines",
    note: "Four strengths of 1px line, from the hairline around a card to the outline of a field, plus the focus ring. The ring is the brand orange in Spark.",
    tokens: [
      { name: "Border", token: "--border", cls: "bg-border", use: "Hairlines: dividers, card and canvas strokes" },
      { name: "Edge", token: "--edge", cls: "bg-edge", use: "Buttons, menus, dialogs, framed things" },
      { name: "Edge hover", token: "--edge-hover", cls: "bg-edge-hover", use: "A chip or choice row, hovered" },
      { name: "Input", token: "--input", cls: "bg-input", use: "Form fields, check boxes, radios" },
      { name: "Ring", token: "--ring", cls: "bg-ring", use: "The focus outline, a focused field's edge" },
    ],
  },
  {
    id: "brand",
    title: "Brand",
    note: "One brand color, orange, from the Workout tile (orange-500, sampled from it). The solid marks what Spark is: the mark, credit meters, progress. The action is one step deeper (orange-600) so its white label reads at 4.6:1, and it goes on one button per view: the action that matters (upgrade, top up, sign up). Ink stays the default primary. Graphon Labs' aqua (cyan-500) is the brand's alternate, for brand material only (a logo colorway, one sticker): never a button, never in the product.",
    tokens: [
      { name: "Brand", token: "--brand", cls: "bg-brand", use: "The Spark mark, meters, progress" },
      { name: "Brand soft", token: "--brand-soft", cls: "bg-brand-soft", use: "The brand callout's ground, top-up credit in the bar" },
      { name: "Brand action", token: "--brand-action", cls: "bg-brand-action", use: "The one recommended button in a view" },
      { name: "Brand action hover", token: "--brand-action-hover", cls: "bg-brand-action-hover", use: "That button, hovered" },
      { name: "Featured edge", token: "--featured-edge", cls: "bg-featured-edge", use: "The recommended card's edge" },
      { name: "Brand alternate", token: "--brand-alt", cls: "bg-brand-alt", use: "Graphon's aqua, in brand material only: the logo beside Graphon Labs" },
      { name: "On the alternate", token: "--brand-alt-foreground", cls: "bg-brand-alt-foreground", use: "The logo or a label set on aqua (ink)" },
    ],
  },
  {
    id: "status",
    title: "Status",
    note: "A plain traffic light, plus blue for information, in apple.com's fills with a crimson-leaning red. On bars, edges, dots and icons only. Warning is yellow-600 (amber) in light, where Apple's bright yellow would vanish on white, and yellow-500 in dark. Red is red-600 so a white label reads on a delete button.",
    tokens: [
      { name: "Success", token: "--success", cls: "bg-success", use: "Plenty left, paid, connected" },
      { name: "Warning", token: "--warning", cls: "bg-warning", use: "80% used, getting close" },
      { name: "Destructive", token: "--destructive", cls: "bg-destructive", use: "Out of credits, errors" },
      { name: "Info", token: "--info", cls: "bg-info", use: "Neutral notes, tips" },
    ],
  },
  {
    id: "parts",
    title: "Component fills",
    note: "Fills that belong to one part, so the part can look like the GrowAI kit in Spark and like graphon.ai on paper without a line of surface-specific code in the component.",
    tokens: [
      { name: "Composer tray", token: "--composer-tray", cls: "bg-composer-tray", use: "The frame around the prompt box" },
      { name: "Composer field", token: "--composer-field", cls: "bg-composer-field", use: "Where the prompt is typed" },
      { name: "Table head", token: "--table-head", cls: "bg-table-head", use: "The band behind column heads" },
      { name: "Switch track", token: "--switch-track", cls: "bg-switch-track", use: "A switch, off" },
      { name: "Meter track", token: "--meter-track", cls: "bg-meter-track", use: "What is left on a meter" },
      { name: "Meter fill", token: "--meter-fill", cls: "bg-meter-fill", use: "What is used, under 80%" },
      { name: "Meter added", token: "--meter-added", cls: "bg-meter-added", use: "Top-up credit, at the end of the track" },
      { name: "Callout", token: "--callout", cls: "bg-callout", use: "An alert's ground" },
      { name: "Banner", token: "--banner", cls: "bg-banner", use: "The page banner's ground" },
    ],
  },
  {
    id: "files",
    title: "File types",
    note: "One hue per kind of file, in citations, file-mix bars and filters. In Spark they are the accent hues by another name, so a video is the same red everywhere; on paper they are graphon.ai's pastels.",
    tokens: [
      { name: "Video", token: "--tone-video", cls: "bg-tone-video", use: "Video" },
      { name: "Photo", token: "--tone-photo", cls: "bg-tone-photo", use: "Photos" },
      { name: "Audio", token: "--tone-audio", cls: "bg-tone-audio", use: "Audio" },
      { name: "PDF", token: "--tone-pdf", cls: "bg-tone-pdf", use: "PDFs" },
      { name: "Text", token: "--tone-text", cls: "bg-tone-text", use: "Text, notes" },
      { name: "Data", token: "--tone-data", cls: "bg-tone-data", use: "Spreadsheets, exports" },
    ],
  },
]

const themes = ["light", "dark"] as const
// The token tables add a third column: the same token on Graphon Labs' paper surface.
const columns = [
  { label: "Light", theme: "light", surface: "tool" },
  { label: "Dark", theme: "dark", surface: "tool" },
  { label: "Paper", theme: "light", surface: "paper" },
] as const

const hues: { hue: Hue; name: string; use: string }[] = [
  { hue: "red", name: "Red", use: "Video · health" },
  { hue: "orange", name: "Orange", use: "Movement · rides · the brand's solid" },
  { hue: "yellow", name: "Yellow", use: "Audio · warning" },
  { hue: "green", name: "Green", use: "Text · sheets · success" },
  { hue: "cyan", name: "Cyan", use: "Water · Graphon Labs' color" },
  { hue: "blue", name: "Blue", use: "PDFs · watch · info" },
  { hue: "violet", name: "Violet", use: "Data · mail" },
  { hue: "pink", name: "Pink", use: "Photos" },
]
const steps = ["soft", "solid", "strong"] as const
const stepToken = (hue: Hue, step: (typeof steps)[number]) => (step === "solid" ? `--hue-${hue}` : `--hue-${hue}-${step}`)

const series = [62, 48, 80, 36, 54, 28, 70, 44]
const chartFill = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5", "bg-chart-6", "bg-chart-7", "bg-chart-8"]

const rowGrid = "grid grid-cols-[minmax(0,1fr)_repeat(3,minmax(0,148px))] gap-x-4 px-4 lg:grid-cols-[176px_minmax(0,1fr)_repeat(3,148px)]"

/** One token: its name and use, then the same swatch in Spark light, Spark dark and on paper, with the value read from the page. */
function Row({ t }: { t: Token }) {
  return (
    <div className={`${rowGrid} items-center py-2.5`}>
      <div className="grid">
        <span className="type-body-sm font-medium">{t.name}</span>
        <code className="type-label">{t.token}</code>
      </div>
      <span className="hidden type-body-sm text-muted-foreground lg:block">{t.use}</span>
      {columns.map((c) =>
        c.surface === "tool" ? (
          <div key={c.label} className="flex items-center gap-2.5">
            <span data-surface="tool" data-theme={c.theme} className={`size-9 shrink-0 rounded-md border ${t.cls}`} />
            <TokenStep token={t.token} theme={c.theme} surface={c.surface} />
          </div>
        ) : (
          <div key={c.label} className="flex items-center gap-2.5">
            <span data-theme={c.theme} className={`size-9 shrink-0 rounded-md border ${t.cls}`} />
            <TokenStep token={t.token} theme={c.theme} surface={c.surface} />
          </div>
        )
      )}
    </div>
  )
}

const pairs: { name: string; fg: string; bg: string; need: string }[] = [
  { name: "Text on the canvas", fg: "--foreground", bg: "--card", need: "4.5:1" },
  { name: "Text on the shell", fg: "--foreground", bg: "--background", need: "4.5:1" },
  { name: "Muted text on the canvas", fg: "--muted-foreground", bg: "--card", need: "4.5:1" },
  { name: "Muted text on the shell (the nav)", fg: "--muted-foreground", bg: "--background", need: "4.5:1" },
  { name: "Placeholder in a field", fg: "--placeholder", bg: "--field-fill", need: "4.5:1" },
  { name: "Placeholder in the prompt box", fg: "--placeholder", bg: "--composer-field", need: "4.5:1" },
  { name: "Label on the ink button", fg: "--primary-foreground", bg: "--primary", need: "4.5:1" },
  { name: "Label on the brand button", fg: "--brand-action-foreground", bg: "--brand-action", need: "4.5:1" },
  { name: "Logo on orange (app icon)", fg: "--brand-foreground", bg: "--brand", need: "3:1" },
  { name: "Logo on aqua (the alternate)", fg: "--brand-alt-foreground", bg: "--brand-alt", need: "3:1" },
  { name: "Text on a hovered row", fg: "--foreground", bg: "--accent", need: "4.5:1" },
  { name: "Label on a delete button", fg: "--destructive-foreground", bg: "--destructive", need: "4.5:1" },
  { name: "Field outline", fg: "--input", bg: "--card", need: "3:1" },
  { name: "Focus ring", fg: "--ring", bg: "--card", need: "3:1" },
  { name: "Button outline", fg: "--edge", bg: "--card", need: "decorative" },
  { name: "Divider", fg: "--border", bg: "--card", need: "decorative" },
]

export default function ColorPage() {
  return (
    <DsPage
      group="Foundations"
      title="Colors"
      lede="Every color is a named step on a ramp. Tokens point at steps, components use tokens, and no value is written anywhere else. Spark draws on two ramps of its own: gray, apple.com's neutrals, for the shell, the canvas, lines and text, and orange, from the Workout tile, for the brand. Status takes Apple's green, yellow and blue and a crimson-leaning red; eight hue ramps give kinds of things their own color. Everything below is read from the stylesheet as the page loads."
    >
      <DsSection
        id="ramps"
        title="Ramps"
        note="The whole palette. A new color has to be a new step here first, which is what stops near-copies from piling up. Each table says which tokens point at each step, in Spark light, Spark dark and on paper."
      >
        <div className="grid gap-2">
          <h3 className="type-heading-sm">gray · Spark&apos;s neutral</h3>
          <p className="max-w-measure type-body-sm text-muted-foreground">apple.com&apos;s grays. gray-0 (white) is the canvas, 100 the shell, 200 hover and hairlines, 300 edges, 900 ink. Dark mode reads the same ramp from the other end, on a black shell.</p>
        </div>
        <NeutralRamp name="gray" />
        <div className="grid gap-2">
          <h3 className="type-heading-sm">orange · the brand</h3>
          <p className="max-w-measure type-body-sm text-muted-foreground">Built around the Workout tile&apos;s orange (500). 500 is the solid, 600 the brand button, 700 its hover; the light steps are tinted grounds and the deep ones their dark-mode twins.</p>
        </div>
        <BrandRamp />
        <div className="grid gap-2">
          <h3 className="type-heading-sm">Hues</h3>
          <p className="max-w-measure type-body-sm text-muted-foreground">Eight ramps with the same steps, each step with one job. Red, green, yellow and blue are apple.com&apos;s fills (red leans crimson); 600 exists only where a job needs it.</p>
        </div>
        <HueRamps />
        <div className="grid gap-2">
          <h3 className="type-heading-sm">sand · Graphon Labs&apos; paper</h3>
          <p className="max-w-measure type-body-sm text-muted-foreground">The warm neutral of graphon.ai, kept for Graphon Labs&apos; own pages (pricing, emails, the marketing site). Spark never reads it. Paper is sand-100, ink sand-950.</p>
        </div>
        <NeutralRamp name="sand" />
        <Spec
          rows={[
            ["Three layers", "Ramp step (gray-200) → token (--accent) → class (bg-accent). Feature code only ever writes the class."],
            ["Adding a color", "Add the step to the ramp in globals.css, ramps.ts and DESIGN.md, point a token at it, then use the token. The lint check fails on anything else."],
            ["Tints and shadows", "A see-through color is a step at one of nine strengths (5, 10, 15, 20, 30, 40, 50, 60, 90%), never a new value."],
            ["white and black", "gray-0 is white: the canvas, cards, and the label on an orange or red button. black is the shell in dark mode, and scrims and shadows."],
            ["Not on these ramps", "graphon.ai's pastels (chalk), pen blue and cyan paint, and the mail client around an email preview. Named, closed sets for the paper surface. See Paper surface."],
          ]}
        />
      </DsSection>

      {groups.map((g) => (
        <DsSection key={g.id} id={g.id} title={g.title} note={g.note}>
          <div className="divide-y overflow-x-auto rounded-lg border bg-card">
            <div className={`${rowGrid} rounded-t-lg bg-muted`}>
              <span className="flex h-9 items-center type-label">Token</span>
              <span className="hidden h-9 items-center type-label lg:flex">Used for</span>
              {columns.map((c) => (
                <span key={c.label} className="flex h-9 items-center type-label">
                  {c.label}
                </span>
              ))}
            </div>
            {g.tokens.map((t) => (
              <Row key={t.token} t={t} />
            ))}
          </div>
        </DsSection>
      ))}

      <DsSection
        id="accents"
        title="Accent hues"
        note="Eight colors that say what kind of thing this is: a source, a file type, a category, a series in a chart. Each has three jobs. Soft is a tinted ground, solid is a fill or a mark, strong is an icon on the soft ground. The solid is the same step in both themes."
      >
        <div className="overflow-x-auto rounded-lg border bg-card">
          <div className="min-w-215 divide-y">
            <div className="grid grid-cols-[168px_repeat(2,minmax(0,1fr))] gap-x-6 bg-muted px-4">
              <span className="flex h-9 items-center type-label">Hue</span>
              {themes.map((t) => (
                <div key={t} className="grid grid-cols-3 gap-x-3">
                  {steps.map((step) => (
                    <span key={step} className="flex h-9 items-center type-label">
                      {t === "light" ? "Light" : "Dark"} · {step}
                    </span>
                  ))}
                </div>
              ))}
            </div>
            {hues.map(({ hue, name, use }) => (
              <div key={hue} className="grid grid-cols-[168px_repeat(2,minmax(0,1fr))] items-center gap-x-6 px-4 py-2.5">
                <div className="grid">
                  <span className="type-body-sm font-medium">{name}</span>
                  <span className="type-label">{use}</span>
                </div>
                {themes.map((theme) => (
                  <div key={theme} className="grid grid-cols-3 gap-x-3">
                    {steps.map((step) => (
                      <div key={step} className="flex items-center gap-2">
                        <span data-surface="tool" data-theme={theme} className="size-9 shrink-0 rounded-md border" style={{ background: `var(${stepToken(hue, step)})` }} />
                        <TokenStep token={stepToken(hue, step)} theme={theme} />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="type-label">
          Classes: bg-hue-blue · bg-hue-blue-soft · text-hue-blue-strong (icons only). Strong on soft is at least 4:1 in light (yellow is the lowest) and 5:1 in dark (blue); icons need 3:1. Ink on soft is at least 12:1.
        </p>
      </DsSection>

      <DsSection id="in-use" title="Color in use" note="The interface stays gray and ink, with orange on the one thing that matters. Color arrives with content: what you connected, what a result is made of, what a chart is counting.">
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="Sources" note="IconTile: soft ground, strong icon, the name in ink" className="grid gap-3">
            {(
              [
                ["pink", Images, "Photo Library", "86 items"],
                ["red", Activity, "Health", "4.2M records"],
                ["blue", Watch, "Garmin", "312 activities"],
                ["orange", Bike, "Strava", "Soon"],
                ["violet", Mail, "Email", "Soon"],
                ["green", Sheet, "Spreadsheets", "Soon"],
              ] as const
            ).map(([hue, Icon, name, meta]) => (
              <div key={name} className="flex items-center gap-2.5">
                <IconTile hue={hue} size="sm">
                  <Icon />
                </IconTile>
                <span className="flex-1 type-body-sm">{name}</span>
                <span className="type-label">{meta}</span>
              </div>
            ))}
          </Specimen>
          <div className="grid content-start gap-4">
            <Specimen title="A chart" note="bg-chart-1 to bg-chart-8, in this order; neighbors never share a hue family" className="grid gap-3">
              <div className="flex h-32 items-end gap-2">
                {series.map((v, i) => (
                  <span key={i} className={`flex-1 rounded-t-xs ${chartFill[i]}`} style={{ height: `${v}%` }} />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {["Photos", "Rides", "Notes", "Albums", "Exports", "Audio", "Sparks", "Video"].map((l, i) => (
                  <span key={l} className="flex items-center gap-1.5 type-label">
                    <i className={`size-2 rounded-full ${chartFill[i]}`} /> {l}
                  </span>
                ))}
              </div>
            </Specimen>
            <Specimen title="Tags and citations" note="a dot or a square of the hue beside ink text" className="grid gap-3">
              <div className="flex flex-wrap gap-2">
                {hues.map(({ hue, name }) => (
                  <Badge key={hue} variant="tone" style={{ "--tone": `var(--hue-${hue})` } as React.CSSProperties}>
                    {name}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <FileChip kind="video">IMG_4410.mov · 0:42</FileChip>
                <FileChip kind="photo">IMG_2291.heic</FileChip>
                <FileChip kind="pdf">Oven manual · p. 14</FileChip>
                <FileChip kind="data">export.csv</FileChip>
              </div>
            </Specimen>
          </div>
        </div>
        <Specimen title="Sizes of tile" note="24 in rows · 32 in cards and menus · 40 in headers and empty states" className="flex flex-wrap items-end gap-6">
          {hues.map(({ hue }) => (
            <span key={hue} className="flex items-end gap-2">
              <IconTile hue={hue} size="lg"><Images /></IconTile>
              <IconTile hue={hue}><Images /></IconTile>
              <IconTile hue={hue} size="sm"><Images /></IconTile>
              <i className={`size-2 rounded-full ${hueSolid[hue]}`} />
            </span>
          ))}
        </Specimen>
        <Spec
          rows={[
            ["Kind, not state", "A hue says what something is. Whether it is fine, close or stopped is the status colors' job, and only theirs."],
            ["One hue per thing", "A source keeps its hue in the nav, in its page header, in citations and in charts."],
            ["How much", "Tiles, dots, thin bars, chart marks. Never a button, a page ground or a whole card."],
            ["Orange", "The brand's solid is the orange hue's solid. As a hue it still names movement (steps, rides), on tiles and chart marks only. An orange button is always --brand-action, never a hue."],
            ["Cyan", "Graphon Labs' color on the paper surface. In Spark it is only a hue: water."],
          ]}
        />
      </DsSection>

      <DsSection id="contrast" title="Contrast" note="Measured on this page. Text needs 4.5:1, the outline of a control 3:1 (WCAG 2.1 AA). Dividers and button outlines are decoration: the label carries the meaning.">
        <div className="divide-y rounded-lg border bg-card">
          <div className="grid grid-cols-[minmax(0,1fr)_88px_88px_88px] gap-x-4 rounded-t-lg bg-muted px-4">
            {["Pair", "Light", "Dark", "Needs"].map((h) => (
              <span key={h} className="flex h-9 items-center type-label">
                {h}
              </span>
            ))}
          </div>
          {pairs.map((p) => (
            <div key={p.name} className="grid grid-cols-[minmax(0,1fr)_88px_88px_88px] items-center gap-x-4 px-4 py-2.5">
              <div className="grid">
                <span className="type-body-sm font-medium">{p.name}</span>
                <code className="type-label">
                  {p.fg} on {p.bg}
                </code>
              </div>
              {themes.map((theme) => (
                <span key={theme} className="type-body-sm">
                  <Contrast fg={p.fg} bg={p.bg} theme={theme} />
                </span>
              ))}
              <span className="type-label">{p.need}</span>
            </div>
          ))}
        </div>
      </DsSection>

      <DsSection id="rules" title="Using color">
        <Rules
          yes={[
            "Keep text ink or muted. Put status on a bar, an edge or an icon beside it.",
            "Give a kind of thing one hue and keep it everywhere that thing appears.",
            "Use the token classes (bg-card, border-edge, text-muted-foreground), which follow the theme.",
            "Need a color that is not here? Add the step to the ramp first, then a token that points at it.",
          ]}
          no={[
            "Write a hex value, an rgb() or a ramp step (--gray-200) in a component.",
            "Make a new shade with an opacity class (bg-accent/60) or a color-mix in a class name.", // tokens-ok: names the thing not to do
            "Put two orange buttons in one view, or color a word orange.",
            "Use an accent hue to mean good, bad or warning, or pick a hue by taste for one screen.",
          ]}
        />
        <Spec
          rows={[
            ["Themes", "Light, Dark, or match the system. Set from the account menu; kept between visits."],
            ["Scopes", <>Any element can carry a theme: <code>data-surface=&quot;tool&quot;</code> with <code>data-theme=&quot;light&quot;</code> or <code>&quot;dark&quot;</code>. This page uses that to show both at once.</>],
            ["Marketing", "The paper surface uses the same token names on sand, cyan and pen blue. See Paper surface."],
            ["Checked", <>npm run lint fails on a color value outside the ramps, an opacity-made shade, a Tailwind palette class, or a ramp step used directly in a component.</>],
          ]}
        />
      </DsSection>
    </DsPage>
  )
}
