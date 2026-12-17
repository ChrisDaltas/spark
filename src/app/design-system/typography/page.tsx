import type { Metadata } from "next"
import { DsPage, DsSection, Rules, Spec } from "@/components/design-system/kit"

export const metadata: Metadata = { title: "Typography" }

// Spark's values (the tool surface's --type-* tokens in globals.css). Graphon Labs' paper pages
// read the same classes at Instrument Sans sizes; see Paper surface.
const scale = [
  { cls: "type-stat", size: "40 / 44", weight: "600", track: "-0.025em", use: "The one big number on a page", text: "120 of 125" },
  { cls: "type-heading-xl", size: "32 / 40", weight: "600", track: "-0.022em", use: "Page title on a full-screen step, a project's name", text: "Billing and plan" },
  { cls: "type-heading-lg", size: "24 / 32", weight: "600", track: "-0.018em", use: "Page title, dialog title, home heading", text: "What are you working on?" },
  { cls: "type-heading-md", size: "18 / 24", weight: "500", track: "-0.012em", use: "Card title, section title, result title", text: "First day of school" },
  { cls: "type-heading-sm", size: "16 / 24", weight: "500", track: "-0.01em", use: "Alert title, list group, row title", text: "You've used 80% of this week's credits" },
  { cls: "type-body-lg", size: "18 / 28", weight: "400", track: "-0.01em", use: "A lede under a page title", text: "Find the moment in ten years of photos." },
  { cls: "type-body", size: "16 / 24", weight: "400", track: "-0.008em", use: "Results, long text", text: "Three first days of school, from 2021 to 2025, found by sight." },
  { cls: "type-body-sm", size: "14 / 20", weight: "400", track: "-0.004em", use: "Secondary text, rows, table cells", text: "One album, up to 100 photos and videos." },
  { cls: "type-ui", size: "14 / 14", weight: "500", track: "-0.004em", use: "Buttons, nav items, tabs, controls", text: "Connect your photo library" },
  { cls: "type-caption", size: "13 / 18", weight: "400", track: "0", use: "Help text, errors, fine print", text: "Top-up credits are used after your weekly credits." },
]

const labels = [
  { cls: "type-label", size: "12 / 16", weight: "400", track: "0.005em", use: "Metadata, units, captions. Muted.", text: "86 items · free try" },
  { cls: "type-key", size: "12 / 16", weight: "500", track: "0", use: "Column heads, meter keys, group labels. Muted. Sentence case in Spark (caps on paper).", text: "Free tries" },
]

