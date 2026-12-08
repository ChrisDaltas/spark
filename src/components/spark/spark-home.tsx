"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, ArrowUp, FolderUp, Link2, LayoutGrid, PanelRightClose, PanelRightOpen } from "lucide-react"
import { cn } from "cn"
import { PANE_MIN, usePaneWidth } from "@/components/spark/shell"
import { ResizeHandle } from "@/components/ui/resize-handle"
import { ExampleCard } from "@/components/spark/example-card"
import { SparkMark } from "@/components/brand/spark-logo"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Chip, ChipGroup } from "@/components/ui/chip"
import { useDemo } from "@/components/spark/demo-provider"
import { preferredCategories, useProfile } from "@/lib/profile"
import { exampleCategories, examples, type Example, type ExampleCategory } from "@/lib/spark-examples"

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

/** A link, a ticker or a channel: something Graphon could build a dataset from (a concept). */
const looksLikeSource = (s: string) => /https?:\/\/|www\.|\.com|\.org|youtube|@\w|^\$?[A-Z]{1,5}$/.test(s.trim())

// ── Pieces ───────────────────────────────────────────────────────────────────

function GetStarted({ onLink, member }: { onLink: () => void; member: boolean }) {
  const row = "group flex w-full cursor-pointer items-center gap-4 rounded-md border bg-card px-4 py-3.5 text-left hover:border-edge"
  const icon = "size-5 shrink-0"
  return (
    <section aria-labelledby="start-title" className="grid gap-3">
      <h2 id="start-title" className="type-heading-md">Get started</h2>
      <div className="grid gap-2">
        <a href="#samples-title" className={row}>
          <LayoutGrid className={icon} strokeWidth={1.5} />
          <span className="grid flex-1">
            <span className="type-heading-sm">Try a sample dataset</span>
            <span className="type-label">Nine sandboxes of real files · no account · first answer free</span>
          </span>
          <ArrowRight className="size-4 opacity-0 group-hover:opacity-100" strokeWidth={1.5} />
        </a>
        <button type="button" onClick={onLink} className={row}>
          <Link2 className={icon} strokeWidth={1.5} />
          <span className="grid flex-1">
            <span className="type-heading-sm">Build from a link</span>
            <span className="type-label">A YouTube channel, a ticker, a website · concept</span>
          </span>
          <ArrowRight className="size-4 opacity-0 group-hover:opacity-100" strokeWidth={1.5} />
        </button>
        <Link href={member ? "/spark/data" : "/signup?plan=free"} className={row}>
          <FolderUp className={icon} strokeWidth={1.5} />
          <span className="grid flex-1">
            <span className="type-heading-sm">Bring your own files</span>
            <span className="type-label">Video, audio, PDFs, spreadsheets{member ? " · upload or connect" : " · free account"}</span>
          </span>
          <ArrowRight className="size-4 opacity-0 group-hover:opacity-100" strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  )
}

/**
 * The sample data: sandboxes of real files to try Spark on, and ideas for what to do with your own.
 * Lives on Home (the right pane on wide screens, under the composer on phones), filtered by field.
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

/** What the right pane shows while you type: the closest examples, or the link idea. */
function Matches({ query, onClear }: { query: string; onClear: () => void }) {
  const found = matchExamples(query)
  const source = looksLikeSource(query)
  return (
    <div className="grid grid-cols-1 gap-6">
      <div className="flex items-baseline justify-between gap-4">
        <p className="min-w-0 truncate type-heading-md">
          {found.length > 0 ? `${found.length} ${found.length === 1 ? "example matches" : "examples match"}` : "No example matches yet"}
          <span className="text-muted-foreground"> “{query.trim()}”</span>
        </p>
        <button type="button" onClick={onClear} className="shrink-0 cursor-pointer type-label underline underline-offset-[3px] hover:text-foreground">
          Clear
        </button>
      </div>
      {source && (
        <Alert variant="info">
          <AlertTitle>Build a dataset from this</AlertTitle>
          <AlertDescription>
            <p>
              Graphon would pull in the videos, filings or pages behind it and answer across all of them. A concept: not wired up
              in this demo.
            </p>
          </AlertDescription>
        </Alert>
      )}
      {found.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {found.map((e) => (
            <ExampleCard key={e.slug} example={e} compact />
          ))}
        </div>
      ) : (
        !source && (
          <p className="type-body-sm text-muted-foreground">
            Try a word from a field you work in: bread, margins, turbines, onboarding.
          </p>
        )
      )}
    </div>
  )
}

