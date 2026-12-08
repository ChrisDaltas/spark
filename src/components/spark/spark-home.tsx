"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, FolderUp, Link2, LayoutGrid, PanelRightClose, PanelRightOpen } from "lucide-react"
import { cn } from "cn"
import { PANE_MIN, usePaneWidth } from "@/components/spark/shell"
import { ResizeHandle } from "@/components/ui/resize-handle"
import { ExampleCard } from "@/components/spark/example-card"
import { SparkMark } from "@/components/brand/spark-logo"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Composer } from "@/components/ui/composer"
import { ConnectKinds } from "@/components/spark/connect-kinds"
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
          <LayoutGrid className={icon} />
          <span className="grid flex-1">
            <span className="type-heading-sm">Try a sample dataset</span>
            <span className="type-label">Nine sandboxes of real files · no account · first answer free</span>
          </span>
          <ArrowRight className="size-4 opacity-0 group-hover:opacity-100" />
        </a>
        <button type="button" onClick={onLink} className={row}>
          <Link2 className={icon} />
          <span className="grid flex-1">
            <span className="type-heading-sm">Build from a link</span>
            <span className="type-label">A YouTube channel, a ticker, a website · concept</span>
          </span>
          <ArrowRight className="size-4 opacity-0 group-hover:opacity-100" />
        </button>
        <Link href={member ? "/spark/data" : "/signup?plan=free"} className={row}>
          <FolderUp className={icon} />
          <span className="grid flex-1">
            <span className="type-heading-sm">Bring your own files</span>
            <span className="type-label">Video, audio, PDFs, spreadsheets{member ? " · upload or connect" : " · free account"}</span>
          </span>
          <ArrowRight className="size-4 opacity-0 group-hover:opacity-100" />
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

/**
 * The Spark home, Mindtrip-style: the greeting and the prompt box in the middle, and a right pane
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
              <PanelRightOpen /> Show sample data
            </Button>
          </div>
        )}
        <div className="flex flex-1 flex-col justify-center px-5 pt-10 pb-10 sm:px-8 lg:pb-16">
          <div className="mx-auto w-full max-w-[680px]">
            <h1 className="flex items-center gap-3 type-heading-lg">
              <SparkMark className="size-6" />
              {member ? `${greeting ?? "Hello"}, Maya` : "What do you want Graphon to remember?"}
            </h1>
            <p className="mt-2 max-w-[540px] type-body-sm text-muted-foreground">
              {member && preset.used === 0
                ? "Your workspace is ready. Bring your own files, or start with sample data."
                : "Spark remembers your videos, calls, PDFs and spreadsheets, and how they connect, so you can work across all of them at once."}
            </p>
            {/* The prompt box sits right under the greeting, as on Claude's and ChatGPT's home, with
                a button for each kind of data you can connect over it. */}
            <div className="mt-8 grid gap-3">
              <ConnectKinds />
          <Composer
            id="spark-composer"
            inputRef={input}
            rows={2}
            label="What you're working on"
            placeholder="What are you working on?"
            value={draft}
            onValueChange={(v) => {
              setDraft(v)
              setNotice(false)
              setPaneOpen(true)
            }}
            onSubmit={submit}
            cost="1 credit"
            sendLabel={best ? `Open ${best.title}` : "Send"}
            hint={
              best ? (
                <>
                  Enter opens <span className="text-foreground">{best.title}</span>, the closest example
                </>
              ) : typing ? (
                "No close example. Enter to try it anyway."
              ) : (
                <>
                  Matching examples show <span className="lg:hidden">below</span>
                  <span className="hidden lg:inline">on the right</span> as you type
                </>
              )
            }
            className="w-full"
          />
          {notice && (
            <Alert variant="info">
              <AlertTitle>{looksLikeSource(draft) ? "Building from a link is a concept" : "Nothing to work from yet"}</AlertTitle>
              <AlertDescription>
                <p>
                  {looksLikeSource(draft)
                    ? "It isn't wired up in this demo. Open an example to see a real answer, with its sources."
                    : "Spark works from your files. Start with sample data, or sign up free to bring your own."}
                </p>
              </AlertDescription>
            </Alert>
          )}
            </div>
          </div>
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
              <PanelRightClose className="size-4" />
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
