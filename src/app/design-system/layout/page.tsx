import type { Metadata } from "next"
import { Activity, Bike, Braces, Check, ChevronDown, Database, Folder, Images, LayoutGrid, Mail, Pin, Plug, Plus, Search, Sheet, Watch, X } from "lucide-react"
import { DsPage, DsSection, Rules, Spec } from "@/components/design-system/kit"

export const metadata: Metadata = { title: "Space and shape" }

const space = [
  { px: 4, cls: "1", use: "Icon to its label in a tag" },
  { px: 8, cls: "2", use: "Between buttons, inside a row" },
  { px: 12, cls: "3", use: "Between rows in a list, card padding (small)" },
  { px: 16, cls: "4", use: "Card padding, between cards" },
  { px: 24, cls: "6", use: "The page inset, specimen padding" },
  { px: 32, cls: "8", use: "Between groups on a page" },
  { px: 56, cls: "14", use: "Between sections" },
  { px: 96, cls: "24", use: "Top of a marketing section" },
]

const radii = [
  { name: "xs", px: 3, cls: "rounded-xs", use: "Check boxes, thumbnails" },
  { name: "sm", px: 4.5, cls: "rounded-sm", use: "Tags, menu items" },
  { name: "md", px: 6, cls: "rounded-md", use: "Buttons, fields, rows" },
  { name: "lg", px: 9, cls: "rounded-lg", use: "Cards, dialogs, the prompt box" },
  { name: "xl", px: 12, cls: "rounded-xl", use: "Large media" },
  { name: "full", px: 999, cls: "rounded-full", use: "People, radio buttons, option chips" },
]

const heights = [
  { px: 28, name: "xs", use: "Inline actions in a header" },
  { px: 32, name: "sm", use: "Dense rows, chips, nav items" },
  { px: 40, name: "default", use: "Buttons, fields, list rows" },
  { px: 44, name: "lg", use: "The one action on a full-screen step" },
]

const icons = [Plus, Search, Check, X, ChevronDown, LayoutGrid, Folder, Pin, Images, Activity, Watch, Bike, Mail, Sheet, Database, Plug, Braces]

