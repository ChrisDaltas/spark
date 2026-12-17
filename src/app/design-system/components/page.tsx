import type { Metadata } from "next"
import Link from "next/link"
import { DsPage, DsSection, Spec } from "@/components/design-system/kit"

export const metadata: Metadata = { title: "All components" }

type Item = { name: string; file: string; what: string; href: string }

const groups: { title: string; href: string; items: Item[] }[] = [
  {
    title: "Buttons",
    href: "/design-system/components/buttons",
    items: [
      { name: "Button", file: "ui/button", what: "Do something. Seven looks, four sizes, icon sizes.", href: "#button" },
      { name: "Toggle, Toggle group", file: "ui/toggle, ui/toggle-group", what: "Turn one thing on or off.", href: "#toggle" },
      { name: "Segmented", file: "ui/segmented", what: "Switch between two or three views.", href: "#toggle" },
      { name: "Chip", file: "ui/chip", what: "Filter a list, one at a time.", href: "#chip" },
      { name: "Option chip", file: "ui/option", what: "Answer a question, pick any.", href: "#chip" },
      { name: "Badge", file: "ui/badge", what: "Label a thing. Never pressed.", href: "#badge" },
      { name: "File chip", file: "ui/file-chip", what: "Cite a file, with its kind.", href: "#badge" },
      { name: "Dropdown menu", file: "ui/dropdown-menu", what: "A short list of actions from a button.", href: "#menu" },
      { name: "Tooltip", file: "ui/tooltip", what: "Name an icon button.", href: "#menu" },
    ],
  },
  {
    title: "Forms",
    href: "/design-system/components/forms",
    items: [
      { name: "Field, Label", file: "ui/field, ui/label", what: "A label, a control and one line of help or error.", href: "#field" },
      { name: "Input, Textarea", file: "ui/input, ui/textarea", what: "Type a short or a long answer.", href: "#field" },
      { name: "Select", file: "ui/select", what: "Pick one from a list of five or more.", href: "#field" },
      { name: "Checkbox", file: "ui/checkbox", what: "A choice confirmed with a button.", href: "#checks" },
      { name: "Radio group", file: "ui/radio-group", what: "One of a few, all visible.", href: "#checks" },
      { name: "Switch", file: "ui/switch", what: "A setting that takes effect at once.", href: "#checks" },
      { name: "Choice cards", file: "ui/choice", what: "Pick one, when each needs a sentence and a price.", href: "#choice" },
      { name: "Option cards", file: "ui/option", what: "Pick any, when each needs a sentence.", href: "#choice" },
      { name: "Prompt box", file: "ui/composer", what: "Say what you're looking for.", href: "#composer" },
    ],
  },
  {
    title: "Feedback",
    href: "/design-system/components/feedback",
    items: [
      { name: "Alert", file: "ui/alert", what: "A note in the page that needs attention.", href: "#alert" },
      { name: "Banner", file: "ui/banner", what: "A note about the whole account.", href: "#banner" },
      { name: "Toast", file: "ui/sonner", what: "A short confirmation that leaves by itself.", href: "#toast" },
      { name: "Meter", file: "ui/meter", what: "How much of a limit is used.", href: "#meter" },
      { name: "Progress", file: "ui/progress", what: "How far along a task is.", href: "#meter" },
      { name: "Spinner", file: "ui/spinner", what: "Waiting on an action.", href: "#loading" },
      { name: "Skeleton", file: "ui/skeleton", what: "Waiting on content.", href: "#loading" },
      { name: "Empty", file: "ui/empty", what: "Nothing here, nothing found, not connected, failed.", href: "#empty" },
    ],
  },
  {
    title: "Surfaces",
    href: "/design-system/components/surfaces",
    items: [
      { name: "Card", file: "ui/card", what: "Group one thing. Four looks.", href: "#card" },
      { name: "Dialog", file: "ui/dialog", what: "Ask one question over the page.", href: "#dialog" },
      { name: "Sheet", file: "ui/sheet", what: "A side task without leaving the page.", href: "#dialog" },
      { name: "Tabs", file: "ui/tabs", what: "Views of one thing.", href: "#tabs" },
      { name: "Accordion", file: "ui/accordion", what: "Fold away detail.", href: "#tabs" },
      { name: "Table", file: "ui/table", what: "Rows of the same kind of thing.", href: "#table" },
      { name: "Carousel", file: "ui/carousel", what: "A row that scrolls sideways.", href: "#carousel" },
      { name: "Avatar", file: "ui/avatar", what: "A person, by initials.", href: "#small" },
      { name: "Icon tile", file: "ui/icon-tile", what: "A kind of thing, by hue.", href: "/design-system/color#in-use" },
      { name: "Separator", file: "ui/separator", what: "A hairline.", href: "#small" },
      { name: "Resize handle", file: "ui/resize-handle", what: "Drag the edge between two panes.", href: "/design-system/templates/web" },
    ],
  },
  {
    title: "Spark parts",
    href: "/design-system/components/spark",
    items: [
      { name: "Spark mark and logo", file: "brand/spark-logo", what: "The name, and the product's voice.", href: "/brand/logo" },
      { name: "Credit bar", file: "spark/credit-bar", what: "Credits or free tries, always in the top bar.", href: "#credit-bar" },
      { name: "Usage banner", file: "spark/usage-banner", what: "80 and 100% notices.", href: "#usage-banner" },
      { name: "Connect sources", file: "spark/connect-sources", what: "Sources by name, one click each.", href: "#connect" },
      { name: "Sample card", file: "spark/example-card", what: "A dataset to try.", href: "#sample" },
      { name: "Side nav, top bar", file: "spark/side-nav", what: "The app's frame.", href: "/design-system/templates/web" },
      { name: "Home panel", file: "spark/home-panel", what: "Your data and tools, beside the home prompt.", href: "/design-system/templates/web" },
    ],
  },
]

