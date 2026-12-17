import type { Metadata } from "next"
import { DsPage, DsSection, Spec } from "@/components/design-system/kit"
import { Blueprint, LiveFrame, type Region } from "@/components/design-system/templates"

export const metadata: Metadata = { title: "Mobile templates" }

const W = 375
const H = 812
const top: Region = { label: "Top bar", note: "60 · menu, Spark, credits", size: 60, tone: "frame" }

// On a phone the top level is one column, so each template is a single region with rows inside.
const column = (rows: Region[]): Region[] => [{ label: "page", children: rows }]

const templates: { id: string; title: string; note: string; src: string; regions: Region[]; spec: [string, string][] }[] = [
  {
    id: "home",
    title: "Home",
    note: "The same order as on the web, in one column.",
    src: "/spark",
    regions: column([
      top,
      { label: "Heading", note: "24/600 with the mark", size: 120 },
      { label: "Sources", note: "one row, scrolls sideways", size: 56 },
      { label: "Prompt box", size: 130 },
      { label: "Starter ideas", note: "one column" },
    ]),
    spec: [
      ["Inset", "20px left and right."],
      ["Sources", "The row runs edge to edge and scrolls sideways instead of wrapping."],
      ["Panel", "Your data and tools open as a sheet from the button at the top right."],
    ],
  },
  {
    id: "workspace",
    title: "Workspace",
    note: "The conversation fills the screen; the prompt box stays above the keyboard.",
    src: "/spark/photo-library",
    regions: column([
      top,
      { label: "Source tabs", note: "Chat · Files", size: 48, tone: "frame" },
      { label: "Conversation", note: "20 inset" },
      { label: "Prompt box", note: "pinned", size: 120 },
    ]),
    spec: [
      ["Files", "The sources pane becomes a second tab or a sheet; it never sits beside the chat."],
      ["Results", "Media goes full width; citations wrap under the text."],
    ],
  },
  {
    id: "gallery",
    title: "Gallery",
    note: "One card per row.",
    src: "/spark/explore",
    regions: column([
      top,
      { label: "Title and filter chips", note: "chips scroll sideways", size: 140 },
      { label: "Card", size: 250 },
      { label: "Card" },
    ]),
    spec: [
      ["Cards", "Full width, 16px apart. The whole card is the tap target."],
      ["Filters", "One row that scrolls sideways, edge to edge."],
    ],
  },
  {
    id: "settings",
    title: "Settings page",
    note: "Sections stack; tables turn into lists.",
    src: "/spark/billing?demo=p80",
    regions: column([
      top,
      { label: "Usage banner", note: "action wraps under", size: 96, tone: "frame" },
      { label: "Title", size: 110 },
      { label: "Section", size: 220 },
      { label: "Section" },
    ]),
    spec: [
      ["Sections", "40px apart. Cards go edge to edge inside the 20px inset."],
      ["Tables", "Keep two columns at most; move the rest under the row's title."],
      ["Buttons", "Full width when alone in a section; side by side only when both fit."],
    ],
  },
  {
    id: "flow",
    title: "Full-screen flow",
    note: "One question per screen, the button in reach of a thumb.",
    src: "/signup",
    regions: column([
      { label: "Logo · close", note: "56", size: 56, tone: "frame" },
      { label: "Question and answers", note: "20 inset" },
      { label: "Primary button", note: "full width, 44 tall", size: 84 },
    ]),
    spec: [
      ["Button", "Full width, 44px tall, at the end of the step."],
      ["Fields", "16px text so the page doesn't zoom when a field takes focus."],
    ],
  },
  {
    id: "empty",
    title: "Empty page",
    note: "The same Empty component, centred under the top bar.",
    src: "/spark/my/garmin",
    regions: column([top, { label: "Empty", note: "icon, title, one line, one action" }]),
    spec: [
      ["Width", "The text wraps inside the 20px inset; the action is as wide as its label."],
    ],
  },
]

export default function MobileTemplatesPage() {
  return (
    <DsPage
      group="Page templates"
      title="Mobile"
      lede="The same six layouts at 375 × 812. Nothing is hidden on a phone that matters: panes become sheets, rows scroll sideways, tables become lists."
    >
      <DsSection id="frame" title="The frame" note="What changes under 640px.">
        <Spec
          rows={[
            ["Side nav", "A drawer from the left, 280px wide, opened from the menu button. The page dims behind it."],
            ["Top bar", "60px on the white canvas, a hairline under it: menu, the wordmark, then the credit bar (bar only) and the account or sign-up. On a phone there is no shell around the canvas: it fills the screen."],
            ["Inset", "20px left and right on every page."],
            ["Targets", "Anything tappable is at least 40px tall, with 8px between neighbors."],
            ["Sheets", "Right panes and menus with more than five items open as sheets; under 400px a sheet takes the full width."],
          ]}
        />
      </DsSection>
      {templates.map((t, i) => (
        <DsSection key={t.id} id={t.id} title={`${i + 1}. ${t.title}`} note={t.note}>
          <div className="grid items-start gap-4 sm:grid-cols-[240px_260px_minmax(0,1fr)]">
            <figure className="grid content-start gap-2">
              <Blueprint width={W} height={H} regions={t.regions} />
              <figcaption className="type-label">Blueprint · 375 × 812</figcaption>
            </figure>
            <figure className="grid content-start gap-2">
              <LiveFrame src={t.src} width={W} height={H} title={`${t.title}, at 375 by 812`} />
              <figcaption className="type-label">
                The real page · <code>{t.src}</code>
              </figcaption>
            </figure>
            <Spec first={96} rows={t.spec} />
          </div>
        </DsSection>
      ))}
    </DsPage>
  )
}
