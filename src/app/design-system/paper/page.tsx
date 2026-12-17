import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ChevronDown, CircleAlert, Info, TriangleAlert } from "lucide-react"
import { SparkLogo, SparkMark } from "@/components/brand/spark-logo"
import { CreditBar } from "@/components/spark/credit-bar"
import { DemoProvider } from "@/components/spark/demo-provider"
import { ExampleCard } from "@/components/spark/example-card"
import { ResizeDemo } from "@/components/spark/resize-demo"
import { CreditPackCard, PlanCard, PlanFeatures, PlanLimits, PlanName, PlanPrice } from "@/components/plan-card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertActions, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Banner, BannerActions, BannerText } from "@/components/ui/banner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { ChoiceGroup, ChoiceItem, ChoicePrice } from "@/components/ui/choice"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Chip, ChipGroup } from "@/components/ui/chip"
import { FileChip } from "@/components/ui/file-chip"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Meter } from "@/components/ui/meter"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Segmented, SegmentedItem, SegmentedNote } from "@/components/ui/segmented"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { getPlan, plans, topUps } from "@/lib/plans"
import { examples } from "@/lib/spark-examples"
import { OptionDemo } from "@/components/design-system/option-demo"
import { TokenStep } from "@/components/design-system/tokens"

export const metadata: Metadata = { title: "Paper surface" }

const core = [
  { name: "Paper", token: "--background", cls: "bg-background" },
  { name: "Card", token: "--card", cls: "bg-card" },
  { name: "Muted", token: "--muted", cls: "bg-muted" },
  { name: "Accent", token: "--accent", cls: "bg-accent" },
  { name: "Border", token: "--border", cls: "bg-border" },
  { name: "Input", token: "--input", cls: "bg-input" },
  { name: "Subtle text", token: "--subtle-foreground", cls: "bg-subtle-foreground" },
  { name: "Muted text", token: "--muted-foreground", cls: "bg-muted-foreground" },
  { name: "Ink", token: "--foreground", cls: "bg-foreground" },
]

const tones = [
  { name: "Video", token: "--tone-video", cls: "bg-tone-video" },
  { name: "Photo", token: "--tone-photo", cls: "bg-tone-photo" },
  { name: "Audio", token: "--tone-audio", cls: "bg-tone-audio" },
  { name: "PDF", token: "--tone-pdf", cls: "bg-tone-pdf" },
  { name: "Text", token: "--tone-text", cls: "bg-tone-text" },
  { name: "Data", token: "--tone-data", cls: "bg-tone-data" },
]

const status = [
  { name: "Go · green", token: "--success", cls: "bg-success", use: "Plenty left, paid, connected: bars, icons" },
  { name: "Slow down · yellow", token: "--warning", cls: "bg-warning", use: "80% used, getting close: bars, icons" },
  { name: "Stop · red", token: "--destructive", cls: "bg-destructive", use: "Out of credits, errors: bars, icons" },
  { name: "Info · pen blue", token: "--info", cls: "bg-info", use: "Neutral notes, tips. The only blue in the system" },
]

// Stage: other people's software around Graphon (the inbox preview). Never Graphon's own UI.
const stage = [
  { name: "Chrome", token: "--stage-chrome", cls: "bg-stage-chrome", use: "Tab strip, selected folder, compose button" },
  { name: "Field", token: "--stage-field", cls: "bg-stage-field", use: "Search, address bar, hover" },
  { name: "Canvas", token: "--stage-canvas", cls: "bg-stage-canvas", use: "Mail app, read rows" },
  { name: "Surface", token: "--stage-surface", cls: "bg-stage-surface", use: "List, unread rows" },
  { name: "Text", token: "--stage-text", cls: "bg-stage-text", use: "Text, active tab" },
  { name: "Muted", token: "--stage-muted", cls: "bg-stage-muted", use: "Secondary text, icons" },
]

