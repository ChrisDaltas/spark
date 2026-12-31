import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Clapperboard } from "lucide-react"
import { CoverFooter, CoverNav } from "@/components/cover/cover-nav"
import { FilmPlayer } from "@/components/cover/film-player"
import { Dials, FreeToPaidChart, LearnList, TheMoment } from "@/components/cover/free-to-paid"
import { WorkRow, type Work } from "@/components/cover/work-row"
import { ToolSurface } from "@/components/spark/appearance"
import { Button } from "@/components/ui/button"
import { idea } from "@/lib/brand-story"
import { concept } from "@/lib/concept"
import { objective } from "@/lib/free-path"

export const metadata: Metadata = {
  title: { absolute: "Spark · a concept for Graphon Labs" },
  description: "Spark is a self-serve product concept for Graphon Labs by Chris Daltas: the objective, then all the work in one place. Brand, onboarding, the workspace, pricing and credits, emails and the design system.",
}

const KIT = "/brand/spark/kit"

// The work, one row per part, in the order a reviewer should meet it. Every snapshot is the real
// page, live, and opens it; `?demo=` puts the product in the account state the snapshot is about
// (see src/lib/demo.ts).
const brand: Work = {
  id: "brand",
  title: "Brand",
  note: `Spark is a product of Graphon Labs with its own name, voice and story: “${idea}”`,
  open: { href: "/brand", label: "Open the brand" },
  shots: [
    { href: "/brand", title: "The story", what: "The idea, and how Spark sits beside Graphon." },
    { href: "/brand/logo", title: "The logo", what: "The mark, the wordmark, clear space and sizes." },
    { href: "/brand/in-use", title: "Films and the kit", what: "Two short films, then everything the logo goes on." },
    { href: "/brand/in-use#items", title: "The kit", what: "Seven pieces, shot the same way.", img: `${KIT}/kit.jpg` },
    { href: "/brand/in-use#items", title: "Tee", what: "Ink and white carry it; the neck label is Graphon’s aqua.", img: `${KIT}/tee.jpg` },
    { href: "/brand/in-use#items", title: "Mug", what: "Orange appears once: inside.", img: `${KIT}/mug.jpg` },
    { href: "/brand/in-use#items", title: "Cards", what: "The card’s edge is the one orange.", img: `${KIT}/cards.jpg` },
    { href: "/brand/in-use#items", title: "Tote", what: "The mark alone, large.", img: `${KIT}/tote.jpg` },
  ],
}

const onboarding: Work = {
  id: "onboarding",
  title: "Onboarding",
  note: "From first visit to a free account. The product comes first; the sign-up comes when it has earned it.",
  open: { href: "/spark?demo=anonymous", label: "Start as a visitor" },
  shots: [
    { href: "/spark?demo=anonymous", title: "Land in the product", what: "One prompt box and five free tries. Nothing to sign." },
    { href: "/spark/explore?demo=anonymous", title: "Try sample data", what: "Real files to ask before you bring your own." },
    { href: "/spark/connections?demo=anonymous", title: "Connect a source", what: "Photo Library, Health and the rest, by name. No account needed." },
    { href: "/spark?demo=last", title: "The last free try", what: "The ask to sign up arrives only when the tries run out." },
    { href: "/signup", title: "Sign up", what: "A few questions, one at a time, and no card." },
    { href: "/spark?demo=new-free", title: "A new account", what: "Where sign-up lands: free credits, none used yet." },
  ],
}

const consumer: Work = {
  id: "workspace",
  title: "Workspace, for everyone",
  note: "The consumer side. Connect sleep, runs, food and photos, see what links them, and keep what you find as a dashboard.",
  open: { href: "/spark/photo-library?demo=new-free", label: "Open a workspace" },
  shots: [
    { href: "/spark/photo-library?demo=new-free", title: "Ask your photo library", what: "Describe the moment. Get every clip, opened at the second it happens." },
    { href: "/spark/my/health?demo=new-free&connect=health", title: "Your health, as a dashboard", what: "Steps, sleep and heart rate from one connected source." },
    { href: "/spark/my/health/chat?demo=new-free&connect=health", title: "Ask it anything", what: "Questions about your own numbers, answered with charts." },
    { href: "/spark/my/health/alerts?demo=new-free&connect=health", title: "Alerts", what: "Say what to watch for. Spark tells you when it happens." },
    { href: "/spark/board/new?demo=new-free&connect=health,watch,food", title: "A dashboard from a sentence", what: "Say what you want to see across several sources." },
    { href: "/spark/templates/birthdays?demo=new-free", title: "Templates", what: "Seventeen dashboards on sample data, ready to make yours." },
    { href: "/spark/widgets?demo=new-free", title: "Widgets", what: "366 live widgets that fill in from what you connect." },
  ],
}