function ScaleRows({ rows }: { rows: typeof scale }) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-card">
      <div className="min-w-205 divide-y">
        <div className="grid grid-cols-[minmax(0,1fr)_150px_84px_56px_72px] gap-x-4 bg-muted px-4">
          {["Sample", "Class", "Size / line", "Weight", "Tracking"].map((h) => (
            <span key={h} className="flex h-9 items-center type-label">
              {h}
            </span>
          ))}
        </div>
        {rows.map((r) => (
          <div key={r.cls} className="grid grid-cols-[minmax(0,1fr)_150px_84px_56px_72px] items-center gap-x-4 px-4 py-4">
            <div className="grid min-w-0 gap-1">
              <p className={`${r.cls} truncate`}>{r.text}</p>
              <p className="type-label">{r.use}</p>
            </div>
            <code className="type-body-sm">{r.cls}</code>
            <span className="type-body-sm tabular-nums text-muted-foreground">{r.size}</span>
            <span className="type-body-sm tabular-nums text-muted-foreground">{r.weight}</span>
            <span className="type-body-sm tabular-nums text-muted-foreground">{r.track}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function TypographyPage() {
  return (
    <DsPage
      group="Foundations"
      title="Typography"
      lede="Spark is set in one face, Inter Display: headings, numbers, labels and body. Each size is a utility class that sets size, line height, weight and tracking together, so text is styled with one word. The values are tokens per surface, so the same class reads Instrument Sans on Graphon Labs' pages."
    >
      <DsSection id="family" title="The family" note="Inter Display is Inter's variable font held at its largest optical size (opsz 32): tighter spacing and finer details than Inter's text cut, so medium titles read crisp and small text stays even. Loaded once with next/font (weights 400, 500 and 600, the opsz axis); the tool surface sets the axis on <html>, so every element inherits it. Numbers that line up in a column use tabular-nums.">
        <div className="grid gap-4 rounded-lg border bg-card p-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <p className="text-[72px] leading-none font-semibold tracking-[-0.03em]">Aa Gg Rr 0123</p>
          <div className="grid gap-1 type-body-sm">
            <span className="font-normal">Regular 400 · body</span>
            <span className="font-medium">Medium 500 · controls, card titles</span>
            <span className="font-semibold">Semibold 600 · page titles, numbers</span>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <figure className="grid gap-2">
            <div className="rounded-lg border bg-card p-6">
              <p className="type-heading-lg">Found 7 moments across 6 years.</p>
            </div>
            <figcaption className="type-label">
              <span className="font-medium text-foreground">Inter Display</span> · opsz 32, what Spark sets
            </figcaption>
          </figure>
          <figure className="grid gap-2">
            <div className="rounded-lg border bg-card p-6">
              <p className="type-heading-lg" style={{ fontVariationSettings: '"opsz" 14' }}>
                Found 7 moments across 6 years.
              </p>
            </div>
            <figcaption className="type-label">
              <span className="font-medium text-foreground">Inter, text cut</span> · opsz 14, for comparison: looser and rounder
            </figcaption>
          </figure>
        </div>
      </DsSection>

      <DsSection id="scale" title="The scale" note="Ten sizes on a 4px rhythm: 13 · 14 · 16 · 18 · 24 · 32 · 40. Sizes and line heights are in pixels. Titles are medium (500) up to 18 and semibold (600) above, and tighten as they grow; the small sizes open up a little, because the display cut is set close.">
        <ScaleRows rows={scale} />
      </DsSection>

      <DsSection id="labels" title="Labels" note="Two small styles that sit beside the scale. Both are muted by default.">
        <ScaleRows rows={labels} />
      </DsSection>

      <DsSection id="statement" title="Statement" note="One more size, outside the product: the single line a presentation screen is making. Used on the cover page and the plan, once a screen. It grows with the screen, from 32 to 56, in whichever face the surface sets.">
        <div className="grid gap-3 rounded-lg border bg-card p-6">
          <p className="type-statement">First, learn what’s working. Then charge for it.</p>
          <p className="type-label">type-statement · 32 to 56 / 1.05 · 600 · -0.03em</p>
        </div>
      </DsSection>

      <DsSection id="pairing" title="How sizes go together" note="A page uses three or four sizes at most. These are the pairings the product repeats.">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid content-start gap-3 rounded-lg border bg-card p-6">
            <p className="type-label">A page</p>
            <h3 className="type-heading-lg">Data sources</h3>
            <p className="type-body-sm text-muted-foreground">Everything Spark can read, and how much room is left.</p>
          </div>
          <div className="grid content-start gap-2 rounded-lg border bg-card p-6">
            <p className="type-label">A card</p>
            <h3 className="type-heading-md">Birthday candles, every year</h3>
            <p className="type-body-sm text-muted-foreground">Six clips from 2019 to 2026, cut to the moment the candles go out.</p>
            <p className="type-label">1 credit · 6 of 8,412 files</p>
          </div>
          <div className="grid content-start gap-1 rounded-lg border bg-card p-6">
            <p className="type-label">A row</p>
            <h3 className="type-heading-sm">Photo Library</h3>
            <p className="type-body-sm text-muted-foreground">Favorites album · 86 items</p>
          </div>
        </div>
      </DsSection>

      <DsSection id="rules" title="Using type">
        <Rules
          yes={[
            "Pick a class from the scale. One class sets everything.",
            "Use weight for emphasis: 600 for page titles and big numbers, 500 for card titles and controls, 400 for reading.",
            "Write sentence case everywhere, buttons and labels included.",
          ]}
          no={[
            "Set a font size, line height or tracking by hand.",
            "Use a serif, a monospace, another face or all-caps in Spark.",
            "Color text to show status. Put an icon or a bar beside it.",
          ]}
        />
        <Spec
          rows={[
            ["Measure", "Reading text is held to 640px wide; results to 720px."],
            ["Statement", "Never in the app. A product screen’s largest text is its page title, or one number."],
            ["Graphon Labs", "Pages on the paper surface set the same classes in Instrument Sans (600 headings, slightly larger body), and add Fraunces for marketing headlines only (type-display-*). Neither appears in Spark."],
            ["Inter Display", <>Not a second family: <code>--font-ui</code> is Inter on the tool surface and <code>font-variation-settings: &quot;opsz&quot; 32</code> is set once there. Don&apos;t set the axis again in a component.</>],
            ["Code", <>Shown in the same family, not monospace: <code>type-body-sm</code>.</>],
          ]}
        />
      </DsSection>
    </DsPage>
  )
}
