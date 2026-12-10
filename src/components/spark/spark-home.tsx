"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { PanelRightClose, PanelRightOpen, Play, Shuffle } from "lucide-react"
import { cn } from "cn"
import { ExampleCard } from "@/components/spark/example-card"
import { SparkMark } from "@/components/brand/spark-logo"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Composer } from "@/components/ui/composer"
import { ConnectSources } from "@/components/spark/connect-sources"
import { HomePanel } from "@/components/spark/home-panel"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useStoredNumber } from "@/components/spark/shell"
import { Chip, ChipGroup } from "@/components/ui/chip"
import { useDemo } from "@/components/spark/demo-provider"
import { preferredCategories, useProfile } from "@/lib/profile"
import { coverSrc, exampleCategories, examples, type Example, type ExampleCategory } from "@/lib/spark-examples"
import { madeWithSpark } from "@/lib/workspace"

// ── Matching ─────────────────────────────────────────────────────────────────
// What the right pane does with what you type: score each sample dataset on its title,
// field, questions and file names, so "bread" brings up Bakery Line before you press Enter.

const STOP = new Set(["the", "a", "an", "and", "or", "of", "to", "in", "on", "is", "are", "what", "why", "how", "when", "does", "do", "our", "my", "with", "for", "this", "that", "it"])
const words = (s: string) => s.toLowerCase().split(/[^a-z0-9#$]+/).filter((w) => w.length > 1 && !STOP.has(w))

export function matchExamples(query: string): Example[] {
  const q = words(query)
  if (q.length === 0) return []
  const scored = examples.map((e) => {
    const strong = words(`${e.title} ${e.category}`)
    const weak = words([e.primary.q, ...e.followUps.map((f) => f.q), ...e.files.map((f) => f.name)].join(" "))
    let score = 0
    for (const w of q) {
      if (strong.some((s) => s.startsWith(w))) score += 3
      if (weak.some((s) => s.startsWith(w))) score += 1
    }
    return { e, score }
  })
  return scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score).map((s) => s.e)
}

/** A link, a ticker or a channel: something Spark could build a dataset from (a concept). */
const looksLikeSource = (s: string) => /https?:\/\/|www\.|\.com|\.org|youtube|@\w|^\$?[A-Z]{1,5}$/.test(s.trim())

// ── Pieces ───────────────────────────────────────────────────────────────────

/**
 * The sample data: sandboxes of real files to try Spark on, and ideas for what to do with your own.
 * The full gallery on /spark/explore ("Sample data" in the nav), filtered by field.
 */
export function SampleGallery({
  query = "",
  wide = false,
  title = "Try it on sample data",
  prefer = [],
  member = false,
}: {
  query?: string
  wide?: boolean
  title?: string
  /** Fields to show first (from sign-up), in order. */
  prefer?: ExampleCategory[]
  member?: boolean
}) {
  const [tag, setTag] = React.useState("All")
  const rank = (e: Example) => (prefer.includes(e.category) ? prefer.indexOf(e.category) : prefer.length)
  const pool = query.trim() ? matchExamples(query) : [...examples].sort((a, b) => rank(a) - rank(b))
  const shown = tag === "All" ? pool : pool.filter((e) => e.category === tag)
  const count = (c: string) => pool.filter((e) => e.category === c).length
  return (
    <section aria-labelledby="samples-title" className="grid grid-cols-1 gap-4">
      <div className="grid gap-1">
        <h2 id="samples-title" className={wide ? "sr-only" : "type-heading-md"}>
          {title}
        </h2>
        {!wide && (
          <p className="type-body-sm text-muted-foreground">
            {member ? "Real files to play with, and ideas for your own. Trying them is free." : "Real files to play with, and ideas for your own. Free, no account."}
          </p>
        )}
      </div>
      <ChipGroup value={tag} onValueChange={setTag} aria-label="Filter by field">
        <Chip value="All" count={pool.length}>All</Chip>
        {exampleCategories
          .filter((c) => count(c) > 0)
          .map((c) => (
            <Chip key={c} value={c} count={count(c)}>
              {c}
            </Chip>
          ))}
      </ChipGroup>
      <div className={cn("grid grid-cols-1 gap-3", wide ? "sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2")}>
        {shown.map((e) => (
          <ExampleCard key={e.slug} example={e} compact={!wide} />
        ))}
      </div>
    </section>
  )
}

// ── The home ─────────────────────────────────────────────────────────────────

/** "Good morning" etc., from the reader's clock. Server render has none, so it fills in after hydration. */
const partOfDay = () => {
  const h = new Date().getHours()
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"
}
const noSubscribe = () => () => {}

/** A small square of a sample's cover, as the icon in a suggestion or a match. */
function Thumb({ slug, className }: { slug: string; className?: string }) {
  return (
    <span className={cn("relative block shrink-0 overflow-hidden rounded-xs bg-muted", className)}>
      <Image src={coverSrc(slug)} alt="" fill sizes="64px" className="object-cover" />
    </span>
  )
}

/**
 * Three sample prompts at a time under the prompt box, and a shuffle for the next three. The row
 * behaves like the connect row above the box, so the two line up: centred and wrapping from 640,
 * and on phones one line that scrolls sideways edge to edge. Nothing is ever cut off mid-word.
 */
function Suggestions({ pool }: { pool: Example[] }) {
  const [page, setPage] = React.useState(0)
  const per = 3
  const pages = Math.max(1, Math.ceil(pool.length / per))
  const shown = pool.slice((page % pages) * per, (page % pages) * per + per)
  return (
    <ul aria-label="Try one" className="-mx-5 -my-1 flex items-center gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:my-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:py-0">
      {shown.map((e) => (
        <li key={e.slug} className="shrink-0">
          <Button asChild variant="outline" size="sm" className="rounded-full pl-1.5">
            <Link href={`/spark/${e.slug}${e.makes ? "?make=0" : ""}`}>
              <Thumb slug={e.slug} className="size-5 rounded-full" />
              {e.starter}
            </Link>
          </Button>
        </li>
      ))}
      {pages > 1 && (
        <li className="shrink-0">
          <button
            type="button"
            onClick={() => setPage((p) => p + 1)}
            aria-label="Show other suggestions"
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full hover:bg-accent"
          >
            <Shuffle className="size-4" />
          </button>
        </li>
      )}
    </ul>
  )
}

/**
 * "Made with Spark": what people made, as the videos themselves (decided Dec 9, 2026). The
 * consumer's reason to stay: see real output, get an idea, then try it on sample data.
 * Placeholders until the real walkthrough videos replace them.
 */
function MadeWith() {
  return (
    <section aria-labelledby="made-title" className="grid grid-cols-1 gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="made-title" className="type-key">Made with Spark</h2>
        <Link href="/spark/explore" className="type-label underline underline-offset-[3px] hover:text-foreground">
          See all sample data
        </Link>
      </div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-5">
        {madeWithSpark.map((m) => {
          const from = examples.find((e) => e.slug === m.slug)
          return (
            <li key={m.title}>
              <Link href={`/spark/${m.slug}${from?.makes ? "?make=0" : ""}`} className="group grid gap-2">
                <span className="relative block aspect-video overflow-hidden rounded-md border border-edge bg-muted">
                  <Image src={m.thumb} alt="" fill sizes="(min-width: 768px) 330px, 45vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                  <span aria-hidden className="absolute inset-0 m-auto flex size-10 items-center justify-center rounded-full bg-background">
                    <Play className="size-4 translate-x-px fill-foreground" />
                  </span>
                  <span className="absolute right-2 bottom-2 bg-foreground px-1.5 py-0.5 text-[length:var(--text-label)] leading-none text-background tabular-nums">
                    {m.length}
                  </span>
                </span>
                <span className="grid gap-0.5">
                  <span className="type-body-sm font-medium group-hover:underline group-hover:underline-offset-[3px]">{m.title}</span>
                  <span className="truncate type-label">
                    {m.by}
                    {from ? ` · from ${from.title}` : ""}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** What shows under the box while you type: the closest samples, like a search box's suggestions. */
function Matches({ query }: { query: string }) {
  const found = matchExamples(query).slice(0, 4)
  const source = looksLikeSource(query)
  return (
    <div className="grid gap-3">
      {source && (
        <Alert variant="info">
          <AlertTitle>Build a dataset from this</AlertTitle>
          <AlertDescription>
            <p>Spark would pull in the videos, filings or pages behind it so you can work across all of them. A concept: not wired up in this demo.</p>
          </AlertDescription>
        </Alert>
      )}
      {found.length > 0 ? (
        <ul aria-label="Matching sample data" className="grid overflow-hidden rounded-lg border bg-card">
          {found.map((e, i) => (
            <li key={e.slug} className={cn(i > 0 && "border-t")}>
              <Link href={`/spark/${e.slug}`} className="flex items-center gap-3 px-3 py-2.5 hover:bg-accent">
                <Thumb slug={e.slug} className="aspect-video w-12 rounded-xs" />
                <span className="grid min-w-0 flex-1">
                  <span className="truncate type-body-sm font-medium">{e.title}</span>
                  <span className="truncate type-label">“{e.primary.q}”</span>
                </span>
                {i === 0 && <span className="hidden shrink-0 type-label sm:inline">Enter</span>}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        !source && <p className="text-center type-body-sm text-muted-foreground">No sample matches yet. Try a word like birthdays, bread, margins or turbines.</p>
      )}
    </div>
  )
}

/**
 * The Spark home, as in Perplexity (decided Dec 9, 2026): one centred column. The mark and a
 * heading, the connect buttons over the prompt box, a row of sample prompts with a shuffle, and
 * "Made with Spark", videos of what people made. While you type, the closest samples list under
 * the box and Enter opens the first. Sample data and connections sit in the right panel; the full
 * gallery is "Sample data" in the nav (/spark/explore).
 */
export function SparkHome() {
  const router = useRouter()
  const { preset } = useDemo()
  const member = preset.mode === "member"
  const profile = useProfile()
  const prefer = member ? preferredCategories(profile) : []
  const greeting = React.useSyncExternalStore(noSubscribe, partOfDay, () => null)
  const [draft, setDraft] = React.useState("")
  const [notice, setNotice] = React.useState(false)
  const typing = draft.trim().length >= 2
  const best = typing ? matchExamples(draft)[0] : undefined
  const rank = (e: Example) => (prefer.includes(e.category) ? prefer.indexOf(e.category) : prefer.length)
  const ranked = [...examples].sort((a, b) => rank(a) - rank(b))

  function submit() {
    if (!draft.trim()) return
    if (best) router.push(`/spark/${best.slug}`)
    else setNotice(true)
  }

  const [panelN, setPanelN] = useStoredNumber("spark.home.panel", 1)
  const panel = panelN === 1
  const PanelIcon = panel ? PanelRightClose : PanelRightOpen

  return (
    <div className="flex flex-1 flex-col lg:min-h-0 lg:flex-row">
    <div className="relative flex min-w-0 flex-1 flex-col lg:overflow-y-auto">
      {/* The right panel's toggle, top right as in Claude Code. The panel shows from 1280. */}
      <button
        type="button"
        onClick={() => setPanelN(panel ? 2 : 1)}
        aria-label={panel ? "Hide the side panel" : "Show the side panel"}
        aria-pressed={panel}
        className="absolute top-3 right-3 hidden size-9 cursor-pointer items-center justify-center rounded-md hover:bg-accent xl:inline-flex"
      >
        <PanelIcon className="size-4" />
      </button>
      {/* Below 1280 there is no room for the panel beside the column, so it opens as a sheet. */}
      <Sheet>
        <SheetTrigger aria-label="Show the side panel" className="absolute top-3 right-3 inline-flex size-9 cursor-pointer items-center justify-center rounded-md hover:bg-accent xl:hidden">
          <PanelRightOpen className="size-4" />
        </SheetTrigger>
        <SheetContent side="right" className="w-[320px] overflow-y-auto bg-sidebar p-0 sm:max-w-[320px]">
          <SheetTitle className="px-5 pt-5 type-heading-sm">Your data and tools</SheetTitle>
          <HomePanel />
        </SheetContent>
      </Sheet>
      <div className="mx-auto w-full max-w-[720px] px-5 pt-12 pb-16 sm:px-8 lg:pt-[14vh]">
        <SparkMark className="mx-auto size-8" />
        <h1 className="mt-4 text-center type-heading-lg">{member ? `${greeting ?? "Hello"}, Maya` : "What are you working on?"}</h1>
        {/* Like Perplexity's, Claude's and ChatGPT's home: no pitch under the heading. Only a new account gets a line. */}
        {member && preset.used === 0 && (
          <p className="mt-2 text-center type-body-sm text-muted-foreground">Your workspace is ready. Connect your data, or start with sample data.</p>
        )}
        <div className="mt-8 grid grid-cols-1 gap-3">
          <ConnectSources className="sm:justify-center" />
          <Composer
            id="spark-composer"
            rows={2}
            label="What you're working on"
            placeholder="Describe what you're looking for"
            value={draft}
            onValueChange={(v) => {
              setDraft(v)
              setNotice(false)
            }}
            onSubmit={submit}
            cost="1 credit"
            sendLabel={best ? `Open ${best.title}` : "Send"}
            className="w-full"
          />
          {notice && (
            <Alert variant="info">
              <AlertTitle>{looksLikeSource(draft) ? "Building from a link is a concept" : "Nothing to work from yet"}</AlertTitle>
              <AlertDescription>
                <p>
                  {looksLikeSource(draft)
                    ? "It isn't wired up in this demo. Open a sample to see a real result, with its sources."
                    : "Spark works from your data. Connect a source above, free and with no account, or start with sample data."}
                </p>
              </AlertDescription>
            </Alert>
          )}
        </div>
        <div className="mt-5 grid grid-cols-1 gap-6">
          {typing ? (
            <Matches query={draft} />
          ) : (
            <>
              <Suggestions pool={ranked} />
              <MadeWith />
            </>
          )}
        </div>
      </div>
    </div>
      {panel && (
        <aside aria-label="Side panel" className="hidden w-[320px] shrink-0 overflow-y-auto border-l bg-sidebar xl:block">
          <HomePanel />
        </aside>
      )}
    </div>
  )
}
