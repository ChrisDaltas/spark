import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, BookOpen, Clapperboard, CreditCard, FileText, Code, Inbox, LayoutTemplate, Mail, Palette, Shirt, Sparkles, UserPlus, Wallet } from "lucide-react"
import { CoverFooter, CoverNav } from "@/components/cover/cover-nav"
import { FilmPlayer } from "@/components/cover/film-player"
import { LiveFrame } from "@/components/design-system/templates"
import { ToolSurface } from "@/components/spark/appearance"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { IconTile, type Hue } from "@/components/ui/icon-tile"
import { concept } from "@/lib/concept"

export const metadata: Metadata = {
  title: { absolute: "Spark · a concept for Graphon Labs" },
  description: "Spark is a self-serve product concept for Graphon Labs by Chris Daltas: a working product demo, the plan behind it, a design system and two short films.",
}

// The three ways in. Each card shows the real page, live.
const doors = [
  { href: "/spark", title: "Product demo", what: "The working product. Ask a question, open sample data, connect a source, run out of credits and top up.", action: "Open the demo" },
  { href: "/design-system", title: "Design system", what: "Brand, colors, type, every component in every state, and page templates for web and mobile.", action: "Open the design system" },
  { href: "/prd", title: "The plan", what: "The full product requirements: the open questions, the decisions and why, how we measure success.", action: "Read the PRD" },
]

// The PRD in short (README.md sections 3 and 5). Keep the wording in step with it.
const decisions: { title: string; why: string; next?: boolean }[] = [
  { title: "Free is the default, with no sign-up", why: "A sign-up wall hides what people try first. Without it we learn from every visitor." },
  { title: "Sign-up only when the free tries run out", why: "Asked at the moment someone wants to keep going, and the offer is to keep using it free." },
  { title: "Three more days, with a daily allowance", why: "No hard stop after the free credits, so we see what people were trying to finish.", next: true },
  { title: "Personal and Developer tabs", why: "Jargon stays out of the consumer side. The technical side gets its keys, tools and workflows." },
  { title: "A new brand, Spark", why: "Graphon Labs stays focused on research. Spark stays focused on customers, with simpler messaging." },
  { title: "Connections up front", why: "People recognise where their photos and data live. Each source they pick tells us what to build." },
  { title: "Sample data as a sandbox", why: "A real, cited answer before anyone hands over their own data, at almost no cost to serve." },
  { title: "Running out is never a dead end", why: "A warning at 80%, nothing lost at zero, and a top-up or an upgrade with the math shown." },
]

const path = [
  { stage: "Visitor", gets: "5 free tries, no account" },
  { stage: "Sign up", gets: "Asked once the tries are used" },
  { stage: "Free account", gets: "100 credits a month, no card" },
  { stage: "Three more days", gets: "A daily allowance" },
  { stage: "Paused", gets: "Nothing lost; top up or upgrade" },
  { stage: "Paying", gets: "Personal, Team or Business" },
]

const more: { href: string; title: string; what: string; icon: typeof Mail; hue: Hue; external?: boolean }[] = [
  { href: "/spark/photo-library?demo=p100", title: "Out of credits", what: "What still works, what is paused, and the one next step.", icon: Wallet, hue: "orange" },
  { href: "/spark/billing?demo=heavy", title: "Billing and plan", what: "Advice from your own usage, history, auto top-up.", icon: CreditCard, hue: "green" },
  { href: "/pricing", title: "Pricing", what: "Plans, credits and top-ups on one page.", icon: Sparkles, hue: "yellow" },
  { href: "/signup", title: "Sign-up", what: "One question at a time, then into the product.", icon: UserPlus, hue: "blue" },
  { href: "/emails/inbox", title: "Emails in an inbox", what: "Usage, receipts and team emails among ordinary mail.", icon: Inbox, hue: "violet" },
  { href: "/design-system/brand/in-use", title: "Brand kit", what: "The tee, mug, cards and the rest, with print specs.", icon: Shirt, hue: "pink" },
  { href: "/design-system/templates/web", title: "Page templates", what: "Six layouts, each drawn to scale and shown live.", icon: LayoutTemplate, hue: "cyan" },
  { href: "/notes", title: "Notes and build log", what: "Rationale, references and questions for engineering.", icon: BookOpen, hue: "red" },
  { href: concept.repo, title: "Source on GitHub", what: "Next.js, React, Tailwind and shadcn/ui.", icon: Code, hue: "blue", external: true },
]

