import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Images, Plus, Settings } from "lucide-react"
import { SparkMark } from "@/components/brand/spark-logo"
import { ComposerDemo } from "@/components/design-system/demos"
import { DsPage, DsSection, Spec } from "@/components/design-system/kit"
import { RampStrips } from "@/components/design-system/ramps"
import { LiveFrame } from "@/components/design-system/templates"
import { ConnectSources } from "@/components/spark/connect-sources"
import { CreditBar } from "@/components/spark/credit-bar"
import { DemoProvider } from "@/components/spark/demo-provider"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Chip, ChipGroup } from "@/components/ui/chip"
import { Field, FieldHelp } from "@/components/ui/field"
import { FileChip } from "@/components/ui/file-chip"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Meter } from "@/components/ui/meter"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { idea } from "@/lib/brand-story"
import { cn } from "cn"

export const metadata: Metadata = { title: { absolute: "Overview · Spark design system" } }

const principles = [
  { title: "A shell around a canvas", body: "A soft gray shell holds the nav; the work sits on a white canvas inset in it. Cards on the canvas, controls in the cards: 16, 12, 8." },
  { title: "One brand color", body: "Orange marks what Spark is (the mark, meters, progress) and the one action that matters in a view. Ink is the default button." },
  { title: "Text stays ink", body: "Status and brand color live on fills, bars, edges and icons. Words are ink or muted, never colored." },
  { title: "Hairlines, not shadows", body: "Structure is 1px strokes. Buttons get a quiet lift so they look pressable; only floating layers cast a shadow." },
  { title: "One face", body: "Inter Display runs the whole product: medium titles with tight tracking, regular text. No serif, no monospace." },
  { title: "Say what happens", body: "Buttons name the result: Connect, Add 250 credits, Upgrade to Team." },
]

const radii = [
  { name: "xs", cls: "rounded-xs" },
  { name: "sm", cls: "rounded-sm" },
  { name: "md", cls: "rounded-md" },
  { name: "lg", cls: "rounded-lg" },
  { name: "xl", cls: "rounded-xl" },
]

const lines = [
  { name: "Border", cls: "border" },
  { name: "Edge", cls: "border border-edge" },
  { name: "Control", cls: "border border-edge bg-control shadow-control" },
  { name: "Float", cls: "border border-edge shadow-float" },
]

/**
 * One section of the system, shown: the real parts, drawn small, under the section's name. The
 * whole tile opens that section's page. The parts inside are inert here (they can't be pressed or
 * tabbed to); they work on their own page.
 */
function Highlight({ href, title, what, wide, flush, children }: { href: string; title: string; what: string; wide?: boolean; flush?: boolean; children: React.ReactNode }) {
  return (
    <li className={cn("group relative grid min-w-0 grid-rows-[auto_1fr] overflow-hidden rounded-lg border bg-card hover:border-edge", wide && "lg:col-span-2")}>
      <div className="flex items-start justify-between gap-4 border-b px-5 py-4">
        <div className="grid gap-0.5">
          <h3 className="type-heading-md">
            <Link href={href} className="outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-foreground">
              {title}
            </Link>
          </h3>
          <p className="type-body-sm text-muted-foreground">{what}</p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 type-ui leading-normal text-muted-foreground group-hover:text-foreground">
          Open <ArrowRight className="size-4 translate-y-px transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
      <div inert className={cn("min-w-0 bg-card", !flush && "p-5")}>
        {children}
      </div>
    </li>
  )
}

