import type { Metadata } from "next"
import { DsPage, DsSection, Spec } from "@/components/design-system/kit"
import { Blueprint, LiveFrame, type Region } from "@/components/design-system/templates"

export const metadata: Metadata = { title: "Web templates" }

const W = 1440
const H = 900
const nav: Region = { label: "Side nav", note: "240", size: 240, tone: "frame" }
const top: Region = { label: "Top bar", note: "60", size: 60, tone: "frame" }
const gutter = (label: string): Region => ({ label, tone: "quiet" })

const templates: { id: string; title: string; note: string; src: string; regions: Region[]; spec: [string, string][] }[] = [
  {
    id: "home",
    title: "Home",
    note: "One job: say what you're looking for. The prompt column is centred in the space left of the panel.",
    src: "/spark",
    regions: [
      nav,
      {
        label: "page",
        children: [
          top,
          {
            label: "body",
            children: [
              gutter("gutter a"),
              { label: "Prompt column", note: "720 max · heading, sources, prompt box, starters", size: 720 },
              gutter("gutter b"),
              { label: "Home panel", note: "320 · from 1280", size: 320, tone: "frame" },
            ],
          },
        ],
      },
    ],
    spec: [
      ["Column", "720px at most, 32px side padding, starts 14% down the screen."],
      ["Order", "Heading with the mark, the row of sources, the prompt box, then starter ideas."],
      ["Panel", "320px on the right from 1280: Personal and Developer tabs. Under 1280 it opens as a sheet from a button in the top bar."],
    ],
  },
  {
    id: "workspace",
    title: "Workspace",
    note: "A conversation with one source or sample. The prompt box stays at the bottom; the files sit in a pane you can resize or hide.",
    src: "/spark/photo-library",
    regions: [
      nav,
      {
        label: "page",
        children: [
          top,
          {
            label: "body",
            children: [
              {
                label: "conversation",
                children: [
                  { label: "Conversation", note: "720 max, centred · never under 480 wide" },
                  { label: "Prompt box", note: "pinned to the bottom", size: 120 },
                ],
              },
              { label: "Sources pane", note: "320 to 560 · drag the edge", size: 360, tone: "frame" },
            ],
          },
        ],
      },
    ],
    spec: [
      ["Scrolling", "The page is one screen tall. The conversation and the pane each scroll by themselves."],
      ["Pane", "Starts at 360px, resizes from 320 to 560 with the handle on its left edge, and remembers its width."],
      ["Narrow", "Under 1100 the pane becomes a sheet; the conversation keeps the full width."],
    ],
  },
  {
    id: "gallery",
    title: "Gallery",
    note: "Many things of one kind: samples, saved Sparks. A title, filters, then a grid of cards.",
    src: "/spark/explore",
    regions: [
      nav,
      {
        label: "page",
        children: [
          top,
          { label: "Title and filter chips", note: "32 inset", size: 150 },
          {
            label: "grid",
            children: [
              { label: "Card" },
              { label: "Card" },
              { label: "Card" },
            ],
          },
        ],
      },
    ],
    spec: [
      ["Width", "Up to 1400px, 32px side padding."],
      ["Grid", "Three cards across from 1100, two from 640, one under. 16px between cards."],
      ["Filters", "One row of chips under the title; the first is All."],
    ],
  },
  {
    id: "settings",
    title: "Settings page",
    note: "Billing, data sources, API. A narrow column of sections, each with its own heading.",
    src: "/spark/billing?demo=p80",
    regions: [
      nav,
      {
        label: "page",
        children: [
          top,
          { label: "Usage banner", note: "from 80% used", size: 52, tone: "frame" },
          {
            label: "body",
            children: [
              gutter("gutter a"),
              { label: "Page column", note: "1040 max · title, then sections 56 apart", size: 1040 },
              gutter("gutter b"),
            ],
          },
        ],
      },
    ],
    spec: [
      ["Column", "1040px at most, centred. Title 24/600 with one muted line under it and the page's actions beside it."],
      ["Sections", "Stacked 16px apart, each a 16px-corner card on the canvas with 20px padding: a title, a muted line, an action on the right, then its content. A section that holds cards of its own drops the card, so nothing sits three deep."],
      ["Actions", "Each section owns its action. There is no save bar: changes apply when made."],
    ],
  },
  {
    id: "flow",
    title: "Full-screen flow",
    note: "Sign-up and checkout hand-off. No nav. One question per step, one primary button.",
    src: "/signup",
    regions: [
      {
        label: "page",
        children: [
          { label: "Logo · step count · close", note: "56 tall", size: 56, tone: "frame" },
          {
            label: "body",
            children: [gutter("gutter a"), { label: "Step", note: "480 max, centred", size: 480 }, gutter("gutter b")],
          },
        ],
      },
    ],
    spec: [
      ["Column", "480px at most, centred. The question is the heading."],
      ["Steps", "One decision each. Back is a ghost button on the left; the primary button names the next step."],
      ["Leaving", "The close button returns to where the person came from and keeps their answers."],
    ],
  },
  {
    id: "empty",
    title: "Empty page",
    note: "A page with nothing on it yet, or something in the way: not connected, nothing found, an error.",
    src: "/spark/my/garmin",
    regions: [
      nav,
      {
        label: "page",
        children: [
          top,
          {
            label: "body",
            children: [gutter("gutter a"), { label: "Empty", note: "480 max · icon, title, one line, one action", size: 480 }, gutter("gutter b")],
          },
        ],
      },
    ],
    spec: [
      ["Placement", "Centred in the space under the top bar, both ways."],
      ["Content", "The Empty component at its default size. The title is the page's h1."],
    ],
  },
]

