import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, OctagonX } from "lucide-react"
import { CoverFooter, CoverNav } from "@/components/cover/cover-nav"
import { Dials, FreeToPaidChart, LearnList, TheMoment } from "@/components/cover/free-to-paid"
import { LiveFrame } from "@/components/design-system/templates"
import { ToolSurface } from "@/components/spark/appearance"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "cn"
import { concept } from "@/lib/concept"
import { alsoWatching, calls, objective, paths, phases, success, unknowns } from "@/lib/free-path"

export const metadata: Metadata = {
  title: { absolute: "The plan · Spark concept" },
  description: "The plan for Spark, shown more than told: the problem, the objective, how free becomes paid, the product, what we don't know yet and how we find out.",
}

// The plan as a presentation, not a document: one idea a screen, the product shown wherever it can
// be, and few words. The copy and numbers live in src/lib/free-path.ts (shared with the cover page).
// The long written version, with every assumption and risk, is README.md in the repository.

const chapters = [
  ["problem", "The problem"],
  ["objective", "The objective"],
  ["free-to-paid", "Free to paid"],
  ["product", "The product"],
  ["people", "Who it’s for"],
  ["calls", "Decisions"],
  ["unknowns", "What we don’t know"],
  ["success", "Success"],
  ["rollout", "Rollout"],
] as const

const people = [
  {
    name: "Everyone",
    line: "Anyone whose life is spread across apps: sleep, runs, food, photos, video.",
    href: "/spark/my/health?demo=new-free&connect=health",
    rows: [
      ["Wants", "To see how one thing affects another, without giving the data away."],
      ["First win", "One connection between two of their own sources, in minutes."],
      ["Pays for", "More searches, and all of their data kept in sync."],
    ],
  },
  {
    name: "Developers",
    line: "Teams building on the same technology: a small shop, a supply chain, a hospital, a police department with body-cam footage.",
    href: "/spark/api?demo=new-personal",
    rows: [
      ["Wants", "Keys, tools for coding agents, storage, predictable usage."],
      ["First win", "A first successful API call."],
      ["Pays for", "Volume, seats, roles and support."],
    ],
  },
]

const look = [
  { href: "/spark/explore?demo=anonymous", title: "Sample data" },
  { href: "/spark/photo-library?demo=new-free", title: "A workspace" },
  { href: "/spark/photo-library?demo=p100", title: "Out of credits" },
]

