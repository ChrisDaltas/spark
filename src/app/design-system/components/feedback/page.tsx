import type { Metadata } from "next"
import { CircleAlert, CircleCheck, CloudOff, Images, Info, OctagonX, SearchX, TriangleAlert, Unplug, X } from "lucide-react"
import { SparkMark } from "@/components/brand/spark-logo"
import { ToastDemo } from "@/components/design-system/demos"
import { DsPage, DsSection, Rules, Spec, Specimen } from "@/components/design-system/kit"
import { Alert, AlertActions, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Banner, BannerActions, BannerText } from "@/components/ui/banner"
import { Button } from "@/components/ui/button"
import { Empty } from "@/components/ui/empty"
import { Meter } from "@/components/ui/meter"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"

export const metadata: Metadata = { title: "Feedback" }

/** A toast as sonner draws it, held still: popover ground, edge, float shadow, status on the icon. */
function ToastStill({ icon, title, description, action }: { icon?: React.ReactNode; title: string; description?: string; action?: string }) {
  return (
    <div className="flex w-full max-w-89 items-center gap-2 rounded-lg border border-edge bg-popover p-4 text-popover-foreground shadow-float">
      {icon}
      <div className="grid min-w-0 flex-1 gap-0.5">
        <p className="text-sm font-medium">{title}</p>
        {description && <p className="text-[length:var(--text-caption)] text-muted-foreground">{description}</p>}
      </div>
      {action && <Button size="xs" variant="outline">{action}</Button>}
    </div>
  )
}

