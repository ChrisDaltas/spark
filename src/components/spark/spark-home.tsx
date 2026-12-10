"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { ArrowRight, PanelRightClose, PanelRightOpen, Shuffle } from "lucide-react"
import { cn } from "cn"
import { ExampleCard } from "@/components/spark/example-card"
import { SparkMark } from "@/components/brand/spark-logo"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Composer } from "@/components/ui/composer"
import { ConnectKinds } from "@/components/spark/connect-kinds"
import { HomePanel } from "@/components/spark/home-panel"
import { useStoredNumber } from "@/components/spark/shell"
import { Chip, ChipGroup } from "@/components/ui/chip"
import { useDemo } from "@/components/spark/demo-provider"
import { preferredCategories, useProfile } from "@/lib/profile"
import { coverSrc, exampleCategories, examples, type Example, type ExampleCategory } from "@/lib/spark-examples"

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
const fmt = (n: number) => n.toLocaleString("en-US")

/** A small square of a sample's cover, as the icon in a suggestion or a match. */
function Thumb({ slug, className }: { slug: string; className?: string }) {
  return (
    <span className={cn("relative block shrink-0 overflow-hidden rounded-xs bg-muted", className)}>
      <Image src={coverSrc(slug)} alt="" fill sizes="64px" className="object-cover" />
    </span>
  )
}

/** Three sample prompts at a time under the prompt box, and a shuffle for the next three. */
function Suggestions({ pool }: { pool: Example[] }) {
  const [page, setPage] = React.useState(0)
  const per = 3
  const pages = Math.max(1, Math.ceil(pool.length / per))
  const shown = pool.slice((page % pages) * per, (page % pages) * per + per)
  return (
    <div className="flex items-center gap-2">
      <ul aria-label="Try one" className="flex min-w-0 flex-1 gap-2 overflow-x-auto py-1 [mask-image:linear-gradient(to_right,black_calc(100%-2rem),transparent)] [scrollbar-width:none]">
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
      </ul>
      {pages > 1 && (
        <button
          type="button"
          onClick={() => setPage((p) => p + 1)}
          aria-label="Show other suggestions"
          className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-accent"
        >
          <Shuffle className="size-4" />
        </button>
      )}
    </div>
  )
}

/** One featured sample, like Perplexity's single card under its prompt box. */
function Featured({ example, visitor }: { example: Example; visitor: boolean }) {
  return (
    <Link
      href={`/spark/${example.slug}`}
      className="group flex items-center gap-4 rounded-lg border bg-card p-3 pr-4 hover:border-edge"
    >
      <span className="relative block aspect-video w-24 shrink-0 overflow-hidden rounded-md bg-muted sm:w-28">
        <Image src={coverSrc(example.slug)} alt="" fill sizes="112px" className="object-cover" />
      </span>
      <span className="grid min-w-0 flex-1 gap-0.5">
        <span className="type-heading-sm">Try it on {example.title}</span>
        <span className="type-body-sm text-muted-foreground">
          {example.makes
            ? `${example.makes.length} things to make, like “${example.makes[0].title}”, from ${fmt(example.fileCount)} files.`
            : `“${example.primary.q}”, across ${fmt(example.fileCount)} files.`}{" "}
          Free{visitor ? ", no account" : ""}.
        </span>
      </span>
      <span className="hidden shrink-0 items-center gap-1.5 text-sm font-medium sm:inline-flex">
        Try it <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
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
 * heading, the connect buttons over the prompt box, a row of sample prompts with a shuffle, and one
 * featured sample. While you type, the closest samples list under the box and Enter opens the first.
 * The full gallery is "Sample data" in the nav (/spark/explore).
 */
export function SparkHome() {
  const router = useRouter()
  const { preset } = useDemo()
  const member = preset.mode === "member"
  const visitor = preset.mode === "anonymous"
  const profile = useProfile()
  const prefer = member ? preferredCategories(profile) : []
  const greeting = React.useSyncExternalStore(noSubscribe, partOfDay, () => null)
  const [draft, setDraft] = React.useState("")
  const [notice, setNotice] = React.useState(false)
  const typing = draft.trim().length >= 2
  const best = typing ? matchExamples(draft)[0] : undefined
  const rank = (e: Example) => (prefer.includes(e.category) ? prefer.indexOf(e.category) : prefer.length)
  const ranked = [...examples].sort((a, b) => rank(a) - rank(b))
  const [featured, ...rest] = ranked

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
      <div className="mx-auto w-full max-w-[720px] px-5 pt-12 pb-16 sm:px-8 lg:pt-[14vh]">
        <SparkMark className="mx-auto size-8" />
        <h1 className="mt-4 text-center type-heading-lg">{member ? `${greeting ?? "Hello"}, Maya` : "What are you working on?"}</h1>
        {/* Like Perplexity's, Claude's and ChatGPT's home: no pitch under the heading. Only a new account gets a line. */}
        {member && preset.used === 0 && (
          <p className="mt-2 text-center type-body-sm text-muted-foreground">Your workspace is ready. Connect your data, or start with sample data.</p>
        )}
        <div className="mt-8 grid grid-cols-1 gap-3">
          <ConnectKinds className="sm:justify-center" />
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
                    : "Spark works from your files. Start with sample data, or sign up free to bring your own."}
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
              <Suggestions pool={rest} />
              <div className="grid grid-cols-1 gap-2">
                <Featured example={featured} visitor={visitor} />
                <Link href="/spark/explore" className="justify-self-center type-label underline underline-offset-[3px] hover:text-foreground">
                  See all sample data
                </Link>
              </div>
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
