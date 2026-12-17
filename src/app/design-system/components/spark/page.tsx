import type { Metadata } from "next"
import { Copy, Download, Pin, RefreshCw } from "lucide-react"
import { SparkMark } from "@/components/brand/spark-logo"
import { DsPage, DsSection, Dual, Spec, Specimen } from "@/components/design-system/kit"
import { DataWidgetSpecimens, ProjectIconSpecimens } from "@/components/design-system/project-specimens"
import { TemplateIdeasSpecimen, TemplateTileSpecimens } from "@/components/design-system/template-specimens"
import { WidgetSpecimens } from "@/components/design-system/widget-specimens"
import { ConnectSources } from "@/components/spark/connect-sources"
import { CreditBar } from "@/components/spark/credit-bar"
import { DemoProvider } from "@/components/spark/demo-provider"
import { ExampleCard, FileMixBar } from "@/components/spark/example-card"
import { UsageBanner } from "@/components/spark/usage-banner"
import { Button } from "@/components/ui/button"
import { FileChip } from "@/components/ui/file-chip"
import type { DemoPresetId } from "@/lib/demo"
import { examples } from "@/lib/spark-examples"

export const metadata: Metadata = { title: "Spark parts" }

const creditStates: { id: DemoPresetId; label: string }[] = [
  { id: "anonymous", label: "Visitor, 5 free tries" },
  { id: "last", label: "Visitor, 1 left" },
  { id: "p20", label: "Member, 20% used" },
  { id: "p80", label: "80%: turns yellow" },
  { id: "p100", label: "Out: turns red" },
  { id: "topped", label: "Topped up: pale orange end" },
]

const bannerStates: { id: DemoPresetId; label: string }[] = [
  { id: "p80", label: "80% used" },
  { id: "p100", label: "Out of credits" },
]