// Scale 1 of 2. Fraunces: marketing page headlines only.
const displayScale = [
  { name: "display-2xl", spec: "104 / 0.92 · -0.0175em", use: "Page title", cls: "type-display-2xl", text: "Pricing." },
  { name: "display-xl", spec: "64 / 0.96 · -0.0175em", use: "Long page title, small-screen hero", cls: "type-display-xl", text: "Memory that persists." },
  { name: "display-lg", spec: "56 / 1.0 · -0.012em", use: "Section headline", cls: "type-display-lg", text: "Start free. Pay as you grow." },
  { name: "display-md", spec: "44 / 1.0 · -0.0105em", use: "Prices on the pricing page", cls: "type-display-md", text: "$25 per month" },
  { name: "display-sm", spec: "34 / 1.05 · -0.0105em", use: "Sub-headline, step title", cls: "type-display-sm", text: "What happens when I run out?" },
  { name: "display-xs", spec: "26 / 1.15 · -0.01em", use: "Plan names, marketing card titles", cls: "type-display-xs", text: "Business" },
  { name: "display-2xs", spec: "20 / 1.15 · -0.005em", use: "Nav menu titles", cls: "type-display-2xs", text: "Financial Services" },
]

// Scale 2 of 2. Instrument Sans: the system font. All product UI, and body copy everywhere.
const sansScale = [
  { name: "stat", spec: "40 / 1.0 · 600 · -0.025em · tabular", use: "The big number in product", cls: "type-stat", text: "120 of 125" },
  { name: "heading-xl", spec: "32 / 1.15 · 600 · -0.02em", use: "App page title", cls: "type-heading-xl", text: "Usage" },
  { name: "heading-lg", spec: "24 / 1.2 · 600 · -0.015em", use: "Section title, dialog title", cls: "type-heading-lg", text: "Add 1,000 credits?" },
  { name: "heading-md", spec: "19 / 1.3 · 600 · -0.01em", use: "Card title", cls: "type-heading-md", text: "Credits this week" },
  { name: "heading-sm", spec: "15 / 1.4 · 600 · -0.005em", use: "Banner title, list group title", cls: "type-heading-sm", text: "You've used 80% of this week's credits." },
  { name: "body-lg", spec: "19 / 1.5 · 400", use: "Lede", cls: "type-body-lg", text: "Start free, then pay as your workspace grows." },
  { name: "body", spec: "16 / 1.55 · 400", use: "Body", cls: "type-body", text: "Your files and past answers are safe. New queries pause until credits reset or you add more." },
  { name: "body-sm", spec: "14 / 1.5 · 400", use: "Secondary body, table cells", cls: "type-body-sm text-muted-foreground", text: "At this pace you'll run out on Friday, before credits reset on Monday." },
  { name: "ui", spec: "14 / 1.0 · 500", use: "Buttons, nav, tabs, controls", cls: "type-ui", text: "Continue to checkout" },
  { name: "caption", spec: "13 / 1.45 · 400", use: "Help text, errors, fine print", cls: "type-caption text-muted-foreground", text: "Top-up credits are used after your weekly credits." },
]

// Not a scale: two label styles in Instrument Sans.
const labelStyles = [
  { name: "type-label", spec: "Instrument Sans 12 / 1.5 · 400", use: "Captions, units, metadata", cls: "type-label", text: "Resets Monday · 1 credit = 1 query" },
  { name: "type-key", spec: "Instrument Sans 12 / 1.5 · 500 · 0.06em · caps", use: "Column heads, meter keys", cls: "type-key", text: "Credits used" },
]

const members = [
  { name: "Priya Raman", role: "Admin", used: 212, share: "44%", last: "Today" },
  { name: "Marcus Oyelaran", role: "Member", used: 164, share: "34%", last: "Today" },
  { name: "Lena Fischer", role: "Member", used: 104, share: "22%", last: "Dec 2" },
]

function Section({
  id,
  label,
  title,
  note,
  wide = false,
  children,
}: {
  id: string
  label: string
  title: string
  note?: string
  /** Stack the label above and give the content the full wrap (for plan cards). */
  wide?: boolean
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-foreground">
      <div className={`wrap grid gap-8 pt-8 pb-20 ${wide ? "" : "md:grid-cols-[240px_1fr]"}`}>
        <div>
          <p className="type-label">{label}</p>
          {note && <p className={`mt-3 text-sm text-muted-foreground ${wide ? "max-w-105" : "max-w-50"}`}>{note}</p>}
        </div>
        <div className="min-w-0">
          <h2 className="mb-10 type-display-lg">{title}</h2>
          <div className="grid gap-14">{children}</div>
        </div>
      </div>
    </section>
  )
}