export default function OverviewPage() {
  return (
    <DsPage
      group="Spark"
      title="Design system"
      lede="Everything Spark is built from, shown. Each tile below is the real code, drawn live. Open any one for every part and every state."
    >
      <DsSection id="highlights" title="Highlights" note="The system at a glance. Open a tile for the full page.">
        <ul className="grid gap-4 lg:grid-cols-2">
          <Highlight href="/design-system/color" title="Colors" what="apple.com's grays, one brand orange, Apple's status colors, and eight hues that say what kind of thing this is." wide>
            <RampStrips />
          </Highlight>

          <Highlight href="/design-system/typography" title="Typography" what="One face, Inter Display. Ten sizes, two label styles.">
            <div className="grid gap-3">
              <p className="type-stat">120 of 125</p>
              <p className="type-heading-xl">{idea}</p>
              <p className="type-heading-md">Found 7 moments across 6 years.</p>
              <p className="type-body text-muted-foreground">Opened at 12:41, where she adds the miso. Every result shows where it came from.</p>
              <p className="type-label">Label · 12 · captions, units and field labels</p>
            </div>
          </Highlight>

          <Highlight href="/design-system/layout" title="Space and shape" what="Corners that step down as things nest (16, 12, 8), hairlines, and quiet lifts on controls.">
            <div className="grid gap-5">
              <div className="grid grid-cols-5 gap-3">
                {radii.map((r) => (
                  <div key={r.name} className="grid gap-1.5">
                    <div className={cn("h-14 border border-edge bg-card", r.cls)} />
                    <span className="type-label">{r.name}</span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-3">
                {lines.map((l) => (
                  <div key={l.name} className="grid gap-1.5">
                    <div className={cn("h-14 rounded-lg bg-card", l.cls)} />
                    <span className="type-label">{l.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </Highlight>

          <Highlight href="/design-system/components/buttons" title="Buttons" what="Things a person presses: buttons, toggles, filter chips, tags and menus.">
            <div className="grid gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="brand">Upgrade to Team</Button>
                <Button>
                  <Plus /> New Spark
                </Button>
                <Button variant="outline">
                  <Images /> Connect
                </Button>
                <Button variant="ghost">Cancel</Button>
                <Button variant="destructive">Delete</Button>
                <Button variant="outline" size="icon" aria-label="Settings">
                  <Settings />
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Segmented defaultValue="monthly" aria-label="Billing period">
                  <SegmentedItem value="monthly">Monthly</SegmentedItem>
                  <SegmentedItem value="yearly">Yearly</SegmentedItem>
                </Segmented>
                <ChipGroup defaultValue="all" aria-label="File type" className="flex flex-wrap gap-2">
                  <Chip value="all" count={86}>
                    All
                  </Chip>
                  <Chip value="photo" count={61}>
                    Photos
                  </Chip>
                  <Chip value="video" count={25}>
                    Videos
                  </Chip>
                </ChipGroup>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Current plan</Badge>
                <Badge variant="secondary">Free</Badge>
                <Badge variant="success">Connected</Badge>
                <Badge variant="warning">80% used</Badge>
                <Badge variant="destructive">Out of credits</Badge>
              </div>
            </div>
          </Highlight>

          <Highlight href="/design-system/components/forms" title="Forms" what="Fields, selects, checks and choices, and the prompt box.">
            <div className="grid gap-4">
              <ComposerDemo id="hl-composer" placeholder="Describe what you’re looking for" cost="1 credit" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <Label htmlFor="hl-name">Key name</Label>
                  <Input id="hl-name" defaultValue="Production" />
                  <FieldHelp>Shown in your list of keys.</FieldHelp>
                </Field>
                <div className="grid content-start gap-3 pt-1">
                  <label className="flex items-center gap-2.5 type-body-sm">
                    <Checkbox defaultChecked aria-label="Email me at 80%" /> Email me at 80%
                  </label>
                  <label className="flex items-center gap-2.5 type-body-sm">
                    <Switch defaultChecked aria-label="Auto top-up" /> Auto top-up
                  </label>
                </div>
              </div>
            </div>
          </Highlight>

          <Highlight href="/design-system/components/feedback" title="Feedback" what="Alerts, banners, toasts, meters, loading and empty states.">
            <div className="grid gap-4">
              <Alert variant="warning">
                <AlertTitle>You’ve used 80% of this week’s credits</AlertTitle>
                <AlertDescription>At this pace you’ll run out on Friday.</AlertDescription>
              </Alert>
              <Meter label="Credits" used={100} total={125} hint="At this pace you’ll run out on Friday" />
              <Meter label="Credits" used={125} total={375} added={250} hint="250 added today" />
              <div className="flex items-center gap-4">
                <Spinner />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
          </Highlight>

          <Highlight href="/design-system/components/surfaces" title="Surfaces" what="Cards, dialogs, sheets, tabs, accordions and tables.">
            <div className="grid gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Personal</CardTitle>
                  <CardDescription>125 credits a week · 100 GB</CardDescription>
                  <CardAction>
                    <Badge variant="secondary">Current plan</Badge>
                  </CardAction>
                </CardHeader>
              </Card>
              <Tabs defaultValue="usage">
                <TabsList>
                  <TabsTrigger value="usage">Usage</TabsTrigger>
                  <TabsTrigger value="invoices">Invoices</TabsTrigger>
                  <TabsTrigger value="members">Members</TabsTrigger>
                </TabsList>
                <TabsContent value="usage" className="type-body-sm text-muted-foreground">
                  120 of 125 credits used this week.
                </TabsContent>
              </Tabs>
            </div>
          </Highlight>

          <Highlight href="/design-system/components/spark" title="Spark parts" what="Parts only Spark has: the credit bar, sources by name, citations." wide>
            <div className="grid gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
              <div className="grid gap-4">
                <DemoProvider>
                  <ConnectSources />
                </DemoProvider>
                <div className="flex flex-wrap gap-2">
                  <FileChip kind="photo">IMG_0412.heic · Sep 1, 2021</FileChip>
                  <FileChip kind="video">IMG_4410.mov · 0:42</FileChip>
                  <FileChip kind="data">Calendar export · row 212</FileChip>
                </div>
              </div>
              <div className="grid gap-3">
                {(["p20", "p80", "topped"] as const).map((id) => (
                  <div key={id} className="flex">
                    <DemoProvider initial={id}>
                      <CreditBar />
                    </DemoProvider>
                  </div>
                ))}
              </div>
            </div>
          </Highlight>

          <Highlight href="/design-system/templates/web" title="Page templates, web" what="Six page layouts at 1440, with their measurements." flush>
            <LiveFrame src="/spark/photo-library?demo=new-free" width={1440} height={900} title="The workspace template, live" className="rounded-none border-0" />
          </Highlight>

          <Highlight href="/design-system/templates/mobile" title="Page templates, mobile" what="The same six at 375." flush>
            <div className="flex justify-center gap-5 bg-muted p-5">
              <LiveFrame src="/spark?demo=anonymous" width={375} height={700} title="Home on a phone, live" className="w-44 shrink-0" />
              <LiveFrame src="/spark/photo-library?demo=new-free" width={375} height={700} title="A workspace on a phone, live" className="w-44 shrink-0" />
            </div>
          </Highlight>

          <Highlight href="/design-system/paper" title="Paper surface" what="Graphon Labs' pages: the same parts as graphon.ai wears them, square, ink-edged, in Instrument Sans with serif headlines." wide flush>
            <LiveFrame src="/pricing" width={1440} height={620} title="The pricing page on the paper surface, live" className="mx-auto w-full rounded-none border-0" />
          </Highlight>
        </ul>
      </DsSection>

      <DsSection id="principles" title="Principles" note="Six rules that decide most questions before they are asked. The structure follows the GrowAI kit; the color is apple.com's, with one orange.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.title} className="grid content-start gap-1 rounded-lg border bg-card p-4">
              <span className="type-label tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="type-heading-sm">{p.title}</span>
              <span className="type-body-sm text-muted-foreground">{p.body}</span>
            </li>
          ))}
        </ul>
      </DsSection>

      <DsSection id="where" title="Where it lives">
        <Spec
          rows={[
            ["Spec", <><code>DESIGN.md</code> at the root: principles, tokens, a row per component.</>],
            ["Tokens", <><code>src/app/globals.css</code>: colors, radius, shadows and the type utilities.</>],
            ["Components", <><code>src/components/ui/*</code> for primitives, <code>src/components/spark/*</code> for product parts.</>],
            ["This reference", <><code>src/app/design-system/*</code>, built with <code>src/components/design-system/kit.tsx</code>.</>],
            ["Paper file", "“graphon spark”: one page per item in this navigation, in the same order."],
            ["Figma", <>The GrowAI UI kit (<a href="https://www.figma.com/design/R3ZOMJt2L3NOwxyn3junEs" className="underline hover:decoration-2">R3ZOMJt2L3NOwxyn3junEs</a>): the structure and sizes Spark follows since Dec 16, 2026. Its colors are replaced by apple.com&apos;s grays and Spark&apos;s orange.</>],
            ["Missing something?", "Add it to the system first (DESIGN.md, globals.css, this reference, the Paper file), then use it."],
          ]}
        />
        <p className="flex items-center gap-2 type-label">
          <SparkMark className="size-4" /> A concept for Graphon Labs. Spark is their self-serve product.
        </p>
      </DsSection>
    </DsPage>
  )
}