// ── The home ─────────────────────────────────────────────────────────────────

const starters = ["bakery-line", "nasa-spacewalk", "deal-room"]
/** Three starter questions: one from each field the person picked at sign-up, then the defaults. */
const startersFor = (prefer: ExampleCategory[]) => {
  const picked = prefer.map((c) => examples.find((e) => e.category === c)?.slug).filter((x): x is string => !!x)
  return [...new Set([...picked, ...starters])].slice(0, 3)
}

/**
 * The Spark home, Mindtrip-style: the question and the composer in the middle, and a right pane
 * that starts as the sample data and turns into matches as you type. Enter opens the
 * closest example. On phones the pane's content follows the composer.
 */
/** "Good morning" etc., from the reader's clock. Server render has none, so it fills in after hydration. */
const partOfDay = () => {
  const h = new Date().getHours()
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"
}
const noSubscribe = () => () => {}

export function SparkHome() {
  const router = useRouter()
  const { preset } = useDemo()
  const member = preset.mode === "member"
  const profile = useProfile()
  const prefer = member ? preferredCategories(profile) : []
  const greeting = React.useSyncExternalStore(noSubscribe, partOfDay, () => null)
  const [draft, setDraft] = React.useState("")
  const [paneOpen, setPaneOpen] = React.useState(true)
  const { width: paneWidth, resize: resizePane, reset: resetPane, rowRef: paneRowRef, max: paneMax } = usePaneWidth("spark.pane.community", 560, paneOpen)
  const [notice, setNotice] = React.useState(false)
  const input = React.useRef<HTMLTextAreaElement>(null)
  const typing = draft.trim().length >= 2
  const best = typing ? matchExamples(draft)[0] : undefined

  function submit() {
    if (!draft.trim()) return
    if (best) router.push(`/spark/${best.slug}`)
    else setNotice(true)
  }

  function focusForLink() {
    setPaneOpen(true)
    input.current?.focus()
    if (!draft) setDraft("youtube.com/@")
  }

  return (
    <div ref={paneRowRef} className="flex flex-1 flex-col lg:min-h-0 lg:flex-row">
      {/* Middle: the question */}
      <div className="flex min-w-0 flex-1 flex-col lg:overflow-y-auto">
        {!paneOpen && (
          <div className="hidden justify-end px-6 pt-4 lg:flex">
            <Button type="button" variant="outline" size="sm" onClick={() => setPaneOpen(true)}>
              <PanelRightOpen strokeWidth={1.5} /> Show sample data
            </Button>
          </div>
        )}
        <div className="flex flex-1 flex-col justify-center px-5 pt-10 pb-8 sm:px-8 lg:pt-6">
          <div className="mx-auto w-full max-w-[640px]">
            <h1 className="flex items-center gap-3 type-heading-lg">
              <SparkMark className="size-6" />
              {member ? `${greeting ?? "Hello"}, Maya` : "What do you want Graphon to remember?"}
            </h1>
            <p className="mt-2 max-w-[540px] type-body-sm text-muted-foreground">
              {member && preset.used === 0
                ? "Your workspace is ready. Bring your own files, or try a sample first: every answer shows where it came from."
                : "Get answers across video, audio, PDFs and spreadsheets at once. Every answer shows where it came from."}
            </p>
            <div className="mt-6 grid gap-2">
              <p className="type-key">Try one</p>
              <div className="flex flex-wrap gap-2">
                {startersFor(prefer).map((slug) => {
                  const e = examples.find((x) => x.slug === slug)!
                  return (
                    <Button key={slug} asChild variant="outline" size="sm" className="h-auto max-w-full shrink py-2 text-left whitespace-normal">
                      <Link href={`/spark/${slug}`}>{e.primary.q}</Link>
                    </Button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* The composer: pinned to the bottom of the middle column on wide screens */}
        <div className="z-10 bg-background px-5 pb-6 sm:px-8 lg:sticky lg:bottom-0 lg:pt-3">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              submit()
            }}
            className="mx-auto w-full max-w-[640px] rounded-lg border border-edge bg-card focus-within:shadow-featured"
          >
            <label htmlFor="spark-composer" className="sr-only">
              Your question
            </label>
            <textarea
              id="spark-composer"
              ref={input}
              rows={2}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value)
                setNotice(false)
                setPaneOpen(true)
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  submit()
                }
              }}
              placeholder="A question about bread, margins, game film… or paste a link"
              className="block w-full resize-none bg-transparent px-4 pt-4 pb-2 type-body outline-none placeholder:text-subtle-foreground"
            />
            <div className="flex items-center gap-3 px-3 pb-3">
              <span className="min-w-0 flex-1 truncate type-label" aria-live="polite">
                {best ? (
                  <>
                    Enter opens <span className="text-foreground">{best.title}</span>
                    <span className="hidden sm:inline">, the closest example</span>
                  </>
                ) : typing ? (
                  "No close example. Enter to try it anyway."
                ) : (
                  <span>
                    1 credit
                    <span className="hidden sm:inline">
                      {" "}· matches show <span className="lg:hidden">below</span>
                      <span className="hidden lg:inline">on the right</span>
                    </span>
                  </span>
                )}
              </span>
              <Button type="submit" size="icon-sm" aria-label={best ? `Open ${best.title}` : "Send"}>
                <ArrowUp strokeWidth={1.5} />
              </Button>
            </div>
          </form>
          {notice && (
            <Alert variant="info" className="mx-auto mt-3 max-w-[640px]">
              <AlertTitle>{looksLikeSource(draft) ? "Building from a link is a concept" : "Nothing to answer from yet"}</AlertTitle>
              <AlertDescription>
                <p>
                  {looksLikeSource(draft)
                    ? "It isn't wired up in this demo. Open an example to see a real answer, with its sources."
                    : "Spark answers from a dataset. Try a sample dataset, or sign up free to bring your own files."}
                </p>
              </AlertDescription>
            </Alert>
          )}
        </div>
      </div>

      {/* Right: the sample data, or what matches what you're typing */}
      {paneOpen && (
        <div className="relative hidden w-0 shrink-0 lg:block">
          <ResizeHandle edge="left" value={paneWidth} min={PANE_MIN} max={paneMax} label="Resize sample data pane" onResize={resizePane} onReset={resetPane} />
        </div>
      )}
      {paneOpen && (
        <aside
          aria-label={typing ? "Matching sample data" : "Sample data"}
          style={{ "--pane-w": `${paneWidth}px` } as React.CSSProperties}
          className="border-t bg-card lg:w-[min(var(--pane-w),calc(100%_-_var(--chat-min)))] lg:shrink-0 lg:overflow-y-auto lg:border-t-0 lg:border-l"
        >
          <div className="grid gap-10 px-5 pt-8 pb-16 sm:px-8 lg:px-6 lg:pt-6">
            <button
              type="button"
              onClick={() => setPaneOpen(false)}
              aria-label="Hide this pane"
              className="-mb-8 hidden size-8 cursor-pointer items-center justify-center justify-self-end hover:bg-accent lg:inline-flex"
            >
              <PanelRightClose className="size-4" strokeWidth={1.5} />
            </button>
            {typing ? (
              <Matches query={draft} onClear={() => setDraft("")} />
            ) : (
              <>
                <SampleGallery prefer={prefer} member={member} title={prefer.length ? `Sample data for ${prefer.slice(0, 2).join(" and ").toLowerCase()}` : undefined} />
                <GetStarted onLink={focusForLink} member={member} />
              </>
            )}
          </div>
        </aside>
      )}
    </div>
  )
}