function Group({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div>
      <p className="type-key mb-4 border-b pb-2">{title}</p>
      <div className={className ?? "flex flex-wrap items-center gap-3"}>{children}</div>
    </div>
  )
}

function ScaleTable({
  title,
  rule,
  rows,
}: {
  title: string
  rule: string
  rows: { name: string; spec: string; use: string; cls: string; text: string }[]
}) {
  return (
    <div>
      <div className="mb-1 grid gap-x-8 gap-y-2 border-b border-foreground pb-3 md:grid-cols-[1fr_260px] md:items-end">
        <p className="type-heading-md">{title}</p>
        <p className="type-caption text-muted-foreground">{rule}</p>
      </div>
      {rows.map((t) => (
        <div key={t.name} className="grid items-baseline gap-x-8 gap-y-2 border-b py-5 md:grid-cols-[1fr_260px]">
          {/* truncate hides overflow; display lines are shorter than the glyphs, so pad the clip box
              (and pull it back with a negative margin) to keep descenders and accents whole. */}
          <p className={`${t.cls} -my-[0.2em] min-w-0 truncate py-[0.2em]`}>{t.text}</p>
          <div>
            <p className="type-ui leading-normal">
              <span className="text-[length:var(--text-caption)] font-normal">.{t.name.startsWith("type-") ? t.name : `type-${t.name}`}</span>
            </p>
            <p className="type-label">{t.spec}</p>
            <p className="type-label">{t.use}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** One token on the paper surface: the step it points at is read from the page, never typed here. */
function Swatch({ name, token, cls, use }: { name: string; token: string; cls: string; use?: string }) {
  return (
    <div className="grid gap-2">
      <div className={`h-20 border border-border ${cls}`} />
      <div>
        <p className="text-sm font-medium">{name}</p>
        <p className="type-label">{token}</p>
        <TokenStep token={token} theme="light" surface="paper" />
        {use && <p className="type-label">{use}</p>}
      </div>
    </div>
  )
}

export default function DesignSystemPage() {
  const team = getPlan("team")
  const free = getPlan("free")
  return (
    <div className="flex-1">
      <div className="wrap pt-20 pb-16">
        <p className="type-label mb-5">Graphon · product design system · concept, Dec 2026</p>
        <h1 className="type-display-2xl">Paper &amp; ink.</h1>
        <p className="mt-6 max-w-155 type-body-lg">
          graphon.ai&apos;s brand, translated into a shadcn/ui theme for the product. Every screen in this concept is built from
          the tokens and components on this page.
        </p>
      </div>

      <Section id="color" label="01 · Color" title="Color." note="One saturated color. Cyan means remembered; in product it marks the one thing to do next.">
        <Group title="Core" className="grid grid-cols-3 gap-4 lg:grid-cols-9">
          {core.map((c) => (
            <Swatch key={c.token} {...c} />
          ))}
        </Group>
        <Group title="Cyan" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="grid gap-2">
            <div className="h-20 border border-edge bg-paint" />
            <div>
              <p className="text-sm font-medium">Cyan paint</p>
              <p className="type-label">.bg-paint · marketing stripes only, never behind text</p>
            </div>
          </div>
          <Swatch name="Cyan" token="--brand" cls="bg-brand" />
          <p className="self-center text-sm text-muted-foreground">
            Cyan is Graphon Labs&apos; color on the paper surface: credit that was just added, a recommendation&apos;s edge. Never a button fill, never behind text. Spark&apos;s own brand is orange (see Colors). Status uses the functional palette below.
          </p>
        </Group>
        <Group title="File-type tones" className="grid grid-cols-3 gap-4 lg:grid-cols-5">
          {tones.map((c) => (
            <Swatch key={c.token} {...c} />
          ))}
        </Group>
        <Group title="Status (derived)" className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {status.map((c) => (
            <Swatch key={c.token} {...c} />
          ))}
        </Group>
        <Group title="Stage (derived) · other people's software, for the inbox preview only" className="grid grid-cols-2 gap-4 lg:grid-cols-8">
          {stage.map((c) => (
            <Swatch key={c.token} {...c} />
          ))}
        </Group>
      </Section>

      <Section
        id="type"
        label="02 · Type"
        title="Type."
        note="Two scales that never mix. Fraunces headlines marketing pages. Instrument Sans runs the product."
      >
        <ScaleTable
          title="Scale 1 · Display · Fraunces"
          rule="Marketing page headlines only: landing, pricing, footer. Never in product UI. Weight 400, always with SOFT 100, WONK 1, opsz 144."
          rows={displayScale}
        />
        <ScaleTable
          title="Scale 2 · Sans · Instrument Sans"
          rule="The system font. Every heading, number, control and sentence in the product, plus body copy on marketing pages."
          rows={sansScale}
        />
        <ScaleTable title="Labels · Instrument Sans" rule="Not a scale. Two label styles, used at one size." rows={labelStyles} />
      </Section>

      <Section id="shape" label="03 · Space & shape" title="Square, ruled." note="Radius is 0. Structure comes from 1px rules. Two shadows exist.">
        <Group title="Spacing scale" className="flex flex-wrap items-end gap-6">
          {[4, 8, 12, 16, 24, 32, 56, 96].map((s) => (
            <div key={s} className="grid justify-items-start gap-2">
              <div className="bg-foreground" style={{ width: s, height: s }} />
              <span className="type-label">{s}</span>
            </div>
          ))}
        </Group>
        <Group title="Edges" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Hairline", "1px --border", "border bg-card"],
            ["Ink", "1px --foreground", "border border-foreground bg-background"],
            ["Featured", "1.5px ink + 6px 6px 0 ink", "border-(length:--border-featured) border-foreground bg-card shadow-featured"],
            ["Dashed", "1px dashed muted", "border border-dashed border-muted-foreground"],
          ].map(([name, spec, cls]) => (
            <div key={name} className="grid gap-3">
              <div className={`h-24 ${cls}`} />
              <div>
                <p className="text-sm font-medium">{name}</p>
                <p className="type-label">{spec}</p>
              </div>
            </div>
          ))}
        </Group>
      </Section>

      <Section id="actions" label="04 · Actions" title="Buttons, toggles, tags." note="Hover turns cyan. One brand button per view.">
        <Group title="Button variants">
          <Button>Get started</Button>
          <Button variant="outline">Start free</Button>
          <Button variant="brand">Upgrade to Team</Button>
          <Button variant="secondary">Dismiss</Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="link">See all plans</Button>
          <Button variant="destructive">Cancel plan</Button>
          <Button disabled>Processing</Button>
        </Group>
        <Group title="Sizes">
          <Button size="sm">Top up</Button>
          <Button>Add 1,000 credits</Button>
          <Button size="lg">
            Continue to checkout <ArrowRight className="translate-y-px" />
          </Button>
          <Button size="display">
            Book a demo <ArrowRight className="translate-y-px" />
          </Button>
        </Group>
        <Group title="Segmented toggle">
          <Segmented defaultValue="monthly" aria-label="Billing interval">
            <SegmentedItem value="monthly">Monthly</SegmentedItem>
            <SegmentedItem value="yearly">
              Yearly <SegmentedNote>2 months free</SegmentedNote>
            </SegmentedItem>
          </Segmented>
        </Group>
        <Group title="Tags">
          <Badge variant="brand">Most popular</Badge>
          <Badge>Current plan</Badge>
          <Badge variant="secondary">Monthly</Badge>
          <Badge variant="outline">TBD pricing</Badge>
          <Badge variant="success">Paid</Badge>
          <Badge variant="warning">80% used</Badge>
          <Badge variant="destructive">Out of credits</Badge>
        </Group>
        <Group title="Tag chips">
          <ChipGroup defaultValue="All" aria-label="Filter by field (sample)" className="max-w-full">
            <Chip value="All" count={9}>All</Chip>
            <Chip value="Operations" count={2}>Operations</Chip>
            <Chip value="Finance" count={1}>Finance</Chip>
            <Chip value="Research" count={2}>Research</Chip>
            <Chip value="Media" count={1}>Media</Chip>
          </ChipGroup>
        </Group>
        <Group title="Citation chips">
          <FileChip kind="video">eva-23-helmet-cam.mp4 · 01:42:10</FileChip>
          <FileChip kind="pdf">oven-manual.pdf · p. 14</FileChip>
          <FileChip kind="data">lbo-model.xlsx · Sheet 2 · B14</FileChip>
          <FileChip kind="audio">q3-earnings-call.mp3 · 12:03</FileChip>
          <FileChip kind="text">scouting-notes.md</FileChip>
        </Group>
        <Group title="Menu">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                Acme Robotics <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-56">
              <DropdownMenuLabel className="type-label">Workspace</DropdownMenuLabel>
              <DropdownMenuItem>Usage</DropdownMenuItem>
              <DropdownMenuItem>Billing &amp; plan</DropdownMenuItem>
              <DropdownMenuItem>Members</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Group>
      </Section>

      <Section id="forms" label="05 · Forms" title="Forms." note="Small labels above. Focus is an ink edge, never a glow.">
        <div className="grid max-w-chat gap-x-6 gap-y-5 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="ds-email">Work email</Label>
            <Input id="ds-email" placeholder="you@company.com" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="ds-cap">Monthly top-up cap</Label>
            <Input id="ds-cap" aria-invalid defaultValue="-50" />
            <p className="flex items-center gap-1.5 type-caption text-foreground"><CircleAlert aria-hidden className="size-3.5 shrink-0 text-destructive" strokeWidth={2} />Enter an amount of $10 or more.</p>
          </div>
          <div className="grid gap-1.5">
            <Label>Credit pack</Label>
            <Select defaultValue="1000">
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="500">500 credits</SelectItem>
                <SelectItem value="1000">1,000 credits</SelectItem>
                <SelectItem value="5000">5,000 credits</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="ds-note">Note to your admin</Label>
            <Textarea id="ds-note" placeholder="We ran out during the Q3 review." />
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 sm:col-span-2">
            <label className="flex items-center gap-2.5 text-sm">
              <Switch defaultChecked /> Auto top-up
            </label>
            <label className="flex items-center gap-2.5 text-sm">
              <Checkbox defaultChecked /> Email me at 80%
            </label>
            <RadioGroup defaultValue="monthly" className="flex gap-6">
              <label className="flex items-center gap-2.5 text-sm">
                <RadioGroupItem value="monthly" /> Monthly
              </label>
              <label className="flex items-center gap-2.5 text-sm">
                <RadioGroupItem value="yearly" /> Yearly
              </label>
            </RadioGroup>
          </div>
        </div>
        <div className="mt-10" />
        <Group title="Choice list" className="max-w-140">
          <ChoiceGroup defaultValue="topup" aria-label="How to get more credits">
            <ChoiceItem
              value="topup"
              title="Top up"
              badge={<Badge variant="brand">Recommended</Badge>}
              description="One-time. Keeps 12 months. Your plan stays the same."
              aside={<ChoicePrice amount="$15" note="once" />}
            >
              <Segmented defaultValue="250" aria-label="Pack size" className="w-fit">
                <SegmentedItem value="250" className="h-9 px-3.5">250 · $15</SegmentedItem>
                <SegmentedItem value="500" className="h-9 px-3.5">500 · $25</SegmentedItem>
                <SegmentedItem value="1000" className="h-9 px-3.5">1,000 · $45</SegmentedItem>
              </Segmented>
            </ChoiceItem>
            <ChoiceItem
              value="monthly"
              title="Team, monthly"
              description="6,250 credits a week · 1 TB storage · 10 users"
              aside={<ChoicePrice amount="$100" note="per month" />}
            />
            <ChoiceItem
              value="yearly"
              title="Team, yearly"
              description="$83.33 a month with two months free."
              aside={<ChoicePrice amount="$1,000" note="per year" />}
            />
          </ChoiceGroup>
        </Group>
        <div className="mt-10" />
        <Group title="Choice list · on introductory pricing (proposed)" className="max-w-140">
          <ChoiceGroup defaultValue="monthly" aria-label="Team on introductory pricing">
            <ChoiceItem
              value="monthly"
              title="Team, monthly"
              badge={<Badge variant="brand">Recommended</Badge>}
              description="6,250 credits a week · 1 TB storage · 10 users"
              aside={<ChoicePrice amount="$80" was="$100" note="per month" off="20% off" />}
            />
            <ChoiceItem
              value="yearly"
              title="Team, yearly"
              description="$60 a month. Credits still reset every week."
              aside={<ChoicePrice amount="$720" was="$1,200" note="per year" off="40% off" />}
            />
          </ChoiceGroup>
        </Group>
        <div className="mt-10" />
        <Group title="Options · choose all that apply (sign-up)">
          <OptionDemo />
          <p className="mt-3 max-w-measure type-caption text-muted-foreground">
            Multi-select chips and cards for onboarding questions. Chosen is unmistakable in both themes: a chip fills solid ink, a card
            gets a 2px ink edge and a filled check box. The glow behind them is the sign-up backdrop (<code>--glow</code>), tool surface only.
          </p>
        </Group>
      </Section>

      <Section id="surfaces" label="06 · Surfaces" title="Cards, banners, tabs.">
        <Group title="Cards" className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Default</CardTitle>
              <CardDescription>Card fill, hairline border.</CardDescription>
            </CardHeader>
            <CardContent className="type-label">variant=&quot;default&quot;</CardContent>
          </Card>
          <Card variant="featured">
            <CardHeader>
              <CardTitle>Featured</CardTitle>
              <CardDescription>The recommendation. One per view.</CardDescription>
            </CardHeader>
            <CardContent className="type-label">variant=&quot;featured&quot;</CardContent>
          </Card>
          <Card variant="dashed">
            <CardHeader>
              <CardTitle>Dashed</CardTitle>
              <CardDescription>The lesser or optional choice.</CardDescription>
            </CardHeader>
            <CardContent className="type-label">variant=&quot;dashed&quot;</CardContent>
          </Card>
        </Group>
        <Group title="Boxed banners (inside a panel or a conversation)" className="grid max-w-doc gap-4">
          <Alert variant="info">
            <Info />
            <AlertTitle>You&apos;re halfway through this week&apos;s credits.</AlertTitle>
            <AlertDescription>63 of 125 used. Credits reset Monday.</AlertDescription>
          </Alert>
          <Alert variant="warning">
            <TriangleAlert />
            <AlertTitle>You&apos;ve used 80% of this week&apos;s credits.</AlertTitle>
            <AlertDescription>At this pace you&apos;ll run out on Friday, before credits reset on Monday.</AlertDescription>
            <AlertActions>
              <Button size="sm">Top up</Button>
              <Button size="sm" variant="link">
                See plans
              </Button>
            </AlertActions>
          </Alert>
          <Alert variant="destructive">
            <CircleAlert />
            <AlertTitle>You&apos;re out of credits.</AlertTitle>
            <AlertDescription>
              Your files and past answers are safe. New searches, answers and research runs are paused until Monday.
            </AlertDescription>
            <AlertActions>
              <Button size="sm" variant="brand">
                Add 1,000 credits
              </Button>
              <Button size="sm" variant="link">
                Upgrade instead
              </Button>
            </AlertActions>
          </Alert>
        </Group>
        <Group title="Page banner (under the app bar)" className="grid gap-4">
          <div className="border-x border-t border-foreground">
            <Banner variant="info" dismissible>
              <BannerText title="New: answers from audio.">Spark now reads podcasts and call recordings.</BannerText>
              <BannerActions>
                <Button variant="link" size="sm" className="px-0">
                  See what&apos;s new
                </Button>
              </BannerActions>
            </Banner>
          </div>
          <div className="border-x border-t border-foreground">
            <Banner variant="warning">
              <BannerText title="Running low on credits.">
                At this pace you&apos;ll run out tomorrow, 3 days before they reset. Then new questions pause until Monday.
              </BannerText>
              <BannerActions>
                <Button variant="brand" size="sm">
                  Top up
                </Button>
              </BannerActions>
            </Banner>
          </div>
          <div className="border-x border-t border-foreground">
            <Banner variant="destructive">
              <BannerText title="You're out of credits.">
                Your files and past answers are safe. New questions are paused until Monday, or until you add credits.
              </BannerText>
              <BannerActions>
                <Button size="sm">Top up</Button>
              </BannerActions>
            </Banner>
          </div>
        </Group>
        <Group title="Tabs" className="max-w-doc">
          <Tabs defaultValue="usage">
            <TabsList>
              <TabsTrigger value="usage">Usage</TabsTrigger>
              <TabsTrigger value="billing">Billing &amp; plan</TabsTrigger>
              <TabsTrigger value="invoices">Invoices</TabsTrigger>
            </TabsList>
            <TabsContent value="usage" className="text-sm text-muted-foreground">
              Credits and storage for this week.
            </TabsContent>
            <TabsContent value="billing" className="text-sm text-muted-foreground">
              Your plan, payment method and auto top-up.
            </TabsContent>
            <TabsContent value="invoices" className="text-sm text-muted-foreground">
              Every receipt, newest first.
            </TabsContent>
          </Tabs>
        </Group>
        <Group title="Accordion" className="max-w-doc">
          <Accordion type="single" collapsible defaultValue="a">
            <AccordionItem value="a">
              <AccordionTrigger>What is a credit?</AccordionTrigger>
              <AccordionContent>
                One credit is one query: a search, an answer or a research run. Uploading, storing and browsing your
                files doesn&apos;t use credits.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>Do unused credits roll over?</AccordionTrigger>
              <AccordionContent>
                Weekly credits reset every Monday and don&apos;t roll over. Top-up credits do carry over, for 12
                months.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Group>
      </Section>

      <Section wide id="plans" label="07 · Plans" title="Plan cards." note="Rebuilt from graphon.ai/pricing with the same structure, in components.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans
            .filter((p) => p.id !== "free")
            .map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
        </div>
        <Card variant="dashed" className="grid items-center gap-4 px-6 py-6.5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="grid gap-3">
            <PlanName plan={free} />
            <PlanPrice plan={free} />
          </div>
          <PlanLimits plan={free} />
          <PlanFeatures plan={free} />
          <Button variant="outline" className="w-full">
            {free.cta}
          </Button>
        </Card>
        <Group title="On introductory pricing (proposed)" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans
            .filter((p) => p.id !== "free")
            .map((p) => (
              <PlanCard key={p.id} plan={p} intro />
            ))}
        </Group>
        <Group title="Credit packs (proposed)" className="grid gap-4 sm:grid-cols-3">
          {topUps.map((pack) => (
            <CreditPackCard key={pack.id} pack={pack} />
          ))}
        </Group>
      </Section>

      <Section id="usage" label="08 · Usage" title="Meters." note="Ink until 80%, mustard from 80%, red at the limit. Cyan is credit you just added.">
        <div className="grid max-w-doc gap-8">
          <Meter label="Credits" used={15} total={125} hint="Resets Monday · 1 credit = 1 query" />
          <Meter label="Credits" used={63} total={125} ticks />
          <Meter label="Credits" used={120} total={125} ticks hint="At this pace you'll run out tomorrow." />
          <Meter label="Credits" used={125} total={125} hint="Out of credits. New queries are paused until Monday." />
          <Meter label="Credits" used={125} total={375} added={250} hint="250 credits added today. They don't expire at reset." />
          <Meter label="Storage" used={38} total={100} unit="GB" />
        </div>
        <Card variant="plain" className="max-w-doc gap-5 px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="type-key">Personal · monthly</p>
              <p className="mt-2 type-stat">
                120 <span className="type-heading-md font-normal text-muted-foreground">of 125 credits</span>
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Top up</Button>
              <Button variant="brand">Upgrade to {team.name}</Button>
            </div>
          </div>
          <Meter label="This week" used={120} total={125} ticks hint="4 days in · resets Monday · about 1 day of credits left at this pace" />
        </Card>
      </Section>

      <Section id="spark" label="09 · Spark" title="Shell, credit bar, examples." note="The app is a side nav for your work (New Spark, which is home, then projects, pinned, recent, workspace), collapsible to a rail and resizable; a top bar for plan things (Pricing, credits, sign-up); the conversation (never under 480); and a resizable right pane that follows it. Click a credit bar: the credit panel slides in from the right.">
        <Group title="Spark logo · wordmark in the corner, the mark everywhere else" className="grid gap-3">
          {(["light", "dark"] as const).map((theme) => (
            <div
              key={theme}
              data-surface="tool"
              data-theme={theme}
              className="flex flex-wrap items-center gap-8 border bg-background p-5 text-foreground"
            >
              <SparkLogo />
              <SparkLogo by />
              <SparkMark className="size-6" />
              <span className="flex items-center gap-2 type-body-sm">
                <SparkMark thinking className="size-4" /> Reading 4 files…
              </span>
            </div>
          ))}
          <p className="type-caption text-muted-foreground">
            Graphon Labs is to Spark what Anthropic is to Claude, and the logo is used the way Claude uses its own: the wordmark alone in the top-left corner (15px caps, the p hanging below the line); the mark beside the home heading, under the latest answer, turning while Spark reads, at the top of the collapsed rail (it becomes the open button on hover) and as the tab icon. &ldquo;by Graphon Labs&rdquo; is for places that introduce the product. Drawn in the current text color: ink on light, paper on dark.
          </p>
        </Group>

        <Group title="Surfaces · the same parts on paper (marketing) and in the tool (Spark)" className="grid gap-3">
          <div className="grid gap-4 md:grid-cols-2">
            {(["paper", "tool"] as const).map((surface) => (
              <div key={surface} data-surface={surface === "tool" ? "tool" : undefined} data-theme="light" className="grid content-start gap-4 border bg-background p-5">
                <p className="type-key">{surface === "tool" ? "Tool · data-surface=\"tool\"" : "Paper · default"}</p>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm">Continue</Button>
                  <Button size="sm" variant="outline">Cancel</Button>
                  <Badge variant="outline">Concept</Badge>
                </div>
                <Input placeholder="Search your files" />
                <Card variant="plain" className="py-4">
                  <CardContent className="px-4 type-body-sm">A card: corners and edge follow the surface.</CardContent>
                </Card>
              </div>
            ))}
          </div>
          <p className="type-caption text-muted-foreground">
            Tool (Spark, since Dec 16, 2026): apple.com&apos;s grays, Inter Display, 8px controls in 12px cards on a 16px white canvas, gray edges and hairlines, raised buttons, no cyan stripe on menus, an orange focus ring and one orange button per view. Spark also follows Light / Dark / Match system from the account menu.
          </p>
        </Group>

        <Group title="Resize handle · on the side nav and each right pane" className="grid gap-3">
          <ResizeDemo />
        </Group>
        <Group title="Credit bar (in the top bar) · visitor, 20%, 80%, out, topped up" className="flex flex-wrap items-center gap-3">
          {(["anonymous", "p20", "p80", "p100", "topped"] as const).map((id) => (
            <DemoProvider key={id} initial={id}>
              <CreditBar />
            </DemoProvider>
          ))}
        </Group>
        <Group title="Example card with cover and file-mix bar · full, and compact for the right pane" className="grid gap-4 sm:grid-cols-3">
          {examples.slice(0, 2).map((e) => (
            <ExampleCard key={e.slug} example={e} />
          ))}
          <ExampleCard example={examples[2]} compact />
        </Group>
        <Group title="Email" className="grid max-w-doc gap-3">
          <p className="type-body-sm text-muted-foreground">
            Emails left this surface on Dec 17, 2026: they are Spark&apos;s, so they wear Spark&apos;s look (a white card, hairlines, one
            orange button, Inter). They take Spark&apos;s tokens as literal values (<code className="type-key">src/lib/email-tokens.ts</code>), in tables and
            inline styles. Every one opens with thanks, shows used and left, offers one thing to try, three community examples
            with what they cost, and a feedback line.
          </p>
          <iframe src="/emails/usage-80/html" title="80% used email" className="h-287.5 w-full max-w-170 border border-input" />
          <Link href="/emails" className="w-fit type-label underline hover:text-foreground">
            All nine emails at /emails
          </Link>
        </Group>
      </Section>

      <Section id="data" label="10 · Data" title="Tables.">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Role</TableHead>
              <TableHead className="text-right">Credits used</TableHead>
              <TableHead className="text-right">Share</TableHead>
              <TableHead className="text-right">Last active</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((m) => (
              <TableRow key={m.name}>
                <TableCell className="font-medium">{m.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{m.role}</Badge>
                </TableCell>
                <TableCell className="text-right text-[length:var(--text-caption)] tabular-nums">{m.used}</TableCell>
                <TableCell className="text-right text-[length:var(--text-caption)] tabular-nums">{m.share}</TableCell>
                <TableCell className="text-right text-muted-foreground">{m.last}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>

      <footer className="border-t border-foreground">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-[length:var(--text-caption)]">
          <span>graphon · persistent intelligence</span>
          <span className="text-muted-foreground">Concept by Chris Daltas. Not an official Graphon page.</span>
        </div>
      </footer>
    </div>
  )
}