const facts = [
  ["3h 15m", "time spent, Dec 4 to Dec 9"],
  ["32", "pages of working code"],
  ["38", "components, every state drawn"],
  ["13", "sample datasets with cited answers"],
  ["9", "emails: usage, receipts, team"],
  ["2", "films, and a brand kit"],
]

function SectionHead({ id, title, note, children }: { id: string; title: string; note?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <div className="grid gap-1">
        <h2 id={`${id}-title`} className="type-heading-lg">
          {title}
        </h2>
        {note && <p className="max-w-[640px] type-body-sm text-muted-foreground">{note}</p>}
      </div>
      {children}
    </div>
  )
}

export default function CoverPage() {
  return (
    <>
      <ToolSurface />
      <div className="flex min-h-dvh flex-1 flex-col">
        <CoverNav />
        <main className="flex-1">
          {/* What this is, who made it, and the films */}
          <section aria-labelledby="cover-title" className="wrap grid items-center gap-x-12 gap-y-10 pt-10 pb-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:pt-14">
            <div className="grid content-start gap-6">
              <p className="type-label">A product concept · {concept.date}</p>
              <div className="grid gap-4">
                <h1 id="cover-title" className="type-stat leading-[1.08] text-balance">
                  Spark, a self-serve product for Graphon Labs.
                </h1>
                <p className="max-w-[520px] type-body-lg text-muted-foreground">
                  Search your own photos, videos and data by describing what you remember. Free to try, with no account. Everything here is working
                  code: the product, the plan behind it, the design system and two short films.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild size="lg">
                  <Link href="/spark">
                    Open the demo <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/design-system">
                    <Palette /> Design system
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/prd">
                    <FileText /> Read the PRD
                  </Link>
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

          {/* The three ways in */}
          <section aria-labelledby="open-title" className="border-t">
            <div className="wrap grid gap-6 pt-8 pb-14">
              <SectionHead id="open" title="Open the work" note="Three places to start. Each preview is the real page, not a picture of it." />
              <ul className="grid gap-4 md:grid-cols-3">
                {doors.map((d) => (
                  <li key={d.href} className="min-w-0">
                    <Link
                      href={d.href}
                      className="group grid h-full content-start gap-4 rounded-lg border bg-card p-3 hover:border-edge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                    >
                      <LiveFrame src={d.href} width={1440} height={900} title={`${d.title}, live preview`} className="rounded-md" />
                      <span className="grid gap-1 px-1 pb-1">
                        <span className="type-heading-md">{d.title}</span>
                        <span className="type-body-sm text-muted-foreground">{d.what}</span>
                        <span className="mt-2 flex items-center gap-1.5 type-ui leading-normal">
                          {d.action} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* The PRD in short */}
          <section aria-labelledby="plan-title" className="border-t">
            <div className="wrap grid gap-8 pt-8 pb-14">
              <SectionHead id="plan" title="The plan, in short" note="A two-minute version of the product requirements.">
                <Button asChild variant="outline">
                  <Link href="/prd">
                    Learn more <ArrowRight />
                  </Link>
                </Button>
              </SectionHead>

              <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                <div className="grid content-start gap-2">
                  <p className="type-label">Objective</p>
                  <p className="type-heading-lg font-medium text-balance">
                    Create a growth path for Graphon&apos;s technology, and test whether consumer-facing experiences are viable.
                  </p>
                </div>
                <dl className="grid content-start gap-4 sm:grid-cols-2">
                  <div className="grid content-start gap-1">
                    <dt className="type-heading-sm">A growth path</dt>
                    <dd className="type-body-sm text-muted-foreground">Arrive, get value and pay without talking to anyone.</dd>
                  </div>
                  <div className="grid content-start gap-1">
                    <dt className="type-heading-sm">A viability test</dt>
                    <dd className="type-body-sm text-muted-foreground">
                      Every question a person asks is evidence of what this technology is best at. Spark is a learning instrument first and a revenue
                      channel second.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="grid gap-3">
                <p className="type-label">Key decisions</p>
                <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {decisions.map((d, i) => (
                    <li key={d.title} className="grid content-start gap-1 rounded-lg border bg-card p-4">
                      <span className="flex items-center justify-between gap-2">
                        <span className="type-label tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                        {d.next && <Badge variant="outline">Next to build</Badge>}
                      </span>
                      <span className="type-heading-sm">{d.title}</span>
                      <span className="type-body-sm text-muted-foreground">{d.why}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid gap-3">
                <p className="type-label">From first visit to paying</p>
                <ol className="grid overflow-hidden rounded-lg border bg-card sm:grid-cols-3 lg:grid-cols-6">
                  {path.map((p, i) => (
                    <li key={p.stage} className="grid content-start gap-1 border-b p-4 last:border-b-0 sm:border-r sm:[&:nth-child(3n)]:border-r-0 sm:[&:nth-last-child(-n+3)]:border-b-0 lg:border-b-0 lg:[&:nth-child(3n)]:border-r lg:last:border-r-0">
                      <span className="type-label tabular-nums">{i + 1}</span>
                      <span className="type-heading-sm">{p.stage}</span>
                      <span className="type-body-sm text-muted-foreground">{p.gets}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid gap-x-12 gap-y-4 rounded-lg border bg-card p-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                <div className="grid content-start gap-1">
                  <p className="type-label">How we measure success</p>
                  <p className="type-heading-md">Weekly people who get an answer from their own data.</p>
                </div>
                <p className="type-body-sm text-muted-foreground">
                  One number that only moves with real use. Behind it: what people ask first and which sources they pick (the viability test), the
                  share who sign up, return and pay (the growth path), and guardrails on cost, abuse and trust. The PRD lists every measure and the
                  tests we would run.
                </p>
              </div>

              <div>
                <Button asChild size="lg">
                  <Link href="/prd">
                    Read the full PRD <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Everything else */}
          <section aria-labelledby="more-title" className="border-t">
            <div className="wrap grid gap-6 pt-8 pb-14">
              <SectionHead id="more" title="Also in the build" note="Screens and states worth opening directly." />
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {more.map((m) => {
                  const Icon = m.icon
                  const inner = (
                    <>
                      <IconTile hue={m.hue}>
                        <Icon />
                      </IconTile>
                      <span className="grid min-w-0 flex-1 gap-0.5">
                        <span className="type-heading-sm">{m.title}</span>
                        <span className="type-body-sm text-muted-foreground">{m.what}</span>
                      </span>
                      {m.external ? <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" /> : <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />}
                    </>
                  )
                  const cls = "group flex h-full items-start gap-3 rounded-lg border bg-card p-4 hover:border-edge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  return (
                    <li key={m.href}>
                      {m.external ? (
                        <a href={m.href} target="_blank" rel="noreferrer" className={cls}>
                          {inner}
                        </a>
                      ) : (
                        <Link href={m.href} className={cls}>
                          {inner}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>

          {/* What one designer shipped */}
          <section aria-labelledby="made-title" className="border-t">
            <div className="wrap grid gap-6 pt-8 pb-16">
              <SectionHead id="made" title="How it was made" note={`Designed and built by ${concept.author}, working with AI: Claude Code for the code, Paper for the design file, and Higgsfield for the films and product photos.`} />
              <dl className="grid grid-cols-2 overflow-hidden rounded-lg border bg-card sm:grid-cols-3 lg:grid-cols-6">
                {facts.map(([n, what]) => (
                  <div key={n} className="-mr-px -mb-px grid content-start gap-1 border-r border-b p-4">
                    <dt className="type-stat tabular-nums">{n}</dt>
                    <dd className="type-body-sm text-muted-foreground">{what}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </main>
        <CoverFooter />
      </div>
    </>
  )
}