export default function SparkPartsPage() {
  const sample = examples[0]
  return (
    <DsPage
      group="Components"
      title="Spark parts"
      lede="Parts that only make sense in Spark, built from the primitives: the credit bar, the usage banner, the row of sources, sample cards and a result with its citations. Each is the real component in a fixed demo state."
    >
      <DsSection id="credit-bar" title="Credit bar" note="spark/credit-bar.tsx. Always in the top bar. Shows the share used; a click opens the credit panel with the exact count and what to do next.">
        <div className="grid gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {creditStates.map((s) => (
            <Specimen key={s.id} title={s.label} className="flex h-21 items-center justify-center">
              <DemoProvider initial={s.id}>
                <CreditBar />
              </DemoProvider>
            </Specimen>
          ))}
        </div>
        <Spec
          rows={[
            ["Anatomy", "36px, raised like an outline button (control ground, edge outline, hairline lift). The key (Free tries or Credits) in muted 14/500, a 96px round bar on the accent gray, then the percentage in ink."],
            ["Color", "Brand orange to 80%, amber from 80%, red at the limit; the percentage stays ink. Credit just added is a soft orange segment at the end of the bar."],
            ["Phone", "The key drops away and the bar shortens to 32px."],
          ]}
        />
      </DsSection>

      <DsSection id="usage-banner" title="Usage banner" note="spark/usage-banner.tsx. Under the top bar on every page, for people with an account, from 80% used. It says what happens next and offers the one action the numbers recommend, as an ink button: the banner is chrome on every page, so the page body keeps the view's one orange button. The status shows on its icon (amber at 80%, red when out). Under 80% there is no banner: the credit bar already shows the share.">
        <div className="grid gap-4">
          {bannerStates.map((s) => (
            <Specimen key={s.id} title={s.label} flush className="overflow-hidden [&_[data-slot=banner]]:border-b-0">
              <DemoProvider initial={s.id}>
                <UsageBanner />
              </DemoProvider>
            </Specimen>
          ))}
        </div>
      </DsSection>

      <DsSection id="connect" title="Connect sources" note="spark/connect-sources.tsx. Above the home prompt box: sources by name, one click each. Each kind of source has its own hue. A connected source shows a check and opens its page.">
        <Specimen title="At rest" note="four up front, the rest under More; scrolls sideways on a phone">
          <DemoProvider>
            <ConnectSources />
          </DemoProvider>
        </Specimen>
        <Spec
          rows={[
            ["Names", "Real source names with a generic icon for the kind of data. No borrowed logos."],
            ["Hues", "Photos pink · health red · watch blue · rides orange · water cyan · mail violet · sheets green. The same hue follows the source into the nav and its page. Orange here is the hue for movement, not the brand button."],
            ["No account", "Connecting is free and needs no sign-up. The dialog says what Spark reads and what the free try covers."],
          ]}
        />
      </DsSection>

      <DsSection id="sample" title="Sample card" note="spark/example-card.tsx. A sandbox of real files to try Spark on. Cover, file mix, category, title and a first thing to ask.">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Specimen title="Default" note="in the gallery, three across">
            <div className="max-w-90">
              <ExampleCard example={sample} />
            </div>
          </Specimen>
          <div className="grid content-start gap-4">
            <Specimen title="Compact" note="in the 320px right pane">
              <ExampleCard example={sample} compact />
            </Specimen>
            <Specimen title="File mix bar" note="6px; one segment per kind of file, sized by share">
              <FileMixBar mix={sample.mix} className="border" />
            </Specimen>
          </div>
        </div>
      </DsSection>

      <DsSection id="result" title="A result" note="What Spark gives back: a title, the answer, the files it came from, then what you can do with it. The mark sits under the latest result only.">
        <Specimen className="max-w-chat">
          <article className="grid gap-4">
            <h3 className="type-heading-md">First day of school, every year</h3>
            <p className="type-body">
              Five first days, 2021 to 2025, all at the front door. The 2023 clip is the only video; the rest are photos taken within a minute of 8:10 am.
            </p>
            <div className="flex flex-wrap gap-2">
              <FileChip kind="photo">IMG_0412.heic · Sep 1, 2021</FileChip>
              <FileChip kind="photo">IMG_2291.heic · Aug 31, 2022</FileChip>
              <FileChip kind="video">IMG_4410.mov · 0:42</FileChip>
              <FileChip kind="data">Calendar export · row 212</FileChip>
            </div>
            <div className="flex flex-wrap items-center gap-1 border-t pt-3">
              <SparkMark className="mr-2 size-5" />
              <Button variant="ghost" size="sm"><Copy /> Copy</Button>
              <Button variant="ghost" size="sm"><Download /> Save</Button>
              <Button variant="ghost" size="sm"><Pin /> Pin</Button>
              <Button variant="ghost" size="sm"><RefreshCw /> Try again</Button>
              <span className="ml-auto type-label">1 credit · 5 of 8,412 files</span>
            </div>
          </article>
        </Specimen>
        <Spec
          rows={[
            ["Width", "720px at most. Text at 16/24."],
            ["Citations", "File chips under the paragraph they support. At least three, from more than one kind of file when the answer allows."],
            ["Cost", "What it cost and how much was read, in a label on the right. Never hidden."],
          ]}
        />
      </DsSection>
      <DsSection id="widgets" title="Widgets" note="Spark Widgets: 366 live widgets (the Panora kit) that fill in from a connected source and make up dashboards. Browse them at /spark/widgets.">
        <Dual>
          <WidgetSpecimens />
        </Dual>
        <Spec
          rows={[
            ["Cell", "196px square, 16px apart. Small 1×1, medium 2×1, large 2×2 (.widget-grid; .widget-gallery leaves room for a name under each)."],
            ["Shell", "A card: --card ground, 1px --border, rounded-lg (12px in the tool), 16px padding. No glow, no squircle. A live widget (an alarm, a ring at the door) takes shadow-featured and an --edge border."],
            ["Header", "An icon on a hue tile (IconTile sm), the title 13/600 ink, the subtitle 12 muted. The kit's iOS colors map to the eight hues: indigo is blue, teal and mint are cyan, purple is violet."],
            ["Color", "Every kit color reads a Graphon token, bridged in globals.css (SPARK WIDGETS). A word the kit colored reads in ink; its icon keeps the hue at the strong step."],
            ["Type", "Inter Display throughout (the surface's font). The kit's sizes stay as drawn for the 196px cell."],
            ["Data", "Sample numbers until the widget's source is connected; the name under it says which source fills it in."],
          ]}
        />
      </DsSection>
      <DsSection id="data-widgets" title="Data widgets" note="What a project's dashboard is made of: the same shell as a Spark Widget, drawn from the project's own numbers. See them live at /spark/my/health after connecting Health.">
        <Dual>
          <DataWidgetSpecimens />
        </Dual>
        <Spec
          rows={[
            ["Kinds", "Stat, goal ring, by day, 30 days, by hour, recent workouts, today's meals, calories in and out, Spark noticed. A kit widget can sit beside them."],
            ["Charts", "ui/chart.tsx: plain SVG that stretches to its box. 1px --border gridlines, axis words in type-label muted. A line gets 35% air above and below, so a steady reading looks steady."],
            ["Hue", "The hue says what the number measures and is the same on every dashboard: movement orange, heart red, sleep violet, water cyan, food green, weight and net calories blue. Hue is on the mark only; every number is ink."],
            ["Source", "On a combined dashboard the corner shows the small icon of each source behind the number."],
            ["Menu", "A corner ⋯ on hover or focus, always showing on touch: size, move earlier or later, set an alert, ask about this, remove (with Undo)."],
          ]}
        />
      </DsSection>
      <DsSection id="templates" title="Templates" note="Ideas under the home's prompt box: finished dashboards on sample data, grouped by what you can connect. Open one at /spark/templates/front-door.">
        <Dual>
          <Specimen title="Template ideas" note="four groups, two columns when there is room; a pill per template" className="max-w-chat">
            <TemplateIdeasSpecimen />
          </Specimen>
        </Dual>
        <Dual>
          <TemplateTileSpecimens />
        </Dual>
        <Spec
          rows={[
            ["Groups", "Media, Health, Smart home, Money: named for the part of your life, each with an icon tile in its hue. A pill is a template's title, written as the question you would ask."],
            ["Tiles", "For what the widget library has no widget for, in the same shell and on the same grid: a stat (small), bars, events and Spark noticed (wide), events (large), photos (large or extra-large)."],
            ["Bars", "A 112px label in ink, an 8px round track on --muted filled with the hue's solid, the number right-aligned in type-label. Five rows at most."],
            ["Photos", "object-cover on a sm corner, with one type-label line under each saying why it is here."],
            ["Slot pill", "On the template page: h32, round, 1px --border on --card. A small round icon tile, the slot's name in ink 500, then the sample (or, once yours, where it comes from and a --success check)."],
            ["Color", "Text is ink or muted. The hue is on the icon tile and the bar fill only."],
          ]}
        />
      </DsSection>
      <DsSection id="project-icon" title="Project icon" note="A project's mark in the header and the side nav. The owner picks an icon on a hue, an emoji or a picture; a new project starts with its source's own icon.">
        <Dual>
          <ProjectIconSpecimens />
        </Dual>
        <Spec
          rows={[
            ["Sizes", "40 in the project header, 32 in a list, 24 in a row. In the side nav the mark is 16px with no tile."],
            ["Icon", "One of 20 line icons, in the strong step on a soft-hue tile (the Icon tile)."],
            ["Emoji", "Centred on a --muted tile."],
            ["Picture", "Cropped square to 128px, kept in the browser, shown as the tile's ground."],
          ]}
        />
      </DsSection>
    </DsPage>
  )
}
