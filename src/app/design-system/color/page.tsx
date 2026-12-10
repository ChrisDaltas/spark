import type { Metadata } from "next"
import { Activity, Bike, Images, Mail, Sheet, Watch } from "lucide-react"
import { DsPage, DsSection, Rules, Spec, Specimen } from "@/components/design-system/kit"
import { HueRamps, SandRamp } from "@/components/design-system/ramps"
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
    note: "What things sit on. Anything raised off the page (cards, the side nav, controls) shares one step: sand-50 in light, sand-900 in dark. Muted and accent are the two steps on the other side of the page.",
    tokens: [
      { name: "Background", token: "--background", cls: "bg-background", use: "The page" },
      { name: "Card", token: "--card", cls: "bg-card", use: "Cards, side nav, panels" },
      { name: "Control", token: "--control", cls: "bg-control", use: "Outline buttons, option chips" },
      { name: "Muted", token: "--muted", cls: "bg-muted", use: "Skeletons, meter tracks, quiet tags" },
      { name: "Accent", token: "--accent", cls: "bg-accent", use: "Hover and selected rows" },
    ],
  },
  {
    id: "ink",
    title: "Ink",
    note: "Three weights of text and one fill. Text is never any other color.",
    tokens: [
      { name: "Foreground", token: "--foreground", cls: "bg-foreground", use: "Text, icons, the primary button" },
      { name: "Muted text", token: "--muted-foreground", cls: "bg-muted-foreground", use: "Secondary text, labels" },
      { name: "Subtle text", token: "--subtle-foreground", cls: "bg-subtle-foreground", use: "Placeholders" },
      { name: "Primary", token: "--primary", cls: "bg-primary", use: "The ink button, selected fills" },
    ],
  },
  {
    id: "lines",
    title: "Lines",
    note: "Three strengths of 1px line, from quiet structure to form fields.",
    tokens: [
      { name: "Border", token: "--border", cls: "bg-border", use: "Dividers, card edges" },
      { name: "Edge", token: "--edge", cls: "bg-edge", use: "Buttons, menus, framed things" },
      { name: "Input", token: "--input", cls: "bg-input", use: "Form fields, check boxes" },
      { name: "Ring", token: "--ring", cls: "bg-ring", use: "The focus outline" },
    ],
  },
  {
    id: "brand",
    title: "Brand",
    note: "Cyan means Spark made or remembered this: the mark, credit just added, a thin edge on a recommendation.",
    tokens: [
      { name: "Cyan", token: "--brand", cls: "bg-brand", use: "Credit just added, brand edges" },
      { name: "Paint", token: "--brand-paint", cls: "bg-paint", use: "Marketing surfaces only. Never behind text" },
    ],
  },
  {
    id: "status",
    title: "Status",
    note: "A plain traffic light, plus blue for information. On bars, edges and icons only. Green, yellow and blue are the accent hues' solid step. Red is one step deeper in light (red-600) so a light label reads on a delete button; in dark it is the hue's own solid with an ink label.",
    tokens: [
      { name: "Success", token: "--success", cls: "bg-success", use: "Plenty left, paid, connected" },
      { name: "Warning", token: "--warning", cls: "bg-warning", use: "80% used, getting close" },
      { name: "Destructive", token: "--destructive", cls: "bg-destructive", use: "Out of credits, errors" },
      { name: "Info", token: "--info", cls: "bg-info", use: "Neutral notes, tips" },
    ],
  },
  {
    id: "files",
    title: "File types",
    note: "One hue per kind of file, in citations, file-mix bars and filters. They are the accent hues by another name, so a video is the same red everywhere.",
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

const hues: { hue: Hue; name: string; use: string }[] = [
  { hue: "red", name: "Red", use: "Video · health" },
  { hue: "orange", name: "Orange", use: "Rides · series 2" },
  { hue: "yellow", name: "Yellow", use: "Audio · warning" },
  { hue: "green", name: "Green", use: "Text · sheets · success" },
  { hue: "cyan", name: "Cyan", use: "Spark itself" },
  { hue: "blue", name: "Blue", use: "PDFs · watch · info" },
  { hue: "violet", name: "Violet", use: "Data · mail" },
  { hue: "pink", name: "Pink", use: "Photos" },
]
const steps = ["soft", "solid", "strong"] as const
const stepToken = (hue: Hue, step: (typeof steps)[number]) => (step === "solid" ? `--hue-${hue}` : `--hue-${hue}-${step}`)

const series = [62, 48, 80, 36, 54, 28, 70, 44]
const chartFill = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5", "bg-chart-6", "bg-chart-7", "bg-chart-8"]

/** One token: its name and use, then the same swatch in light and in dark with the value read from the page. */
function Row({ t }: { t: Token }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_repeat(2,minmax(0,168px))] items-center gap-x-4 px-4 py-2.5 sm:grid-cols-[200px_minmax(0,1fr)_repeat(2,168px)]">
      <div className="grid">
        <span className="type-body-sm font-medium">{t.name}</span>
        <code className="type-label">{t.token}</code>
      </div>
      <span className="hidden type-body-sm text-muted-foreground sm:block">{t.use}</span>
      {themes.map((theme) => (
        <div key={theme} className="flex items-center gap-2.5">
          <span data-surface="tool" data-theme={theme} className={`size-9 shrink-0 rounded-md border ${t.cls}`} />
          {t.token === "--brand-paint" ? (
            <span className="grid min-w-0">
              <span className="truncate type-caption text-foreground">paint-1 to paint-4</span>
              <span className="truncate type-label">Gradient</span>
            </span>
          ) : (
            <TokenStep token={t.token} theme={theme} />
          )}
        </div>
      ))}
    </div>
  )
}

