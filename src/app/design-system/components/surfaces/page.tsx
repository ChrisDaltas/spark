import type { Metadata } from "next"
import { Ellipsis } from "lucide-react"
import { DialogOpen, SheetOpen } from "@/components/design-system/demos"
import { DsPage, DsSection, Rules, Spec, Specimen, States } from "@/components/design-system/kit"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselControls, CarouselItem, CarouselTrack } from "@/components/ui/carousel"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Empty } from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const metadata: Metadata = { title: "Surfaces" }

const members = [
  { name: "Maya Ortiz", role: "Admin", used: "212", share: "44%", last: "Today" },
  { name: "Sam Lee", role: "Member", used: "168", share: "35%", last: "Yesterday" },
  { name: "Priya Nair", role: "Member", used: "100", share: "21%", last: "Dec 2" },
]

function Head() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead>Member</TableHead>
        <TableHead>Role</TableHead>
        <TableHead className="text-right">Credits used</TableHead>
        <TableHead className="text-right">Last active</TableHead>
      </TableRow>
    </TableHeader>
  )
}

export default function SurfacesPage() {
  return (
    <DsPage
      group="Components"
      title="Surfaces"
      lede="What content sits on and in: the canvas, cards, dialogs, sheets, tabs, accordions, tables and rows that scroll sideways. Structure comes from 1px hairlines; only layers that float get a shadow. Corners step down as things nest: canvas 16, card 12, control 8."
    >
      <DsSection id="card" title="Card" note="card.tsx. Four looks. A card groups one thing on the canvas; don't put cards inside cards (a row or a well inside one takes 8px).">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { v: "default", title: "Default", body: "Card ground, a quiet border. Most content." },
            { v: "featured", title: "Featured", body: "A 1.5px orange edge and a soft orange halo. The one recommendation." },
            { v: "dashed", title: "Dashed", body: "The lesser or optional choice; a drop target." },
            { v: "plain", title: "Plain", body: "The shell gray with an edge: a well on the canvas." },
          ].map((c) => (
            <Card key={c.v} variant={c.v as "default"}>
              <CardHeader>
                <CardTitle>{c.title}</CardTitle>
                <CardDescription>{c.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <Specimen title="Nesting" note="the gray shell, the 16px canvas with a hairline, a 12px card on it, 8px controls in the card" flush className="bg-background p-3">
          <div className="grid gap-4 rounded-xl border bg-card p-5 shadow-canvas">
            <div className="grid gap-1">
              <p className="type-heading-lg">Billing and plan</p>
              <p className="type-body-sm text-muted-foreground">The canvas: where a page&apos;s work sits.</p>
            </div>
            <div className="grid gap-3 rounded-lg border p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div className="grid gap-1.5">
                <p className="type-heading-md">Auto top-up</p>
                <Input aria-label="Monthly limit" defaultValue="$45 a month" />
              </div>
              <Button variant="outline">Save limit</Button>
            </div>
          </div>
        </Specimen>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Personal</CardTitle>
              <CardDescription>125 credits a week · 100 GB</CardDescription>
              <CardAction>
                <Badge variant="secondary">Current plan</Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <p className="type-body-sm text-muted-foreground">You used 120 of 125 credits by Thursday. A top-up covers the rest of the week.</p>
            </CardContent>
            <CardFooter className="gap-2">
              <Button size="sm">Top up</Button>
              <Button size="sm" variant="outline">Change plan</Button>
            </CardFooter>
          </Card>
          <Spec
            first={120}
            rows={[
              ["Anatomy", "12px radius, a 1px hairline on the canvas color, 24px padding. Header (title 18/500, one muted line, an action on the right), content, footer."],
              ["Spacing", "24px between header, content and footer. 16px between cards in a grid."],
              ["Clickable", "A card that is a link takes the edge gray on hover and the orange focus outline. The whole card is the target."],
              ["Loading", "Keep the card's frame and replace its text with skeleton lines."],
            ]}
          />
        </div>
      </DsSection>

      <DsSection id="dialog" title="Dialog and sheet" note="dialog.tsx and sheet.tsx. Shown open, mounted inside the frame. A dialog asks one question; a sheet holds a side task without leaving the page.">
        <div className="grid gap-4 lg:grid-cols-2">
          <figure className="grid content-start gap-2">
            <DialogOpen />
            <figcaption className="type-label">
              <span className="font-medium text-foreground">Dialog, open</span> · 440px, 16px corners, 28px padding, title 24/600, one muted line, a 32px close button on the title line, actions right-aligned with the primary last
            </figcaption>
          </figure>
          <figure className="grid content-start gap-2">
            <SheetOpen />
            <figcaption className="type-label">
              <span className="font-medium text-foreground">Sheet, open</span> · 320px from the right; header, scrolling body, footer pinned
            </figcaption>
          </figure>
        </div>
        <Spec
          first={120}
          rows={[
            ["Ground", "Popover ground (white; gray-900 in dark, a step above the canvas), edge outline, float shadow, 16px radius. No stripe on top in Spark. The page behind dims to 40% ink (60% black in dark)."],
            ["Closing", "Esc, the close button, or a click outside. Focus returns to what opened it."],
            ["Phone", "A dialog becomes full width with 16px margins. A sheet takes the full width under 400px."],
            ["Destructive", "The dialog names the thing and says what is kept: Disconnect Photo Library? Your photos stay where they are."],
          ]}
        />
      </DsSection>

      <DsSection id="tabs" title="Tabs and accordion" note="tabs.tsx and accordion.tsx. Tabs switch between views of one thing. An accordion folds away detail most people don't need.">
        <States
          title="Tab"
          cols={["Rest", "Hover", "Focus", "Active", "Disabled"]}
          first={120}
          rows={[
            {
              label: "Tab",
              note: "14/500, 2px ink line",
              cells: ["", "hover", "focus", "active", "disabled"].map((s) => (
                <Tabs key={s} defaultValue={s === "active" ? "a" : "none"}>
                  <TabsList className="border-b-0">
                    <TabsTrigger value="a" data-show={s === "hover" || s === "focus" ? s : undefined} disabled={s === "disabled"}>
                      Invoices
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              )),
            },
          ]}
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="Tabs" note="28px between tabs; the line sits on the list's border">
            <Tabs defaultValue="usage">
              <TabsList>
                <TabsTrigger value="usage">Usage</TabsTrigger>
                <TabsTrigger value="invoices">Invoices</TabsTrigger>
                <TabsTrigger value="members">Members</TabsTrigger>
                <TabsTrigger value="audit" disabled>Audit log</TabsTrigger>
              </TabsList>
              <TabsContent value="usage" className="type-body-sm text-muted-foreground">120 of 125 credits used this week.</TabsContent>
              <TabsContent value="invoices" className="type-body-sm text-muted-foreground">Three invoices, all paid.</TabsContent>
              <TabsContent value="members" className="type-body-sm text-muted-foreground">Three people share this plan.</TabsContent>
            </Tabs>
          </Specimen>
          <Specimen title="Accordion" note="closed, open, and focus on the third">
            <Accordion type="single" collapsible defaultValue="b">
              <AccordionItem value="a">
                <AccordionTrigger>What happens when I run out?</AccordionTrigger>
                <AccordionContent>New Sparks pause. Your files and past results stay.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="b">
                <AccordionTrigger>Do top-up credits expire?</AccordionTrigger>
                <AccordionContent>No. They carry over until you use them.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="c">
                <AccordionTrigger data-show="focus">Can I change plans mid-month?</AccordionTrigger>
                <AccordionContent>Yes. You pay the difference for the days left.</AccordionContent>
              </AccordionItem>
            </Accordion>
          </Specimen>
        </div>
      </DsSection>

      <DsSection id="table" title="Table" note="table.tsx. The GrowAI kit's table: a 40px head band in the shell gray with 12px medium keys over an edge line, hairlines between rows, no zebra, a soft fill on hover. Numbers are right-aligned with tabular figures. Long text wraps in Spark so a table fits a phone.">
        <Specimen title="Rows" note="the second row is hovered" flush>
          <Table>
            <Head />
            <TableBody>
              {members.map((m, i) => (
                <TableRow key={m.name} data-show={i === 1 ? "hover" : undefined}>
                  <TableCell>
                    <span className="flex items-center gap-2.5 font-medium">
                      <Avatar name={m.name} size="sm" tone={i === 0 ? "ink" : "muted"} /> {m.name}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{m.role}</Badge>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{m.used}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{m.last}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Specimen>
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="Loading" note="keep the head; three skeleton rows" flush>
            <Table>
              <Head />
              <TableBody>
                {[0, 1, 2].map((i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-3.5 w-28" /></TableCell>
                    <TableCell><Skeleton className="h-3.5 w-14" /></TableCell>
                    <TableCell><Skeleton className="ml-auto h-3.5 w-10" /></TableCell>
                    <TableCell><Skeleton className="ml-auto h-3.5 w-16" /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Specimen>
          <Specimen title="Empty" note="keep the head; one cell across every column" flush>
            <Table>
              <Head />
              <TableBody>
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={4} className="p-0">
                    <Empty size="sm" title="No members yet" description="Invite someone to share this plan.">
                      <Button size="sm" variant="outline">Invite people</Button>
                    </Empty>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Specimen>
        </div>
      </DsSection>

      <DsSection id="carousel" title="Carousel" note="carousel.tsx. A row that scrolls sideways when there are more things than fit. The cover page uses one for each part of the work.">
        <Specimen title="A row of cards" note="the last card in view is cut by the edge; the left arrow is quiet at the start" className="overflow-hidden">
          <Carousel label="Sources">
            <div className="flex items-end justify-between gap-4">
              <div className="grid gap-1">
                <h3 className="type-heading-md">Sources</h3>
                <p className="type-body-sm text-muted-foreground">Title on the left, the controls on the right.</p>
              </div>
              <CarouselControls />
            </div>
            <CarouselTrack>
              {[
                ["Photo Library", "86 items"],
                ["Health", "4.2M records"],
                ["Garmin", "312 rides"],
                ["Recipes", "214 videos"],
                ["Client list", "1,840 rows"],
                ["Blueprints", "62 drawings"],
                ["Voice notes", "97 recordings"],
              ].map(([name, meta]) => (
                <CarouselItem key={name} className="w-56">
                  <Card>
                    <CardHeader>
                      <CardTitle>{name}</CardTitle>
                      <CardDescription>{meta}</CardDescription>
                    </CardHeader>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselTrack>
          </Carousel>
        </Specimen>
        <Spec
          first={120}
          rows={[
            ["Header", "The title on the left. On the right, any Open button, then previous and next: outline icon buttons, 32px."],
            ["Items", "A fixed width each, 16px apart. They snap to the left edge. Size them so the last one in view is cut off."],
            ["Moving", "Touch, trackpad, or the arrow keys once the row has focus. A button moves it by 90% of its width."],
            ["Ends", "The button for a direction with nothing left is disabled. The row does not loop."],
            ["Phone", "The row runs to both screen edges; the first item lines up with the page margin."],
            ["Never", "No autoplay, no dots, no fade on the edge. The buttons always glide."],
          ]}
        />
      </DsSection>

      <DsSection id="small" title="Avatar, list row and divider" note="avatar.tsx, separator.tsx. The small parts lists are made of.">
        <div className="grid gap-4 lg:grid-cols-3">
          <Specimen title="Avatar" note="initials; ink for you, muted for others" className="grid content-start gap-4">
            <div className="flex items-center gap-3">
              <Avatar name="Maya Ortiz" size="lg" />
              <Avatar name="Maya Ortiz" />
              <Avatar name="Maya Ortiz" size="sm" />
            </div>
            <div className="flex items-center gap-3">
              <Avatar name="Sam Lee" size="lg" tone="muted" />
              <Avatar name="Sam Lee" tone="muted" />
              <Avatar name="Sam Lee" size="sm" tone="muted" />
            </div>
            <p className="type-label">lg 40 · default 32 · sm 24</p>
          </Specimen>
          <Specimen title="List row" note="40px; rest, hover, selected" className="grid content-start gap-0.5 p-3">
            {[
              { name: "Photo Library", meta: "86 items", show: undefined, on: false },
              { name: "Health", meta: "4.2M records", show: "hover", on: false },
              { name: "Garmin", meta: "312 rides", show: undefined, on: true },
            ].map((r) => (
              <div
                key={r.name}
                data-show={r.show}
                className={`flex h-10 items-center gap-2.5 rounded-md px-2.5 hover:bg-accent ${r.on ? "bg-accent font-medium" : ""}`}
              >
                <span className="min-w-0 flex-1 truncate type-body-sm">{r.name}</span>
                <span className="type-label">{r.meta}</span>
                <Ellipsis className="size-4 text-muted-foreground" />
              </div>
            ))}
          </Specimen>
          <Specimen title="Divider" note="1px border color; horizontal and vertical" className="grid content-start gap-4">
            <p className="type-body-sm">Weekly credits</p>
            <Separator />
            <div className="flex h-5 items-center gap-3 type-body-sm">
              <span>Docs</span>
              <Separator orientation="vertical" />
              <span>Pricing</span>
              <Separator orientation="vertical" />
              <span>Support</span>
            </div>
          </Specimen>
        </div>
        <Rules
          yes={["Separate with a hairline or with space, not both.", "Keep a dialog to one question and two buttons.", "Right-align numbers and keep units in the column head."]}
          no={["Nest a card in a card.", "Open a dialog from a dialog.", "Use tabs for steps in a flow. Steps are pages."]}
        />
      </DsSection>
    </DsPage>
  )
}