export default function FeedbackPage() {
  return (
    <DsPage
      group="Components"
      title="Feedback"
      lede="How Spark tells a person what is happening: notes that need an answer, short confirmations, how much is left, waiting, and nothing here yet. Status color is always a bar or an icon beside ink text."
    >
      <DsSection id="which" title="Which one to use">
        <Spec
          first={132}
          rows={[
            ["Alert", "Something in this part of the page needs attention or a decision. Stays until it is resolved."],
            ["Banner", "Something about the whole account, under the top bar on every page: 80% used, out of credits."],
            ["Toast", "A short confirmation of something the person just did. Leaves by itself after four seconds."],
            ["Meter", "How much of a limit is used: credits, storage, free tries."],
            ["Spinner, skeleton", "Waiting. A spinner for an action in a button or a line; a skeleton for content that is loading."],
            ["Empty", "Nothing here yet, nothing found, not connected, or something failed. Always offers the next step."],
          ]}
        />
      </DsSection>

      <DsSection id="alert" title="Alert" note="alert.tsx. The GrowAI kit's soft box: 12px corners, a hairline, the muted ground (the brand one on soft orange). Status rides on the leading icon in the status color, or on an 8px dot on the title line when there is no icon. Title 16/500, body 14 muted, then at most two actions. On paper the same component has an ink edge and a 4px status bar.">
        <div className="grid gap-4 lg:grid-cols-2">
          <Alert>
            <AlertTitle>Checkout opens on Stripe</AlertTitle>
            <AlertDescription>You&apos;ll come back here when you&apos;re done.</AlertDescription>
          </Alert>
          <Alert variant="info">
            <AlertTitle>Your credits reset on Monday</AlertTitle>
            <AlertDescription>Top-up credits carry over; weekly credits don&apos;t.</AlertDescription>
          </Alert>
          <Alert variant="success">
            <AlertTitle>250 credits added</AlertTitle>
            <AlertDescription>They&apos;re used after your weekly credits run out.</AlertDescription>
            <AlertActions>
              <Button size="sm" variant="outline">View receipt</Button>
            </AlertActions>
          </Alert>
          <Alert variant="warning">
            <TriangleAlert />
            <AlertTitle>You&apos;ve used 80% of this week&apos;s credits</AlertTitle>
            <AlertDescription>At this pace you&apos;ll run out on Friday.</AlertDescription>
            <AlertActions>
              <Button size="sm">Top up</Button>
              <Button size="sm" variant="link">Compare plans</Button>
            </AlertActions>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle>You&apos;re out of credits</AlertTitle>
            <AlertDescription>Your files and past results are safe. New Sparks are paused until Monday.</AlertDescription>
            <AlertActions>
              <Button size="sm">Top up 250 credits</Button>
              <Button size="sm" variant="link">Upgrade</Button>
            </AlertActions>
          </Alert>
          <Alert variant="brand">
            <AlertTitle>Spark found 3 more first days of school</AlertTitle>
            <AlertDescription>From albums you connected yesterday.</AlertDescription>
            <AlertActions>
              <Button size="sm" variant="outline">Add them</Button>
            </AlertActions>
          </Alert>
        </div>
        <p className="type-label">default · info · success · warning (with its icon) · destructive · brand. Without an icon, the status is the dot on the title line.</p>
      </DsSection>

      <DsSection id="banner" title="Banner" note="banner.tsx. A full-width strip on the canvas under the top bar, a hairline under it. A status icon, one sentence (an ink title, then muted text) and one action, which stays ink: the banner is chrome, and the page carries the view's orange button. A note can be dismissed; a warning stays until it is resolved.">
        <Specimen flush className="overflow-hidden">
          <Banner dismissible>
            <BannerText title="Your weekly credits reset on Monday.">Top-up credits carry over.</BannerText>
          </Banner>
          <Banner variant="info" dismissible>
            <Info aria-hidden className="size-4 shrink-0 text-info" />
            <BannerText title="Photo Library finished reading.">86 items are ready to search.</BannerText>
            <BannerActions>
              <Button size="sm" variant="outline">Open</Button>
            </BannerActions>
          </Banner>
          <Banner variant="warning">
            <TriangleAlert aria-hidden className="size-4 shrink-0 text-warning" />
            <BannerText title="You've used 80% of your credits.">At this pace you&apos;ll run out on Friday.</BannerText>
            <BannerActions>
              <Button size="sm">Top up</Button>
            </BannerActions>
          </Banner>
          <Banner variant="destructive">
            <CircleAlert aria-hidden className="size-4 shrink-0 text-destructive" />
            <BannerText title="You're out of credits.">Your data is safe. New Sparks are paused until Monday.</BannerText>
            <BannerActions>
              <Button size="sm">Get credits</Button>
            </BannerActions>
          </Banner>
          <Banner variant="brand" className="border-b-0">
            <CircleCheck aria-hidden className="size-4 shrink-0 text-brand" />
            <BannerText title="250 credits added.">Used after your weekly credits.</BannerText>
          </Banner>
        </Specimen>
        <p className="type-label">default (dismissible) · info · warning · destructive · brand. In Spark the status icon carries the color (paper draws a 4px bar instead). On a phone the action wraps under the sentence.</p>
      </DsSection>

      <DsSection id="toast" title="Toast" note="sonner.tsx. Bottom centre, one at a time, four seconds. Use toast() from sonner. Never for errors a person must fix.">
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="Kinds" note="held still for reference" className="grid justify-items-start gap-3 bg-card">
            <ToastStill title="Link copied" />
            <ToastStill icon={<CircleCheck className="size-4 text-success" />} title="Photo Library connected" description="86 items from Favorites." />
            <ToastStill icon={<Info className="size-4 text-info" />} title="Credits reset on Monday" />
            <ToastStill icon={<TriangleAlert className="size-4 text-warning" />} title="5 credits left this week" action="Top up" />
            <ToastStill icon={<OctagonX className="size-4 text-destructive" />} title="Couldn't reach Garmin" description="Try again in a minute." action="Retry" />
            <ToastStill icon={<Spinner />} title="Reading 86 items…" />
          </Specimen>
          <div className="grid content-start gap-4">
            <Specimen title="Try it" note="fires the real toast">
              <ToastDemo />
            </Specimen>
            <Spec
              first={120}
              rows={[
                ["Anatomy", "356px wide at most, 16px padding, 12px radius, edge outline, float shadow. Title 14/500; one muted line under it."],
                ["Wording", "Past tense, what happened: Link copied, Photo Library disconnected. No full stop."],
                ["Action", "At most one, and only to undo or retry."],
              ]}
            />
          </div>
        </div>
      </DsSection>

      <DsSection id="meter" title="Meter and progress" note="meter.tsx and progress.tsx. Round, 8px tall, on a gray track. The meter is brand orange until 80%, then amber (warning), then red at the limit; the numbers stay ink. Credit just added is a pale orange segment at the end. Progress is orange.">
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="Meter by level" className="grid gap-6">
            <Meter label="Credits" used={25} total={125} hint="Resets Monday" />
            <Meter label="Credits" used={100} total={125} hint="At this pace you'll run out on Friday" />
            <Meter label="Credits" used={125} total={125} hint="New Sparks are paused until Monday" />
            <Meter label="Credits" used={125} total={375} added={250} hint="250 added today" />
          </Specimen>
          <div className="grid content-start gap-4">
            <Specimen title="Other units" className="grid gap-6">
              <Meter label="Storage" used={42} total={100} unit="GB" />
              <Meter label="Free tries" used={4} total={5} ticks hint="1 free try left" />
            </Specimen>
            <Specimen title="Progress" note="a task with a known length: reading files, uploading" className="grid gap-4">
              {[0, 40, 100].map((v) => (
                <div key={v} className="grid grid-cols-[minmax(0,1fr)_40px] items-center gap-4">
                  <Progress value={v} aria-label={`Reading files, ${v}%`} />
                  <span className="text-right type-label tabular-nums">{v}%</span>
                </div>
              ))}
            </Specimen>
          </div>
        </div>
      </DsSection>

      <DsSection id="loading" title="Loading" note="spinner.tsx, skeleton.tsx and the Spark mark. Pick by what is being waited for.">
        <div className="grid gap-4 lg:grid-cols-3">
          <Specimen title="Spinner" note="an action: in a button, or beside one line" className="grid content-start gap-4">
            <div className="flex items-center gap-3">
              <Button disabled aria-busy>
                <Spinner /> Connecting
              </Button>
              <Button variant="outline" size="sm" disabled aria-busy>
                <Spinner /> Saving
              </Button>
            </div>
            <p className="flex items-center gap-2 type-body-sm text-muted-foreground">
              <Spinner /> Reading 86 items…
            </p>
          </Specimen>
          <Specimen title="Spark is reading" note="the mark turns while Spark works on a prompt" className="grid content-start gap-4">
            <p className="flex items-center gap-2.5 type-body-sm">
              <SparkMark thinking className="size-5" /> Looking through 8,412 files…
            </p>
            <p className="type-body-sm text-muted-foreground">Only for Spark&apos;s own work. Everything else uses the spinner.</p>
          </Specimen>
          <Specimen title="Skeleton" note="content: the shape of what is coming" className="grid content-start gap-3">
            <div className="flex items-center gap-3">
              <Skeleton className="size-8 rounded-full" />
              <div className="grid flex-1 gap-1.5">
                <Skeleton className="h-3.5 w-2/5" />
                <Skeleton className="h-3 w-3/5" />
              </div>
            </div>
            <Skeleton className="aspect-video w-full rounded-md" />
            <Skeleton className="h-3.5 w-4/5" />
            <Skeleton className="h-3.5 w-3/5" />
          </Specimen>
        </div>
        <Spec
          first={120}
          rows={[
            ["Under 300ms", "Show nothing. A flash of loading is worse than a short wait."],
            ["Up to 2s", "A spinner in the button that was pressed, or skeletons in place of the content."],
            ["Longer", "Say what is happening and how far along it is: a line of text, or Progress when the length is known."],
            ["Motion", "Spinner, skeleton and the mark always move. Spark doesn't hold them still for a reduced-motion setting."],
          ]}
        />
      </DsSection>

      <DsSection id="empty" title="Empty states" note="empty.tsx. An icon, a title, one line, and the next step. Centred in the space it fills.">
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="First run" note="the Spark mark, and the way in" flush>
            <Empty icon={<SparkMark className="size-8" />} title="Nothing here yet" description="Connect a source and what you make will show up here.">
              <Button>Connect a source</Button>
              <Button variant="ghost">Try a sample</Button>
            </Empty>
          </Specimen>
          <Specimen title="Nothing found" note="say what was searched, offer a way out" flush>
            <Empty icon={<SearchX />} title="No moments match “regatta”" description="Try a broader description, or search all your sources.">
              <Button variant="outline">Clear search</Button>
            </Empty>
          </Specimen>
          <Specimen title="Not connected" flush>
            <Empty icon={<Unplug />} title="Garmin isn't connected" description="Connect it to find rides, runs and sleep by describing them.">
              <Button>Connect Garmin</Button>
            </Empty>
          </Specimen>
          <Specimen title="Something failed" note="what happened, that nothing was lost, and retry" flush>
            <Empty icon={<CloudOff />} title="Couldn't load your sources" description="Your data is safe. Check your connection and try again.">
              <Button variant="outline">Try again</Button>
            </Empty>
          </Specimen>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <Specimen title="Small" note="size=&quot;sm&quot;, for panes and cards" flush>
            <Empty size="sm" icon={<Images />} title="No photos yet" description="Photos you connect appear here." />
          </Specimen>
          <Specimen title="Small, with an action" flush>
            <Empty size="sm" icon={<X />} title="No keys" description="Create one to use the API.">
              <Button size="sm" variant="outline">Create a key</Button>
            </Empty>
          </Specimen>
          <Specimen title="In a table" note="one cell across every column" flush>
            <Empty size="sm" title="No invoices yet" description="Your first one appears after you pay." />
          </Specimen>
        </div>
        <Rules
          yes={["Say what happens next and offer one way to do it.", "Tell people their data is safe whenever something stops.", "Keep a toast to one short line in the past tense."]}
          no={["Show a blank area with no words.", "Use a toast for an error that needs fixing. Use an alert where the problem is.", "Stack banners. Show the most serious one."]}
        />
      </DsSection>
    </DsPage>
  )
}
