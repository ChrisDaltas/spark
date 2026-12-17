import type { Metadata } from "next"
import { ArrowRight, Bold, Check, Images, Italic, Pin, Plus, Settings, Trash2, Underline, X } from "lucide-react"
import { MenuOpen, TooltipOpen } from "@/components/design-system/demos"
import { DsPage, DsSection, Rules, Spec, Specimen, States } from "@/components/design-system/kit"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Chip, ChipGroup } from "@/components/ui/chip"
import { FileChip } from "@/components/ui/file-chip"
import { OptionChip, OptionGroup } from "@/components/ui/option"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import { Spinner } from "@/components/ui/spinner"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export const metadata: Metadata = { title: "Buttons" }

const buttonStates = ["Rest", "Hover", "Focus", "Pressed", "Disabled", "Working"]
const variants = [
  { v: "brand", label: "Brand", note: "The one that matters, one per view", text: "Upgrade" },
  { v: "default", label: "Primary", note: "Ink, the default", text: "Connect" },
  { v: "outline", label: "Outline", note: "Everything else", text: "See plans" },
  { v: "secondary", label: "Secondary", note: "On a card", text: "Add files" },
  { v: "ghost", label: "Ghost", note: "In bars and rows", text: "Cancel" },
  { v: "destructive", label: "Destructive", note: "Can't be undone", text: "Delete" },
  { v: "link", label: "Link", note: "Inside text", text: "Learn more" },
] as const

const one = (...cells: React.ReactNode[]) => cells