const pairs: { name: string; fg: string; bg: string; need: string }[] = [
  { name: "Text on the page", fg: "--foreground", bg: "--background", need: "4.5:1" },
  { name: "Muted text on the page", fg: "--muted-foreground", bg: "--background", need: "4.5:1" },
  { name: "Muted text on a card", fg: "--muted-foreground", bg: "--card", need: "4.5:1" },
  { name: "Placeholder in a field", fg: "--subtle-foreground", bg: "--background", need: "4.5:1" },
  { name: "Placeholder in the composer", fg: "--subtle-foreground", bg: "--control", need: "4.5:1" },
  { name: "Text on the ink button", fg: "--primary-foreground", bg: "--primary", need: "4.5:1" },
  { name: "Text on a hovered row", fg: "--foreground", bg: "--accent", need: "4.5:1" },
  { name: "Label on a delete button", fg: "--destructive-foreground", bg: "--destructive", need: "4.5:1" },
  { name: "Field outline", fg: "--input", bg: "--background", need: "3:1" },
  { name: "Button outline", fg: "--edge", bg: "--background", need: "decorative" },
  { name: "Divider", fg: "--border", bg: "--background", need: "decorative" },
]

export default function ColorPage() {
  return (
    <DsPage
      group="Foundations"
      title="Colors"
      lede="Every color is a named step on a ramp. Tokens point at steps, components use tokens, and no value is written anywhere else. One warm neutral ramp carries the interface in both themes; eight hue ramps give kinds of things their own color. Everything below is read from the stylesheet as the page loads."
    >
      <DsSection
        id="ramps"
        title="Ramps"
        note="The whole palette. sand is the neutral: paper is sand-100, ink is sand-950, and dark mode swaps them, so both themes draw from the same fourteen steps. A new color has to be a new step here first, which is what stops near-copies from piling up."
      >
        <SandRamp />
        <HueRamps />
        <Spec
          rows={[
            ["Three layers", "Ramp step (sand-150) → token (--muted) → class (bg-muted). Feature code only ever writes the class."],
            ["Adding a color", "Add the step to the ramp in globals.css, ramps.ts and DESIGN.md, point a token at it, then use the token. The lint check fails on anything else."],
            ["Tints and shadows", "A see-through color is a step at one of nine strengths (5, 10, 15, 20, 30, 40, 50, 60, 90%), never a new value."],
            ["black", "One extra value, for scrims and shadows in dark mode, where ink would not show on ink."],
            ["Not on these ramps", "graphon.ai's pastels and cyan paint, and the mail client around an email preview. They are named, closed sets kept for the marketing surface. See Paper surface."],
          ]}
        />
      </DsSection>

      {groups.map((g) => (
        <DsSection key={g.id} id={g.id} title={g.title} note={g.note}>
          <div className="divide-y rounded-lg border bg-background">
            <div className="grid grid-cols-[minmax(0,1fr)_repeat(2,minmax(0,168px))] gap-x-4 rounded-t-lg bg-card px-4 sm:grid-cols-[200px_minmax(0,1fr)_repeat(2,168px)]">
              <span className="flex h-9 items-center type-label">Token</span>
              <span className="hidden h-9 items-center type-label sm:flex">Used for</span>
              <span className="flex h-9 items-center type-label">Light</span>
              <span className="flex h-9 items-center type-label">Dark</span>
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
        <div className="overflow-x-auto rounded-lg border bg-background">
          <div className="min-w-215 divide-y">
            <div className="grid grid-cols-[168px_repeat(2,minmax(0,1fr))] gap-x-6 bg-card px-4">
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
          Classes: bg-hue-blue · bg-hue-blue-soft · text-hue-blue-strong (icons only). Strong on soft is at least 4.1:1 in light and 7:1 in dark; ink on soft is at least 10:1.
        </p>
      </DsSection>

      <DsSection id="in-use" title="Color in use" note="The interface stays paper and ink. Color arrives with content: what you connected, what a result is made of, what a chart is counting.">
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
            ["Cyan", "Belongs to Spark: the mark's glow, credit just added, a recommendation's edge. Don't give it to a source or a category."],
          ]}
        />
      </DsSection>

      <DsSection id="contrast" title="Contrast" note="Measured on this page. Text needs 4.5:1, the outline of a control 3:1 (WCAG 2.1 AA). Dividers and button outlines are decoration: the label carries the meaning.">
        <div className="divide-y rounded-lg border bg-background">
          <div className="grid grid-cols-[minmax(0,1fr)_88px_88px_88px] gap-x-4 rounded-t-lg bg-card px-4">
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
            "Write a hex value, an rgb() or a ramp step (--sand-200) in a component.",
            "Make a new shade with an opacity class (bg-accent/60) or a color-mix in a class name.", // tokens-ok: names the thing not to do
            "Fill a button, a tag or a note with cyan, or set text on the paint.",
            "Use an accent hue to mean good, bad or warning, or pick a hue by taste for one screen.",
          ]}
        />
        <Spec
          rows={[
            ["Themes", "Light, Dark, or match the system. Set from the account menu; kept between visits."],
            ["Scopes", <>Any element can carry a theme: <code>data-surface=&quot;tool&quot;</code> with <code>data-theme=&quot;light&quot;</code> or <code>&quot;dark&quot;</code>. This page uses that to show both at once.</>],
            ["Marketing", "The paper surface uses the same tokens on quieter steps of the same ramps. See Paper surface."],
            ["Checked", <>npm run lint fails on a color value outside the ramps, an opacity-made shade, a Tailwind palette class, or a ramp step used directly in a component.</>],
          ]}
        />
      </DsSection>
    </DsPage>
  )
}