function Slide({
  id,
  n,
  label,
  title,
  lede,
  tinted,
  children,
}: {
  id: string
  n: number
  label: string
  title: string
  lede?: string
  tinted?: boolean
  children?: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-14 border-t", tinted && "bg-card")}>
      <div className="wrap grid gap-10 py-16 lg:py-24">
        <div className="grid gap-3">
          <p className="type-label">
            <span className="tabular-nums">{String(n).padStart(2, "0")}</span> · {label}
          </p>
          <h2 id={`${id}-title`} className="max-w-230 type-statement text-balance">
            {title}
          </h2>
          {lede && <p className="max-w-measure type-body-lg text-muted-foreground">{lede}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

const frameLink = "group grid content-start gap-3 rounded-lg border bg-card p-3 hover:border-edge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export default function PlanPage() {
  return (
    <>
      <ToolSurface />
      <div className="flex min-h-dvh flex-1 flex-col">
        <CoverNav current="/prd" />
        <main className="flex-1">
          {/* The whole plan in one sentence */}
          <section aria-labelledby="plan-title" className="wrap grid gap-8 pt-16 pb-14 lg:pt-24">
            <div className="grid gap-4">
              <p className="type-label">The plan · A concept for {concept.madeFor}</p>
              <h1 id="plan-title" className="max-w-230 type-statement text-balance">
                Spark is how Graphon finds out what people will pay for.
              </h1>
              <p className="max-w-measure type-body-lg text-muted-foreground">
                A free, self-serve product that anyone can use in the next five minutes. Revenue comes second. First, it tells us what this technology is for.
              </p>
            </div>
            <nav aria-label="In this plan" className="flex flex-wrap gap-1.5 border-t pt-5">
              {chapters.map(([id, label], i) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="flex items-center gap-1.5 rounded-sm border bg-control px-2.5 py-1.5 text-xs leading-none font-medium hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span className="tabular-nums text-muted-foreground">{i + 1}</span> {label}
                </a>
              ))}
            </nav>
          </section>

          <Slide
            id="problem"
            n={1}
            label="The problem"
            title="Today, you have to sign up to find out what it does."
            lede="And when the credits run out, nothing says what to do next. This is one first-time visitor’s read of the path as it is. Spark turns it around."
          >
            <div className="grid gap-4">
              {paths.map((p, pi) => (
                <div key={p.name} className="grid gap-3 rounded-lg border bg-card p-5 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-6">
                  <div className="grid gap-0.5 lg:w-44">
                    <p className="type-heading-md">{p.name}</p>
                    <p className="type-body-sm text-muted-foreground">{p.note}</p>
                  </div>
                  <ol className="grid gap-2 sm:grid-cols-5">
                    {p.steps.map((s, i) => (
                      <li
                        key={s.label}
                        className={cn(
                          "relative flex min-h-20 items-start gap-2 rounded-md border p-3 type-body-sm",
                          pi === 0 ? "border-dashed border-edge text-muted-foreground" : "border-edge bg-background font-medium",
                          s.wall && "border-solid border-destructive text-foreground"
                        )}
                      >
                        <span className="grid gap-1">
                          <span className="type-label tabular-nums">{i + 1}</span>
                          <span>{s.label}</span>
                        </span>
                        {s.wall && <OctagonX aria-label="People stop here" className="ml-auto size-4 shrink-0 text-destructive" />}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
              <p className="flex items-center gap-2 type-label">
                <OctagonX aria-hidden className="size-3.5 text-destructive" /> Where people stop
              </p>
            </div>
          </Slide>

          <Slide id="objective" n={2} label="The objective" title={objective.title} lede={objective.body} tinted>
            <div className="grid gap-4">
              <p className="type-label">Three things the free product is built to tell us</p>
              <LearnList large />
            </div>
          </Slide>

          <Slide
            id="free-to-paid"
            n={3}
            label="How free becomes paid"
            title="Free, then more free, then free every week. Then paid."
            lede="We give access away in three steps because each one teaches us something the last could not."
          >
            <FreeToPaidChart />
            <TheMoment />
            <div className="grid gap-4 border-t pt-6">
              <div className="grid gap-1">
                <h3 className="type-heading-md">What we turn to find the answer</h3>
                <p className="type-body-sm text-muted-foreground">Three dials. Where each one starts is filled in. One changes at a time.</p>
              </div>
              <Dials />
            </div>
          </Slide>

          <Slide id="product" n={4} label="The product" title="It’s already built. Click anything." lede="Every screen below is the working product, live. Nothing here is a picture." tinted>
            <div className="grid gap-4">
              <Link href="/spark?demo=anonymous" className={cn(frameLink, "bg-background")}>
                <LiveFrame src="/spark?demo=anonymous" width={1440} height={900} title="The Spark home screen, live" className="mx-auto w-full rounded-md" />
                <span className="flex items-center justify-between gap-3 px-1 pb-1 type-heading-sm">
                  The first screen is the product. One prompt box, your sources by name, and sample data to try.
                  <ArrowRight className="size-4 shrink-0 translate-y-px text-muted-foreground group-hover:text-foreground" />
                </span>
              </Link>
              <ul className="grid gap-4 sm:grid-cols-3">
                {look.map((l) => (
                  <li key={l.href} className="min-w-0">
                    <Link href={l.href} className={cn(frameLink, "bg-background")}>
                      <LiveFrame src={l.href} width={1440} height={900} title={`${l.title}, live`} className="rounded-md" />
                      <span className="flex items-center justify-between gap-3 px-1 pb-1 type-heading-sm">
                        {l.title}
                        <ArrowRight className="size-4 shrink-0 translate-y-px text-muted-foreground group-hover:text-foreground" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div>
                <Button asChild size="lg">
                  <Link href="/spark">
                    Open the demo <ArrowRight className="translate-y-px" />
                  </Link>
                </Button>
              </div>
            </div>
          </Slide>

          <Slide id="people" n={5} label="Who it’s for" title="One product. Two kinds of people." lede="They share one account and one balance of credits. They never have to read each other’s words.">
            <ul className="grid gap-4 lg:grid-cols-2">
              {people.map((p) => (
                <li key={p.name} className="min-w-0">
                  <Link href={p.href} className={cn(frameLink, "h-full gap-4")}>
                    <LiveFrame src={p.href} width={1440} height={900} title={`${p.name}: the workspace, live`} className="rounded-md" />
                    <span className="grid gap-4 px-2 pb-2">
                      <span className="grid gap-1">
                        <span className="flex items-center justify-between gap-3 type-heading-lg">
                          {p.name}
                          <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
                        </span>
                        <span className="type-body-sm text-muted-foreground">{p.line}</span>
                      </span>
                      <span className="grid divide-y border-t">
                        {p.rows.map(([k, v]) => (
                          <span key={k} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 py-2.5 type-body-sm">
                            <span className="w-20 text-muted-foreground">{k}</span>
                            <span>{v}</span>
                          </span>
                        ))}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Slide>

          <Slide id="calls" n={6} label="Decisions" title="Six calls we’ve already made." lede="Each one is in the build. Open the screen that shows it." tinted>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {calls.map((c, i) => (
                <li key={c.title} className="min-w-0">
                  <Link href={c.href} className={cn(frameLink, "h-full bg-background")}>
                    <LiveFrame src={c.href} width={1440} height={900} title={`${c.screen}, live`} className="rounded-md" />
                    <span className="grid gap-2 px-2 pt-1 pb-2">
                      <span className="type-label tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span className="type-heading-lg text-balance">{c.title}</span>
                      <span className="type-body-sm text-muted-foreground">{c.why}</span>
                      <span className="mt-1 flex items-center gap-1.5 type-label text-foreground">
                        {c.screen} <ArrowRight className="size-3.5 translate-y-px" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </Slide>

          <Slide
            id="unknowns"
            n={7}
            label="Open questions"
            title="What we don’t know. And how we’re going to change that."
            lede="Nobody has used this yet. So these are not footnotes. They are the plan."
          >
            <div className="grid gap-4">
              <ol className="grid border-t border-foreground">
                {unknowns.map((u, i) => (
                  <li key={u.q} className="grid gap-x-10 gap-y-4 border-b py-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                    <div className="grid grid-cols-[auto_minmax(0,1fr)] content-start gap-x-5">
                      <span className="w-10 type-stat text-muted-foreground">{i + 1}</span>
                      <span className="grid content-start gap-2">
                        <span className="type-label">We don’t know</span>
                        <span className="type-heading-xl text-balance">{u.q}</span>
                      </span>
                    </div>
                    <dl className="grid content-start gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                      <div className="grid content-start gap-1">
                        <dt className="flex min-h-6 items-center type-label">Our guess today</dt>
                        <dd className="type-body text-muted-foreground">{u.guess}</dd>
                      </div>
                      <div className="grid content-start gap-1">
                        <dt className="flex min-h-6 items-center justify-between gap-2 type-label">
                          How we find out <Badge variant="outline">{u.when}</Badge>
                        </dt>
                        <dd className="type-body font-medium">{u.plan}</dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ol>
              <p className="type-body-sm text-muted-foreground">{alsoWatching}</p>
            </div>
          </Slide>

          <Slide id="success" n={8} label="How we’ll know it’s working" title={success.number} lede={`One number. ${success.why}`} tinted>
            <div className="grid gap-4">
              <p className="type-label">The four behind it</p>
              <ol className="grid overflow-hidden rounded-lg border bg-background sm:grid-cols-2 lg:grid-cols-4">
                {success.behind.map((b, i) => (
                  <li key={b.name} className="-mr-px -mb-px grid content-start gap-2 border-r border-b p-5">
                    <span className="type-label tabular-nums">{i + 1}</span>
                    <span className="type-heading-md text-balance">{b.name}</span>
                    <span className="type-body-sm text-muted-foreground">{b.tells}</span>
                  </li>
                ))}
              </ol>
              <p className="type-body-sm text-muted-foreground">{success.guardrail} There are no baselines yet. The first two weeks of real use set them.</p>
            </div>
          </Slide>

          <Slide id="rollout" n={9} label="Rollout" title="Five steps. Each one has to teach us something before the next begins.">
            <ol className="grid overflow-hidden rounded-lg border bg-card sm:grid-cols-2 lg:grid-cols-5">
              {phases.map((p) => (
                <li key={p.n} className="-mr-px -mb-px grid content-start gap-3 border-r border-b p-5">
                  <span className="flex items-baseline gap-2">
                    <span className="type-stat">{p.n}</span>
                    <span className="type-heading-md">{p.name}</span>
                  </span>
                  <span className="grid gap-1">
                    <span className="type-label">Ships</span>
                    <span className="type-body-sm">{p.ships}</span>
                  </span>
                  <span className="grid gap-1 border-t pt-3">
                    <span className="type-label">We learn</span>
                    <span className="type-body-sm font-medium">{p.learn}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Slide>

          {/* The close */}
          <section aria-labelledby="close-title" className="border-t bg-card">
            <div className="wrap grid gap-6 py-16 lg:py-24">
              <h2 id="close-title" className="max-w-230 type-statement text-balance">
                Don’t take our word for it. Use it.
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <Button asChild size="lg">
                  <Link href="/spark">
                    Open the demo <ArrowRight className="translate-y-px" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/">See all the work</Link>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <a href={`${concept.repo}#readme`} target="_blank" rel="noreferrer">
                    The full written requirements <ArrowUpRight />
                  </a>
                </Button>
              </div>
              <p className="type-label">Every assumption, risk and test is in the written version, for anyone who wants the detail.</p>
            </div>
          </section>
        </main>
        <CoverFooter />
      </div>
    </>
  )
}
