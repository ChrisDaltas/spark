import type { Metadata } from "next"
import { DsPage, DsSection, Rules, Spec } from "@/components/design-system/kit"

export const metadata: Metadata = { title: "Typography" }

const scale = [
  { cls: "type-stat", size: "40 / 40", weight: "600", track: "-0.025em", use: "The one big number on a page", text: "120 of 125" },
  { cls: "type-heading-xl", size: "32 / 37", weight: "600", track: "-0.02em", use: "Page title", text: "Billing and plan" },
  { cls: "type-heading-lg", size: "24 / 29", weight: "600", track: "-0.015em", use: "Section title, dialog title, home heading", text: "What are you working on?" },
  { cls: "type-heading-md", size: "19 / 25", weight: "600", track: "-0.01em", use: "Card title, result title", text: "First day of school" },
  { cls: "type-heading-sm", size: "15 / 21", weight: "600", track: "-0.005em", use: "Banner title, list group, row title", text: "You've used 80% of this week's credits" },
  { cls: "type-body-lg", size: "19 / 28.5", weight: "400", track: "0", use: "A lede under a page title", text: "Find the moment in ten years of photos." },
  { cls: "type-body", size: "16 / 25", weight: "400", track: "0", use: "Results, long text", text: "Three first days of school, from 2021 to 2025, found by sight." },
  { cls: "type-body-sm", size: "14 / 21", weight: "400", track: "0", use: "Secondary text, rows, table cells", text: "One album, up to 100 photos and videos." },
  { cls: "type-ui", size: "14 / 14", weight: "500", track: "0", use: "Buttons, nav items, tabs, controls", text: "Connect your photo library" },
  { cls: "type-caption", size: "13 / 19", weight: "400", track: "0", use: "Help text, errors, fine print", text: "Top-up credits are used after your weekly credits." },
]

const labels = [
  { cls: "type-label", size: "12 / 18", weight: "400", track: "0", use: "Metadata, units, captions. Muted.", text: "86 items · free try" },
  { cls: "type-key", size: "12 / 18", weight: "500", track: "0", use: "Column heads, meter keys, group labels. Muted. Sentence case in Spark.", text: "Free tries" },
]

function ScaleRows({ rows }: { rows: typeof scale }) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-background">
      <div className="min-w-205 divide-y">
        <div className="grid grid-cols-[minmax(0,1fr)_150px_84px_56px_72px] gap-x-4 bg-card px-4">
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
      lede="Spark is set in one family, Instrument Sans: headings, numbers, labels and body. Each size is a utility class that sets size, line height, weight and tracking together, so text is styled with one word."
    >
      <DsSection id="family" title="The family" note="Instrument Sans, weights 400, 500 and 600, loaded with next/font. Numbers that line up in a column use tabular-nums.">
        <div className="grid gap-4 rounded-lg border bg-background p-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <p className="text-[72px] leading-none font-semibold tracking-[-0.03em]">Aa Gg Rr 0123</p>
          <div className="grid gap-1 type-body-sm">
            <span className="font-normal">Regular 400 · body</span>
            <span className="font-medium">Medium 500 · controls</span>
            <span className="font-semibold">Semibold 600 · headings</span>
          </div>
        </div>
      </DsSection>

      <DsSection id="scale" title="The scale" note="Ten sizes. Sizes are in pixels; line height is shown as the pixels it comes to.">
        <ScaleRows rows={scale} />
      </DsSection>

      <DsSection id="labels" title="Labels" note="Two small styles that sit beside the scale. Both are muted by default.">
        <ScaleRows rows={labels} />
      </DsSection>

      <DsSection id="statement" title="Statement" note="One more size, outside the product: the single line a presentation screen is making. Used on the cover page and the plan, once a screen. It grows with the screen, from 32 to 56.">
        <div className="grid gap-3 rounded-lg border bg-background p-6">
          <p className="type-statement">First, learn what’s working. Then charge for it.</p>
          <p className="type-label">type-statement · 32 to 56 / 1.05 · 600 · -0.03em</p>
        </div>
      </DsSection>

      <DsSection id="pairing" title="How sizes go together" note="A page uses three or four sizes at most. These are the pairings the product repeats.">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid content-start gap-3 rounded-lg border bg-background p-6">
            <p className="type-label">A page</p>
            <h3 className="type-heading-xl">Data sources</h3>
            <p className="type-body text-muted-foreground">Everything Spark can read, and how much room is left.</p>
          </div>
          <div className="grid content-start gap-2 rounded-lg border bg-background p-6">
            <p className="type-label">A card</p>
            <h3 className="type-heading-md">Birthday candles, every year</h3>
            <p className="type-body-sm text-muted-foreground">Six clips from 2019 to 2026, cut to the moment the candles go out.</p>
            <p className="type-label">1 credit · 6 of 8,412 files</p>
          </div>
          <div className="grid content-start gap-1 rounded-lg border bg-background p-6">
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
            "Use weight for emphasis: 600 for titles, 500 for controls, 400 for reading.",
            "Write sentence case everywhere, buttons and labels included.",
          ]}
          no={[
            "Set a font size, line height or tracking by hand.",
            "Use a serif, a monospace or all-caps in Spark.",
            "Color text to show status. Put an icon or a bar beside it.",
          ]}
        />
        <Spec
          rows={[
            ["Measure", "Reading text is held to 640px wide; results to 720px."],
            ["Statement", "Never in the app. A product screen’s largest text is its page title, or one number."],
            ["Marketing", "Pages on the paper surface add Fraunces for headlines only (type-display-*). It never appears in Spark."],
            ["Code", <>Shown in the same family, not monospace: <code>type-body-sm</code>.</>],
          ]}
        />
      </DsSection>
    </DsPage>
  )
}
