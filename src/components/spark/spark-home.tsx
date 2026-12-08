"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, ArrowUp, FolderUp, Link2, LayoutGrid, PanelRightClose, PanelRightOpen } from "lucide-react"
import { cn } from "cn"
import { PANE_MIN, usePaneWidth } from "@/components/spark/shell"
import { ResizeHandle } from "@/components/ui/resize-handle"
import { ExampleCard } from "@/components/spark/example-card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Chip, ChipGroup } from "@/components/ui/chip"
import { exampleCategories, examples, type Example } from "@/lib/spark-examples"
import { ModePicker } from "@/components/spark/mode-picker"
import { getMode, type SparkMode } from "@/lib/spark-modes"

// ── Matching ─────────────────────────────────────────────────────────────────
// What the right pane does with what you type: score each community example on its title,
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

function GetStarted({ onLink }: { onLink: () => void }) {
  const row = "group flex w-full cursor-pointer items-center gap-4 rounded-md border bg-card px-4 py-3.5 text-left hover:border-edge"
  const icon = "size-5 shrink-0"
  return (
    <section aria-labelledby="start-title" className="grid gap-3">
      <h2 id="start-title" className="type-heading-md">Get started</h2>
      <div className="grid gap-2">
        <Link href="/spark/explore" className={row}>
          <LayoutGrid className={icon} strokeWidth={1.5} />
          <span className="grid flex-1">
            <span className="type-heading-sm">Open a community example</span>
            <span className="type-label">Nine datasets · no account · first answer free</span>
          </span>
          <ArrowRight className="size-4 opacity-0 group-hover:opacity-100" strokeWidth={1.5} />
        </Link>
        <button type="button" onClick={onLink} className={row}>
          <Link2 className={icon} strokeWidth={1.5} />
          <span className="grid flex-1">
            <span className="type-heading-sm">Build from a link</span>
            <span className="type-label">A YouTube channel, a ticker, a website · concept</span>
          </span>
          <ArrowRight className="size-4 opacity-0 group-hover:opacity-100" strokeWidth={1.5} />
        </button>
        <Link href="/signup?plan=free" className={row}>
          <FolderUp className={icon} strokeWidth={1.5} />
          <span className="grid flex-1">
            <span className="type-heading-sm">Bring your own files</span>
            <span className="type-label">Video, audio, PDFs, spreadsheets · free account</span>
          </span>
          <ArrowRight className="size-4 opacity-0 group-hover:opacity-100" strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  )
}

/** The community gallery with its tag chips. `wide` is the Explore page; otherwise it sits in the right pane. */
export function CommunityGallery({ query = "", wide = false, title = "From the community" }: { query?: string; wide?: boolean; title?: string }) {
  const [tag, setTag] = React.useState("All")
  const pool = query.trim() ? matchExamples(query) : examples
  const shown = tag === "All" ? pool : pool.filter((e) => e.category === tag)
  const count = (c: string) => pool.filter((e) => e.category === c).length
  return (
    <section aria-labelledby="community-title" className="grid grid-cols-1 gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="community-title" className={wide ? "sr-only" : "type-heading-md"}>
          {title}
        </h2>
        {!wide && (
          <Link href="/spark/explore" className="type-label underline underline-offset-[3px] hover:text-foreground">
            See all
          </Link>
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

/**
 * The Spark home, Mindtrip-style: the question and the composer in the middle, and a right pane
 * that starts as the community gallery and turns into matches as you type. Enter opens the
 * closest example. On phones the pane's content follows the composer.
 */
export function SparkHome({ mode: initialMode = "ask" }: { mode?: SparkMode }) {
  const [modeId, setModeId] = React.useState<SparkMode>(initialMode)
  const mode = getMode(modeId)
  const router = useRouter()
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

  /** Switch the kind of question in place, keeping the draft; the URL follows so it can be shared. */
  function pickMode(next: SparkMode) {
    setModeId(next)
    const url = next === "ask" ? "/spark" : `/spark?mode=${next}`
    window.history.replaceState(null, "", url)
    input.current?.focus()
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
            <Button type="button" variant="ghost" size="sm" onClick={() => setPaneOpen(true)}>
              <PanelRightOpen strokeWidth={1.5} /> Show community
            </Button>
          </div>
        )}
        <div className="flex flex-1 flex-col justify-center px-5 pt-10 pb-8 sm:px-8 lg:pt-6">
          <div className="mx-auto w-full max-w-[640px]">
            <h1 className="type-heading-lg">{mode.heading}</h1>
            <p className="mt-2 max-w-[540px] type-body-sm text-muted-foreground">{mode.lede}</p>
            <div className="mt-6 grid gap-2">
              <p className="type-key">Try one</p>
              <div className="flex flex-wrap gap-2">
                {starters.map((slug) => {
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
              {mode.label}: {mode.placeholder}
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
              placeholder={mode.placeholder}
              className="block w-full resize-none bg-transparent px-4 pt-4 pb-2 type-body outline-none placeholder:text-subtle-foreground"
            />
            <div className="flex items-center gap-3 px-3 pb-3">
              <ModePicker value={modeId} onChange={pickMode} />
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
                    {mode.cost}
                    <span className="hidden sm:inline">
                      {" "}· matches show <span className="lg:hidden">below</span>
                      <span className="hidden lg:inline">on the right</span>
                    </span>
                  </span>
                )}
              </span>
              <Button type="submit" size="icon-sm" aria-label={best ? `Open ${best.title}` : mode.label}>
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
                    : "Spark answers from a dataset. Open a community example, or sign up free to bring your own files."}
                </p>
              </AlertDescription>
            </Alert>
          )}
        </div>
      </div>

      {/* Right: the community, or what matches what you're typing */}
      {paneOpen && (
        <div className="relative hidden w-0 shrink-0 lg:block">
          <ResizeHandle edge="left" value={paneWidth} min={PANE_MIN} max={paneMax} label="Resize community pane" onResize={resizePane} onReset={resetPane} />
        </div>
      )}
      {paneOpen && (
        <aside
          aria-label={typing ? "Matching examples" : "Community"}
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
                <CommunityGallery />
                <GetStarted onLink={focusForLink} />
              </>
            )}
          </div>
        </aside>
      )}
    </div>
  )
}