const states = [
  ["Rest", "How it looks untouched."],
  ["Hover", "A pointer is over it. Grounds take the accent gray; edges darken; ink darkens a step."],
  ["Focus", "Reached by keyboard. A 2px orange outline, 2px away (1px and tight on text fields, with an orange edge). Ink on paper."],
  ["Pressed", "Being clicked. Buttons lose their shadow and move 1px down."],
  ["On", "Selected or checked. Solid ink (light in dark), or an ink edge. Never orange: orange is the brand, not a state."],
  ["Disabled", "Can't be used now. 45% strength, not focusable. Say why nearby."],
  ["Working", "Waiting on the result of a press. A spinner in place, the label kept."],
  ["Error", "The value is wrong. A red edge and a red icon; the words stay ink."],
  ["Empty", "No content yet. A title, one line and the next step."],
  ["Loading", "Content is on its way. Skeletons in the shape of what is coming."],
] as [string, string][]

export default function ComponentsIndexPage() {
  return (
    <DsPage
      group="Components"
      title="All components"
      lede="Forty-odd parts in five groups. Every one is shown in every state it can be in, in light and dark, on its group page."
    >
      {groups.map((g) => (
        <DsSection key={g.title} id={g.title.toLowerCase().replace(/\s+/g, "-")} title={g.title}>
          <div className="divide-y rounded-lg border bg-card">
            {g.items.map((item) => (
              <Link
                key={item.name}
                href={item.href.startsWith("#") ? `${g.href}${item.href}` : item.href}
                className="grid grid-cols-[minmax(0,1fr)] gap-x-4 gap-y-0.5 px-4 py-2.5 first:rounded-t-lg last:rounded-b-lg hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:grid-cols-[200px_minmax(0,1fr)_220px]"
              >
                <span className="type-body-sm font-medium">{item.name}</span>
                <span className="type-body-sm text-muted-foreground">{item.what}</span>
                <code className="type-label sm:text-right">{item.file}</code>
              </Link>
            ))}
          </div>
        </DsSection>
      ))}

      <DsSection id="states" title="The states" note="The same ten words are used on every page here, in code and in the Paper file.">
        <Spec rows={states} />
        <Spec
          rows={[
            ["Seeing a state", <>Add <code>data-show=&quot;hover&quot;</code>, <code>&quot;focus&quot;</code>, <code>&quot;active&quot;</code> or <code>&quot;highlight&quot;</code> to any component to hold it in that state. This reference uses it for every state table.</>],
            ["Open layers", <>Dialog, sheet, menu and tooltip take a <code>container</code>, so they can be mounted open inside a frame.</>],
          ]}
        />
      </DsSection>
    </DsPage>
  )
}