export default function ButtonsPage() {
  return (
    <DsPage
      group="Components"
      title="Buttons"
      lede="Things a person presses: buttons, toggles, filter chips, tags and menus. Every state is drawn from the real component, pinned in place with data-show so it can be inspected without a mouse."
    >
      <DsSection id="button" title="Button" note="src/components/ui/button.tsx. Ink is the primary. Orange (brand) goes on the one action that matters in a view, and only one; the rest are outline or ghost. The usage banner shows on every page, so its button stays ink and the page body can own the orange; a visitor's Sign up free in the top bar is the one orange piece of chrome. The label says what happens.">
        <States
          title="Variants by state"
          cols={buttonStates}
          rows={variants.map(({ v, label, note, text }) => ({
            label,
            note,
            cells: one(
              <Button variant={v}>{text}</Button>,
              <Button variant={v} data-show="hover">{text}</Button>,
              <Button variant={v} data-show="focus">{text}</Button>,
              <Button variant={v} data-show="active">{text}</Button>,
              <Button variant={v} disabled>{text}</Button>,
              v === "link" ? null : (
                <Button variant={v} disabled aria-busy>
                  <Spinner /> {text}
                </Button>
              )
            ),
          }))}
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="Sizes" note="lg 48 · default 40 · sm 32 · xs 28, as the GrowAI kit" className="flex flex-wrap items-center gap-3">
            <Button size="lg">Upgrade to Team</Button>
            <Button>Upgrade to Team</Button>
            <Button size="sm">Upgrade</Button>
            <Button size="xs">Upgrade</Button>
          </Specimen>
          <Specimen title="Icon buttons" note="48 · 36 · 32 · 28; always with an aria-label and a tooltip" className="flex flex-wrap items-center gap-3">
            <Button variant="outline" size="icon-lg" aria-label="Settings"><Settings /></Button>
            <Button variant="outline" size="icon" aria-label="Settings"><Settings /></Button>
            <Button variant="outline" size="icon-sm" aria-label="Settings"><Settings /></Button>
            <Button variant="outline" size="icon-xs" aria-label="Settings"><Settings /></Button>
            <Button variant="ghost" size="icon" aria-label="Close"><X /></Button>
            <Button variant="ghost" size="icon-sm" aria-label="Pin"><Pin /></Button>
          </Specimen>
          <Specimen title="With an icon" note="16px icon, 10px from the label; leading for what it is, trailing for where it goes" className="flex flex-wrap items-center gap-3">
            <Button variant="brand"><Plus /> Add 250 credits</Button>
            <Button><Plus /> New Spark</Button>
            <Button variant="outline"><Images /> Connect your photo library</Button>
            <Button variant="outline">See all plans <ArrowRight className="translate-y-px" /></Button>
            <Button variant="ghost"><Trash2 /> Remove</Button>
          </Specimen>
          <Specimen title="Pairs" note="primary on the right in dialogs, on the left in pages; 8px apart" className="grid gap-4">
            <div className="flex justify-end gap-2">
              <Button variant="outline">Keep it</Button>
              <Button>Disconnect</Button>
            </div>
            <div className="flex gap-2">
              <Button variant="brand">Top up 250 credits</Button>
              <Button variant="ghost">Not now</Button>
            </div>
          </Specimen>
        </div>
        <Spec
          rows={[
            ["Anatomy", "40px tall, 16px side padding, 8px radius, 1px edge, 14/500 label. Raised so it reads as a button: outline is white with a gray edge and a hairline lift; ink and orange carry a top sheen, an inner highlight and a soft drop. Pressed, the shadow goes and it moves 1px down."],
            ["Brand", "orange-600 with a white label (4.6:1), orange-700 on hover. One per view, never beside a second orange thing that asks to be pressed. On paper the same variant is the ink button."],
            ["Hover", "Ink darkens a step; outline and secondary take the accent fill; ghost gains it."],
            ["Working", <>Disable the button, set <code>aria-busy</code>, put a Spinner before the label and keep the label. Don&apos;t change the button&apos;s width.</>],
            ["Focus", "A 2px orange outline, 2px away from the edge (ink on paper). Only shown for keyboard focus."],
            ["Width", "As wide as the label. Full width only in a narrow column (phone sheets, the credit panel)."],
          ]}
        />
      </DsSection>

      <DsSection id="toggle" title="Toggle and segmented" note="toggle.tsx, toggle-group.tsx, segmented.tsx. A toggle turns one thing on. A segmented control switches between views and always has one selected.">
        <States
          title="Toggle"
          cols={["Rest", "Hover", "Focus", "On", "Disabled"]}
          rows={[
            {
              label: "Plain",
              cells: one(
                <Toggle aria-label="Bold"><Bold /></Toggle>,
                <Toggle aria-label="Bold" data-show="hover"><Bold /></Toggle>,
                <Toggle aria-label="Bold" data-show="focus"><Bold /></Toggle>,
                <Toggle aria-label="Bold" defaultPressed><Bold /></Toggle>,
                <Toggle aria-label="Bold" disabled><Bold /></Toggle>
              ),
            },
            {
              label: "Outline",
              cells: one(
                <Toggle variant="outline" aria-label="Pin"><Pin /> Pin</Toggle>,
                <Toggle variant="outline" aria-label="Pin" data-show="hover"><Pin /> Pin</Toggle>,
                <Toggle variant="outline" aria-label="Pin" data-show="focus"><Pin /> Pin</Toggle>,
                <Toggle variant="outline" aria-label="Pin" defaultPressed><Pin /> Pinned</Toggle>,
                <Toggle variant="outline" aria-label="Pin" disabled><Pin /> Pin</Toggle>
              ),
            },
          ]}
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="Toggle group" note="several can be on" className="flex items-center gap-6">
            <ToggleGroup type="multiple" defaultValue={["bold"]} aria-label="Text style">
              <ToggleGroupItem value="bold" aria-label="Bold"><Bold /></ToggleGroupItem>
              <ToggleGroupItem value="italic" aria-label="Italic"><Italic /></ToggleGroupItem>
              <ToggleGroupItem value="underline" aria-label="Underline"><Underline /></ToggleGroupItem>
            </ToggleGroup>
          </Specimen>
          <Specimen title="Segmented" note="one is always on; a 40px raised strip, a 2px inner gap, the chosen segment a 6px ink pill (light in dark)" className="flex flex-wrap items-center gap-4">
            <Segmented defaultValue="monthly" aria-label="Billing period">
              <SegmentedItem value="monthly">Monthly</SegmentedItem>
              <SegmentedItem value="yearly">Yearly</SegmentedItem>
            </Segmented>
            <Segmented defaultValue="personal" aria-label="Panel" className="grid w-60 grid-cols-2">
              <SegmentedItem value="personal" className="h-8.5 px-0">Personal</SegmentedItem>
              <SegmentedItem value="developer" className="h-8.5 px-0">Developer</SegmentedItem>
            </Segmented>
          </Specimen>
        </div>
        <States
          title="Segmented item"
          cols={["Rest", "Hover", "Focus", "On", "Disabled"]}
          rows={[
            {
              label: "Segment",
              cells: ["", "hover", "focus", "on", "disabled"].map((s) => (
                <Segmented key={s} defaultValue={s === "on" ? "a" : "b"} aria-label={`Example, ${s || "rest"}`}>
                  <SegmentedItem value="a" data-show={s === "hover" || s === "focus" ? s : undefined} disabled={s === "disabled"}>
                    Light
                  </SegmentedItem>
                  <SegmentedItem value="b">Dark</SegmentedItem>
                </Segmented>
              )),
            },
          ]}
        />
      </DsSection>

      <DsSection id="chip" title="Chips" note="chip.tsx and option.tsx. Filter chips narrow a list (one at a time): white with a quiet edge, the chosen one solid ink, as the GrowAI kit's filter pills (light in dark). Option chips answer a question (pick any).">
        <States
          title="Chip states"
          cols={["Rest", "Hover", "Focus", "On", "Disabled"]}
          rows={[
            {
              label: "Filter chip",
              note: "32px, 8px radius",
              cells: ["", "hover", "focus", "on", "disabled"].map((s) => (
                <ChipGroup key={s} defaultValue={s === "on" ? "a" : ""} aria-label={`Filter, ${s || "rest"}`}>
                  <Chip value="a" count={12} data-show={s === "hover" || s === "focus" ? s : undefined} disabled={s === "disabled"}>
                    Videos
                  </Chip>
                </ChipGroup>
              )),
            },
            {
              label: "Option chip",
              note: "40px, round",
              cells: ["", "hover", "focus", "on", "disabled"].map((s) => (
                <OptionGroup key={s} defaultValue={s === "on" ? ["a"] : []} aria-label={`Option, ${s || "rest"}`}>
                  <OptionChip value="a" data-show={s === "hover" || s === "focus" ? s : undefined} disabled={s === "disabled"}>
                    <Images className="size-4 shrink-0" /> Photos
                  </OptionChip>
                </OptionGroup>
              )),
            },
          ]}
        />
        <Specimen title="A filter row" note="the first chip is All; counts are optional" className="flex">
          <ChipGroup defaultValue="all" aria-label="File type" className="flex flex-wrap gap-2">
            <Chip value="all" count={86}>All</Chip>
            <Chip value="photo" count={61}>Photos</Chip>
            <Chip value="video" count={22}>Videos</Chip>
            <Chip value="audio" count={3}>Audio</Chip>
          </ChipGroup>
        </Specimen>
      </DsSection>

      <DsSection id="badge" title="Tags" note="badge.tsx and file-chip.tsx. A tag labels a thing; it is never pressed. Status tags carry color on the outline, not the text.">
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="Badge" note="12/500, 24px tall, 8px radius; status tags take a tinted fill and an edge in the status color" className="grid gap-4">
            {[
              { name: "default", el: <Badge>Recommended</Badge>, use: "The one pick" },
              { name: "secondary", el: <Badge variant="secondary">Current plan</Badge>, use: "A neutral fact" },
              { name: "outline", el: <Badge variant="outline">Admin</Badge>, use: "Roles, metadata" },
              { name: "offer", el: <Badge variant="offer">20% off</Badge>, use: "What a price has off it" },
              { name: "success", el: <Badge variant="success"><Check /> Connected</Badge>, use: "Done, healthy" },
              { name: "warning", el: <Badge variant="warning">80% used</Badge>, use: "Getting close" },
              { name: "destructive", el: <Badge variant="destructive">Out of credits</Badge>, use: "Stopped, failed" },
              { name: "tone", el: <Badge variant="tone" style={{ "--tone": "var(--tone-video)" } as React.CSSProperties}>Video</Badge>, use: "A file type" },
            ].map((b) => (
              <div key={b.name} className="grid grid-cols-[96px_minmax(0,1fr)_auto] items-center gap-4">
                <code className="type-label">{b.name}</code>
                <span>{b.el}</span>
                <span className="type-label">{b.use}</span>
              </div>
            ))}
          </Specimen>
          <Specimen title="File chip" note="a citation: the file's kind as a square of its tone, then its name" className="grid content-start gap-4">
            <div className="flex flex-wrap gap-2">
              <FileChip kind="video">IMG_4410.mov · 0:42</FileChip>
              <FileChip kind="photo">IMG_2291.heic</FileChip>
              <FileChip kind="audio">Voice memo · 1:15</FileChip>
              <FileChip kind="pdf">Oven manual · p. 14</FileChip>
              <FileChip kind="text">Notes.md</FileChip>
              <FileChip kind="data">export.csv · row 212</FileChip>
            </div>
            <p className="type-body-sm text-muted-foreground">
              In a result, chips sit under the paragraph they support. A chip that opens its file is a button and gets the hover edge.
            </p>
          </Specimen>
        </div>
      </DsSection>

      <DsSection id="menu" title="Menu and tooltip" note="dropdown-menu.tsx and tooltip.tsx. Shown open: these are the real components, mounted inside the frame.">
        <div className="grid gap-4 lg:grid-cols-2">
          <figure className="grid content-start gap-2">
            <MenuOpen />
            <figcaption className="type-label">
              <span className="font-medium text-foreground">Menu, open</span> · a label, items with icons, one highlighted, one disabled, a divider
            </figcaption>
          </figure>
          <div className="grid content-start gap-4">
            <figure className="grid gap-2">
              <TooltipOpen />
              <figcaption className="type-label">
                <span className="font-medium text-foreground">Tooltip, open</span> · names an icon button; ink ground, 12px text, 8px radius
              </figcaption>
            </figure>
            <Spec
              first={120}
              rows={[
                ["Menu", "Popover ground (white; one step up in dark), edge outline, float shadow, 8px radius, 4px padding. Items 32px, 6px radius; the highlighted item takes the accent ground."],
                ["Keyboard", "Arrow keys move, Enter chooses, Esc closes and returns focus to the trigger."],
                ["Tooltip", "Only for naming an icon. Never the only place something is explained."],
              ]}
            />
          </div>
        </div>
        <Rules
          yes={["Name the result: Connect your photo library, Add 250 credits.", "Keep one primary button in a view.", "Give every icon button a label and a tooltip."]}
          no={["Put two orange buttons in one view, or make the usage banner's button orange.", "Use a hue or a status color for a button.", "Disable a button without saying why nearby."]}
        />
      </DsSection>
    </DsPage>
  )
}