export default function WebTemplatesPage() {
  return (
    <DsPage
      group="Page templates"
      title="Web"
      lede="Six layouts cover every page in Spark. Each is drawn as a blueprint with its measurements, then shown as the real page at 1440 × 900. Start a new screen from the one that fits."
    >
      <DsSection id="frame" title="The frame" note="Every page except a full-screen flow sits in the same frame: the GrowAI kit's gray shell around a white canvas.">
        <Spec
          rows={[
            ["Shell", "The gray ground (gray-100; black in dark). The side nav sits on it with no rule of its own."],
            ["Canvas", "From 1100 up the page column is a white card inset 12px from the top, right and bottom of the window: 16px corners, a hairline, no shadow in light. It holds the top bar, the usage banner and the page. Under 1100 it fills the screen."],
            ["Side nav", "240px on the shell. Folds to a 56px rail by choice from 1100, always the rail from 640 to 1099, and a drawer under 640. The current page is a raised white tile."],
            ["Top bar", "60px on the canvas, a hairline under it. Page tools on the left, then pricing, the credit bar and the account on the right, 24px from the edge."],
            ["Usage banner", "Under the top bar, the full width of the canvas, from 80% used."],
            ["Page", "Fills the rest of the canvas and scrolls by itself, so the nav and bars stay put."],
          ]}
        />
      </DsSection>
      {templates.map((t, i) => (
        <DsSection key={t.id} id={t.id} title={`${i + 1}. ${t.title}`} note={t.note}>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)]">
            <figure className="grid content-start gap-2">
              <Blueprint width={W} height={H} regions={t.regions} />
              <figcaption className="type-label">Blueprint · 1440 × 900, to scale</figcaption>
            </figure>
            <Spec first={108} rows={t.spec} />
          </div>
          <figure className="grid gap-2">
            <LiveFrame src={t.src} width={W} height={H} title={`${t.title}, at 1440 by 900`} />
            <figcaption className="type-label">
              The real page · <code>{t.src}</code>
            </figcaption>
          </figure>
        </DsSection>
      ))}
    </DsPage>
  )
}