const developer: Work = {
  id: "developers",
  title: "Workspace, for developers",
  note: "The technical side. The same product as an API, with keys, tools for coding agents, storage and work data.",
  open: { href: "/spark/api?demo=new-personal", label: "Open the API" },
  shots: [
    { href: "/spark/api?demo=new-personal", title: "API and keys", what: "Everything Spark does, as an API on the same credits." },
    { href: "/spark/data?demo=new-personal", title: "Data sources", what: "Every connected source and its files, in one list." },
    { href: "/spark/bakery-line?demo=new-personal", title: "Work data: a bakery line", what: "A manual, a training video and a temperature log, asked together." },
    { href: "/spark/deal-room?demo=new-personal", title: "Work data: a deal room", what: "An earnings call, a 10-K and a model, checked against each other." },
    { href: "/spark/connections?demo=new-personal", title: "Storage and apps", what: "S3, uploads, Drive and the rest of where work files live." },
    { href: "/spark/feedback?demo=new-personal", title: "Feedback", what: "One question back to the team." },
  ],
}

const pricing: Work = {
  id: "pricing",
  title: "Pricing and credits",
  note: "What a credit is, what happens as they run low, and what to do when they run out. Never a dead end.",
  open: { href: "/pricing", label: "Open pricing" },
  shots: [
    { href: "/pricing", title: "Pricing", what: "Plans, credits and top-ups, on introductory pricing." },
    { href: "/pricing/list", title: "Pricing, at list prices", what: "The same page with no discount running." },
    { href: "/pricing/rules", title: "The pricing rules", what: "Bigger plan, bigger discount. 20 points more on yearly. No end date." },
    { href: "/spark?demo=p80", title: "80% used", what: "A heads-up with a day, and one action." },
    { href: "/spark/photo-library?demo=p100", title: "Out of credits", what: "What still works, what is paused, what to do next." },
    { href: "/spark?demo=p100&credits=topup", title: "Top up or upgrade", what: "The math from your own usage, and one recommendation." },
    { href: "/spark?demo=topped", title: "Topped up", what: "Back to work after adding 250 credits." },
    { href: "/spark/billing?demo=heavy", title: "Billing and plan", what: "Usage history, invoices and auto top-up with a cap." },
  ],
}

const emails: Work = {
  id: "emails",
  title: "Emails",
  note: "The credit system when you are not in the product: a warning before the limit, a receipt after, and the team versions.",
  open: { href: "/emails/inbox", label: "See them in an inbox" },
  shape: "letter",
  shots: [
    { href: "/emails/usage-80", src: "/emails/usage-80/html", title: "80% used", what: "The day you will run out, and one action." },
    { href: "/emails/usage-100", src: "/emails/usage-100/html", title: "Out of credits", what: "What still works, and how to keep going." },
    { href: "/emails/receipt-topup", src: "/emails/receipt-topup/html", title: "Top-up receipt", what: "What was added and what it cost." },
    { href: "/emails/receipt-upgrade", src: "/emails/receipt-upgrade/html", title: "Upgrade receipt", what: "The new plan, from today." },
    { href: "/emails/team-admin-80", src: "/emails/team-admin-80/html", title: "Team admin", what: "Your team has used 80%." },
    { href: "/emails/team-member-out", src: "/emails/team-member-out/html", title: "Team member", what: "Your team is out. Your admins know." },
    { href: "/emails/usage-20", src: "/emails/usage-20/html", title: "20% used", what: "The first of five usage emails." },
  ],
}

const system: Work = {
  id: "design-system",
  title: "Design system",
  note: "What every screen above is made from, in code: colors, type, components in every state, and page templates.",
  open: { href: "/design-system", label: "Open the design system" },
  shots: [
    { href: "/design-system", title: "Highlights", what: "The system at a glance." },
    { href: "/design-system/color", title: "Colors", what: "Named ramps, and the tokens that point at them." },
    { href: "/design-system/typography", title: "Typography", what: "One family, ten sizes." },
    { href: "/design-system/components/buttons", title: "Buttons", what: "Buttons, toggles, chips, tags and menus." },
    { href: "/design-system/components/forms", title: "Forms", what: "Fields, choices and the prompt box." },
    { href: "/design-system/components/spark", title: "Spark parts", what: "Credit bar, sources, sample cards, citations." },
    { href: "/design-system/templates/web", title: "Page templates", what: "Six layouts, drawn to scale and shown live." },
  ],
}