export default function LayoutPage() {
  return (
    <DsPage
      group="Foundations"
      title="Space and shape"
      lede="Eight spacing steps, one radius that everything scales from, three strengths of line and two shadows. Icons are one set at one size."
    >
      <DsSection id="spacing" title="Spacing" note="Use the steps, not the gaps between them. The class is the Tailwind number (gap-4, p-6).">
        <div className="divide-y rounded-lg border bg-background">
          {space.map((s) => (
            <div key={s.px} className="grid grid-cols-[56px_56px_120px_minmax(0,1fr)] items-center gap-x-4 px-4 py-2.5">
              <span className="type-body-sm font-medium tabular-nums">{s.px}px</span>
              <code className="type-label">{s.cls}</code>
              <span className="flex h-4 items-center">
                <span className="h-3 rounded-xs bg-foreground" style={{ width: s.px }} />
              </span>
              <span className="type-body-sm text-muted-foreground">{s.use}</span>
            </div>
          ))}
        </div>
      </DsSection>

      <DsSection id="radius" title="Radius" note="One value, --radius (6px in Spark), and five steps scaled from it. On the paper surface the same classes are square.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {radii.map((r) => (
            <div key={r.name} className="grid gap-2">
              <div className={`h-20 border border-edge bg-card ${r.cls}`} />
              <div className="grid">
                <span className="type-body-sm font-medium">
                  {r.name} · {r.px === 999 ? "round" : `${r.px}px`}
                </span>
                <span className="type-label">{r.use}</span>
              </div>
            </div>
          ))}
        </div>
      </DsSection>

      <DsSection id="lines" title="Lines and shadows" note="Structure is drawn with 1px lines. Shadows are for things that float above the page or can be pressed.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: "Border", cls: "border", note: "border · dividers, card edges" },
            { name: "Edge", cls: "border border-edge", note: "border-edge · buttons, menus" },
            { name: "Input", cls: "border border-input", note: "border-input · form fields" },
            { name: "Dashed", cls: "border border-dashed border-muted-foreground", note: "the lesser or optional choice" },
            { name: "Control", cls: "border border-edge bg-control shadow-control", note: "shadow-control · a raised button" },
            { name: "Float", cls: "border border-edge shadow-float", note: "shadow-float · menus, dialogs" },
            { name: "Featured", cls: "border-(length:--border-featured) border-edge shadow-featured", note: "shadow-featured · the one recommendation" },
            { name: "Focus", cls: "border border-input outline-2 outline-offset-2 outline-foreground", note: "2px ink outline, 2px away" },
          ].map((l) => (
            <div key={l.name} className="grid gap-2">
              <div className={`h-20 rounded-lg bg-background ${l.cls}`} />
              <div className="grid">
                <span className="type-body-sm font-medium">{l.name}</span>
                <span className="type-label">{l.note}</span>
              </div>
            </div>
          ))}
        </div>
      </DsSection>

      <DsSection id="heights" title="Control heights" note="Four heights. Things in one row share a height, so their text sits on one line.">
        <div className="divide-y rounded-lg border bg-background">
          {heights.map((h) => (
            <div key={h.px} className="grid grid-cols-[56px_72px_160px_minmax(0,1fr)] items-center gap-x-4 px-4 py-3">
              <span className="type-body-sm font-medium tabular-nums">{h.px}px</span>
              <code className="type-label">{h.name}</code>
              <span className="flex items-center rounded-md border border-edge bg-control px-3 type-ui" style={{ height: h.px }}>
                Connect
              </span>
              <span className="type-body-sm text-muted-foreground">{h.use}</span>
            </div>
          ))}
        </div>
      </DsSection>

      <DsSection id="icons" title="Icons" note="lucide-react at 16px with its 2px stroke, in the color of the text beside it. 20px in the phone top bar; 32px in an empty state.">
        <div className="flex flex-wrap gap-2 rounded-lg border bg-background p-6">
          {icons.map((Icon, i) => (
            <span key={i} className="flex size-10 items-center justify-center rounded-md border">
              <Icon className="size-4" />
            </span>
          ))}
        </div>
        <Spec
          rows={[
            ["Slot", "An icon in a row sits in a 24px slot, left-aligned, so icons and 24px thumbnails share one left edge and every label starts on one line."],
            ["With text", "8px between an icon and its label in a button; 10px in a row."],
            ["Brands", "No borrowed logos. A source is its name and a generic icon for its kind (photos, health, watch, rides, mail, sheets)."],
          ]}
        />
      </DsSection>

      <DsSection id="grid" title="Widths and breakpoints" note="The numbers a layout is made of. Page templates show them in place.">
        <Spec
          rows={[
            ["Side nav", "240px open, 56px as a rail. Always the rail from 640 to 1023; a drawer under 640."],
            ["Top bar", "56px tall. 24px inset left and right (16px on phones)."],
            ["Reading column", "720px at most, centred in the space beside the nav."],
            ["Right pane", "320px, from 1280 up. Under that it opens as a sheet from the right."],
            ["Conversation", "Never narrower than 480px while a pane is open (--chat-min)."],
            ["Breakpoints", "sm 640 · md 900 · lg 1100 · xl 1280. Design at 375 and 1440; check 900."],
            ["Touch", "Anything tappable on a phone is at least 40px tall, with 8px between targets."],
          ]}
        />
      </DsSection>

      <DsSection id="motion" title="Motion" note="Short and functional. Nothing moves to decorate.">
        <Spec
          rows={[
            ["Controls", "150ms on color, border and shadow. A button moves 1px down when pressed."],
            ["Layers", "200ms fade and a 5% scale for menus and dialogs; 300ms slide for sheets."],
            ["Reading", "The Spark mark turns slowly while Spark reads files: the one looping animation."],
            ["Reduced motion", "Spinners, skeletons and the mark hold still for people who ask for less motion."],
          ]}
        />
        <Rules
          yes={["Line things up on a shared edge before adding space.", "Give things in a row the same height.", "Use a hairline to separate, not a box inside a box."]}
          no={["Invent a radius, a shadow or a 1.5px line.", "Use spacing between the steps (10, 14, 20).", "Mix icon sets or stroke weights."]}
        />
      </DsSection>
    </DsPage>
  )
}
