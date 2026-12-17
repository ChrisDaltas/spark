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
  { name: "xs", px: 4, cls: "rounded-xs", use: "Check boxes" },
  { name: "sm", px: 6, cls: "rounded-sm", use: "Menu items, selected segments, small tiles" },
  { name: "md", px: 8, cls: "rounded-md", use: "Controls: buttons, fields, chips, tags, nav items, menus" },
  { name: "lg", px: 12, cls: "rounded-lg", use: "Cards, alerts, choice rows, media" },
  { name: "xl", px: 16, cls: "rounded-xl", use: "The canvas, dialogs, the prompt tray, page sections" },
  { name: "full", px: 999, cls: "rounded-full", use: "People, radios, switches, meters, the send button" },
]

const heights = [
  { px: 28, name: "xs", use: "Inline actions in a header" },
  { px: 32, name: "sm", use: "Banner and toolbar actions, filter chips" },
  { px: 36, name: "icon", use: "Icon buttons, nav items, the credit bar" },
  { px: 40, name: "default", use: "Buttons, fields, the segmented strip" },
  { px: 48, name: "lg", use: "The one action on a full-screen step" },
]

const icons = [Plus, Search, Check, X, ChevronDown, LayoutGrid, Folder, Pin, Images, Activity, Watch, Bike, Mail, Sheet, Database, Plug, Braces]

export default function LayoutPage() {
  return (
    <DsPage
      group="Foundations"
      title="Space and shape"
      lede="Eight spacing steps, one radius that everything scales from, four strengths of line and a few quiet shadows. Corners step down as things nest: the 16px canvas holds 12px cards, which hold 8px controls. Icons are one set at one size."
    >
      <DsSection id="spacing" title="Spacing" note="Use the steps, not the gaps between them. The class is the Tailwind number (gap-4, p-6).">
        <div className="divide-y rounded-lg border bg-card">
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

      <DsSection id="radius" title="Radius" note="One value, --radius (8px in Spark), and five steps scaled from it: 4 · 6 · 8 · 12 · 16. Nest one step down: canvas 16, card 12, control 8. On the paper surface the same classes are square.">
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

      <DsSection id="lines" title="Lines and shadows" note="Structure is drawn with 1px hairlines: the canvas and cards sit on strokes, not shadows. Shadows are for things that can be pressed (a hairline lift) or that float (menus, dialogs).">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { name: "Border", cls: "border", note: "border · dividers, card edges" },
            { name: "Edge", cls: "border border-edge", note: "border-edge · buttons, menus" },
            { name: "Input", cls: "border border-input", note: "border-input · form fields" },
            { name: "Dashed", cls: "border border-dashed border-muted-foreground", note: "the lesser or optional choice" },
            { name: "Control", cls: "border border-edge bg-control shadow-control", note: "shadow-control · a raised button" },
            { name: "Ink control", cls: "border border-control-primary-edge bg-primary bg-(image:--control-sheen) shadow-control-primary", note: "shadow-control-primary · the ink and orange buttons" },
            { name: "Float", cls: "border border-edge shadow-float", note: "shadow-float · menus, dialogs, sheets" },
            { name: "Canvas", cls: "border shadow-canvas", note: "shadow-canvas · the page's white canvas (none in light, a faint ring in dark)" },
            { name: "Featured", cls: "border-(length:--border-featured) border-featured-edge shadow-featured", note: "shadow-featured · the one recommendation: orange edge, soft orange halo" },
            { name: "Focus", cls: "border border-input outline-2 outline-offset-2 outline-ring", note: "2px orange outline, 2px away" },
          ].map((l) => (
            <div key={l.name} className="grid gap-2">
              <div className={`h-20 rounded-lg bg-card ${l.cls}`} />
              <div className="grid">
                <span className="type-body-sm font-medium">{l.name}</span>
                <span className="type-label">{l.note}</span>
              </div>
            </div>
          ))}
        </div>
      </DsSection>

      <DsSection id="heights" title="Control heights" note="Five heights, from the GrowAI kit. Things in one row share a height, so their text sits on one line.">
        <div className="divide-y rounded-lg border bg-card">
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
        <div className="flex flex-wrap gap-2 rounded-lg border bg-card p-6">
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
            ["Shell and canvas", "From 1100 up the page is a white canvas inset 12px from the top, right and bottom of the gray shell, with 16px corners and a hairline. Under 1100 the canvas fills the screen."],
            ["Side nav", "240px open, 56px as a rail, on the shell with no rule of its own. Always the rail from 640 to 1099; a drawer under 640."],
            ["Top bar", "60px tall, on the canvas, a hairline under it. 24px inset left and right (12px on phones)."],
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
            ["Always on", "Animations always play. Spark doesn't switch them off for a reduced-motion setting: spinners, skeletons and the mark move for everyone."],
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