export default function CoverPage() {
  return (
    <>
      <ToolSurface />
      <div className="flex min-h-dvh flex-1 flex-col">
        <CoverNav newTab />
        <main className="flex-1">
          {/* What this is, who made it, and the films */}
          <section aria-labelledby="cover-title" className="wrap grid items-center gap-x-12 gap-y-10 pt-10 pb-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:pt-14">
            <div className="grid content-start gap-6">
              <p className="type-label">A product concept · {concept.date}</p>
              <div className="grid gap-4">
                <h1 id="cover-title" className="type-stat leading-[1.08] text-balance">
                  Spark, a self-serve product for Graphon Labs.
                </h1>
                <p className="max-w-130 type-body-lg text-muted-foreground">
                  A private AI for all your data. Connect your sleep app, your running app, photos, video or work files, and Spark finds what links them. Nothing is shared between them, or handed to a third party. Free to try, with no account. Everything here is working code.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild size="lg">
                  <Link href="/spark" target="_blank">
                    Open the demo <ArrowRight className="translate-y-px" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/prd" target="_blank">Read the plan</Link>
                </Button>
              </div>
              <dl className="flex flex-wrap gap-x-8 gap-y-3 border-t pt-4">
                {[
                  ["Made for", concept.madeFor],
                  ["By", concept.author],
                  ["Date", concept.date],
                  ["Time spent", concept.timeSpent],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-0.5">
                    <dt className="type-label">{k}</dt>
                    <dd className="type-ui leading-normal font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div id="films" className="grid min-w-0 scroll-mt-20 gap-3">
              <p className="flex items-center gap-2 type-label">
                <Clapperboard className="size-3.5" /> The films: what Spark is for, in under a minute each
              </p>
              <FilmPlayer />
            </div>
          </section>

          {/* Why this exists, before any of the work */}
          <section id="objective" aria-labelledby="objective-title" className="scroll-mt-14 border-t bg-card">
            <div className="wrap grid gap-x-12 gap-y-8 pt-10 pb-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
              <div className="grid content-start gap-4">
                <h2 id="objective-title" className="type-label">
                  Project objective
                </h2>
                <p className="type-statement text-balance">{objective.title}</p>
                <p className="max-w-130 type-body-lg text-muted-foreground">{objective.body}</p>
                <div>
                  <Button asChild variant="outline">
                    <Link href="/prd" target="_blank">
                      See the plan <ArrowRight className="translate-y-px" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="grid content-start gap-3">
                <p className="type-label">Three things the free product is built to tell us</p>
                <LearnList />
              </div>
            </div>
          </section>

          {/* The work, one row each */}
          <WorkRow work={brand} />
          <WorkRow work={onboarding} />
          <WorkRow work={consumer} />
          <WorkRow work={developer} />
          <WorkRow work={pricing} />

          {/* The credit system as a path from free to paid */}
          <section id="free-to-paid" aria-labelledby="free-to-paid-title" className="scroll-mt-14 border-t bg-card">
            <div className="wrap grid gap-8 pt-10 pb-14">
              <div className="grid gap-2">
                <p className="type-label">The credit system</p>
                <h2 id="free-to-paid-title" className="max-w-180 type-statement text-balance">
                  Free, then more free, then free every week. Then paid.
                </h2>
                <p className="max-w-measure type-body-lg text-muted-foreground">
                  We give access away in three steps because each one teaches us something the last could not. The goal is to find how much free it takes before someone pays, and what they were doing when they did.
                </p>
              </div>
              <FreeToPaidChart />
              <TheMoment className="bg-background" />
              <div className="grid gap-4 border-t pt-6">
                <div className="grid gap-1">
                  <h3 className="type-heading-md">What we turn to find the answer</h3>
                  <p className="type-body-sm text-muted-foreground">Three dials. Where each one starts is filled in. One changes at a time.</p>
                </div>
                <Dials />
              </div>
            </div>
          </section>

          <WorkRow work={emails} />
          <WorkRow work={system} />

          {/* The rest */}
          <section aria-label="More" className="border-t">
            <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-3 py-8">
              <Button asChild size="lg">
                <Link href="/spark" target="_blank">
                  Open the demo <ArrowRight className="translate-y-px" />
                </Link>
              </Button>
              <Link href="/prd" target="_blank" className="type-ui leading-normal underline hover:decoration-2">
                The plan
              </Link>
              <Link href="/notes" target="_blank" className="type-ui leading-normal underline hover:decoration-2">
                Notes and build log
              </Link>
              <a href={concept.repo} target="_blank" rel="noreferrer" className="flex items-center gap-1 type-ui leading-normal underline hover:decoration-2">
                Source on GitHub <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </section>
        </main>
        <CoverFooter />
      </div>
    </>
  )
}
