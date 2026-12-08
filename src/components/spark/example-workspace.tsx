"use client"

import * as React from "react"
import { SparkMark } from "@/components/brand/spark-logo"
import Link from "next/link"
import { ArrowLeft, ArrowUp, AudioLines, PanelRightClose, PanelRightOpen, Play, Plus } from "lucide-react"
import { cn } from "cn"
import { PANE_MIN, usePaneWidth } from "@/components/spark/shell"
import { ResizeHandle } from "@/components/ui/resize-handle"
import { useDemo } from "@/components/spark/demo-provider"
import { Alert, AlertActions, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { ExampleCard } from "@/components/spark/example-card"
import { FileChip, type FileKind } from "@/components/ui/file-chip"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import { creditAdvice, RESET_LABEL } from "@/lib/demo"
import { getPlan, usd } from "@/lib/plans"
import { examples, type Example, type QA, type SourceFile } from "@/lib/spark-examples"

const fmt = (n: number) => n.toLocaleString("en-US")

type Turn = { qa: QA; cost: "saved" | "credit"; pending?: boolean } | { note: string; q: string }
type Focus = { file: string; at: string }

/** Answer text with its [n] markers turned into small numbered squares. */
function AnswerText({ qa, onCite }: { qa: QA; onCite: (f: Focus) => void }) {
  return (
    <div className="grid gap-3 type-body">
      {qa.a.map((para, i) => (
        <p key={i}>
          {para.split(/(\[\d+\])/g).map((part, j) => {
            const m = part.match(/^\[(\d+)\]$/)
            if (!m) return <React.Fragment key={j}>{part}</React.Fragment>
            const cite = qa.cites[Number(m[1]) - 1]
            return (
              <button
                key={j}
                type="button"
                onClick={() => cite && onCite(cite)}
                aria-label={`Source ${m[1]}`}
                className="mx-0.5 inline-flex size-[18px] -translate-y-px cursor-pointer items-center justify-center rounded-xs border border-input align-middle text-[length:var(--text-label)] leading-none hover:border-foreground hover:bg-accent"
              >
                {m[1]}
              </button>
            )
          })}
        </p>
      ))}
    </div>
  )
}

/** The gate when there is nothing left to spend: sign-up for visitors, top-up or upgrade for members. */
function OutOfCredits() {
  const { preset, planId, used, total, openCredits } = useDemo()
  if (preset.mode === "anonymous")
    return (
      <Alert variant="brand">
        <AlertTitle>That was your last free question</AlertTitle>
        <AlertDescription>
          <p>Sign up free to keep going: 100 credits a month, your own files, no card.</p>
        </AlertDescription>
        <AlertActions>
          <Button asChild variant="brand" size="sm">
            <Link href="/signup?plan=free">Sign up free</Link>
          </Button>
          <Link href="/pricing" className="text-sm underline underline-offset-[3px]">
            See plans
          </Link>
        </AlertActions>
      </Alert>
    )
  // The banner above already says what's paused and what's safe; here, at the point of asking,
  // say what it takes to keep going, with the price.
  const advice = creditAdvice(planId, used, total, preset.day)
  const topUpFirst = advice.pick === "topup"
  return (
    <Alert variant="destructive">
      <AlertTitle>Add credits to keep going</AlertTitle>
      <AlertDescription>
        <p>
          {topUpFirst
            ? `A ${fmt(advice.pack.credits)}-credit top-up is ${usd(advice.pack.price)} and keeps for 12 months. Or move to ${advice.next.name}: ${fmt(advice.next.credits ?? 0)} credits a month for ${usd(advice.next.monthly ?? 0)}.`
            : `${advice.next.name} is ${usd(advice.next.monthly ?? 0)} a month for ${fmt(advice.next.credits ?? 0)} credits, less than topping up at your pace. Or add a one-time pack.`}{" "}
          Otherwise questions return on {RESET_LABEL}.
        </p>
      </AlertDescription>
      <AlertActions>
        <Button variant="brand" size="sm" onClick={() => openCredits(advice.pick)}>
          {topUpFirst ? "Top up" : `Upgrade to ${advice.next.name}`}
        </Button>
        <Button variant="link" size="sm" onClick={() => openCredits(topUpFirst ? "monthly" : "topup")}>
          {topUpFirst ? "Upgrade plan" : "Top up instead"}
        </Button>
      </AlertActions>
    </Alert>
  )
}

const toneBg: Record<FileKind, string> = {
  video: "bg-tone-video",
  audio: "bg-tone-audio",
  pdf: "bg-tone-pdf",
  text: "bg-tone-text",
  data: "bg-tone-data",
}

/**
 * The cited moment, drawn as a plate: a frame at the timestamp for video and audio, the page with
 * the passage marked for documents, the rows for a spreadsheet. Stand-ins for the real viewers.
 */
/** Neutral stand-in rows for any data file's preview; the outlined row is the cited one. */
const previewRows = [
  ["41", "0.82", "226.0", "118"],
  ["42", "0.84", "229.5", "121"],
  ["43", "0.91", "241.2", "126"],
  ["44", "0.93", "243.8", "131"],
  ["45", "0.88", "238.1", "124"],
]

function SourcePreview({ file, at }: { file: SourceFile; at: string }) {
  const tone = toneBg[file.kind]
  return (
    <figure className="overflow-hidden rounded-md border border-edge bg-background">
      {file.kind === "video" || file.kind === "audio" ? (
        <div className={cn("relative flex aspect-video items-center justify-center", tone)}>
          {file.kind === "video" ? (
            <Play className="size-10 fill-foreground" strokeWidth={1} />
          ) : (
            <AudioLines className="size-12" strokeWidth={1} />
          )}
          <span className="absolute bottom-3 left-3 bg-foreground px-2 py-1 text-[length:var(--text-label)] text-background tabular-nums">
            {at}
          </span>
        </div>
      ) : file.kind === "data" ? (
        <div className="grid gap-px bg-border p-px text-[length:var(--text-label)]" aria-hidden>
          {Array.from({ length: 6 }, (_, r) => (
            <div key={r} className={cn("grid grid-cols-4 gap-px", r === 3 && "outline-2 outline-foreground")}>
              {Array.from({ length: 4 }, (_, c) => (
                <span key={c} className={cn("h-7 px-2 leading-7", r === 0 ? "bg-muted" : r === 3 ? cn(tone) : "bg-background")}>
                  {r === 0 ? ["row", "A", "B", "C"][c] : previewRows[r - 1][c]}
                </span>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-2 bg-card px-6 py-5" aria-hidden>
          {[92, 100, 84, 96, 70, 100, 88, 60].map((w, k) => (
            <i key={k} className={cn("block h-2", k === 3 || k === 4 ? tone : "bg-muted")} style={{ width: `${w}%` }} />
          ))}
        </div>
      )}
      <figcaption className="flex items-center justify-between gap-3 border-t border-edge px-3 py-2">
        <span className="min-w-0 truncate type-body-sm font-medium">{file.name}</span>
        <span className="shrink-0 type-label">{at}</span>
      </figcaption>
    </figure>
  )
}

/**
 * The right pane in an example: the dataset's files. It follows the conversation: while an
 * answer is being worked out it shows which files are being read; when the answer lands, the
 * cited files get their numbers and the first one opens at the cited moment. Clicking a citation
 * in the answer brings that file here.
 */
function SourcesPane({ example, focus, cited, reading, onFocus }: {
  example: Example
  focus: Focus | null
  cited: Map<string, { n: number; at: string }[]>
  reading: string[]
  onFocus: (f: Focus) => void
}) {
  const focused = focus ? example.files.find((f) => f.id === focus.file) : undefined
  const related = examples.filter((e) => e.slug !== example.slug && e.category === example.category).concat(examples.filter((e) => e.slug !== example.slug && e.category !== example.category)).slice(0, 2)
  const { preset, planId } = useDemo()
  const member = preset.mode !== "anonymous"
  const plan = getPlan(planId)
  // Cited files first, in citation order; the rest keep the dataset's order.
  const first = (id: string) => cited.get(id)?.[0]?.n ?? Infinity
  const ordered = [...example.files].sort((a, b) => first(a.id) - first(b.id))
  return (
    <div className="grid gap-8 px-5 pt-6 pb-16 sm:px-8 lg:px-6">
      <div className="grid gap-1">
        <h2 className="type-heading-md">Sources</h2>
        <p className="type-label" aria-live="polite">
          {reading.length > 0
            ? `Reading ${reading.length} of ${example.fileCount} files…`
            : cited.size > 0
              ? `${example.fileCount} files · the last answer cites ${cited.size}`
              : `${example.fileCount} files · ${example.size}`}
        </p>
      </div>

      {focused && focus && reading.length === 0 && <SourcePreview file={focused} at={focus.at} />}

      <ul className="border-t border-edge">
        {ordered.map((f) => {
          // While a new answer is being worked out, the last answer's numbers no longer apply.
          const marks = reading.length > 0 ? [] : (cited.get(f.id) ?? [])
          const isReading = reading.includes(f.id)
          const active = focus?.file === f.id && reading.length === 0
          return (
            <li key={f.id}>
              <button
                type="button"
                disabled={marks.length === 0}
                onClick={() => marks[0] && onFocus({ file: f.id, at: marks[0].at })}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 border-b border-l-2 border-l-transparent px-3 py-2.5 text-left",
                  marks.length > 0 && "cursor-pointer hover:bg-accent",
                  active && "border-l-foreground bg-accent",
                  isReading && "bg-accent/60",
                  reading.length > 0 && !isReading && "opacity-45"
                )}
              >
                <span className="truncate type-body-sm font-medium">{f.name}</span>
                <span className="flex gap-1">
                  {isReading ? (
                    <span className="type-label animate-pulse">reading</span>
                  ) : (
                    marks.map((m) => (
                      <span key={m.n} className="inline-flex size-[18px] items-center justify-center rounded-xs border border-edge text-[length:var(--text-label)] leading-none">
                        {m.n}
                      </span>
                    ))
                  )}
                </span>
                <span className="col-span-2 flex items-center gap-2">
                  <FileChip kind={f.kind}>{f.kind}</FileChip>
                  <span className="type-label">{f.meta}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <div className="-mt-5 grid gap-4">
        <p className="type-label">and {example.fileCount - example.files.length} more in this dataset</p>
        <div className="grid gap-2">
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href={member ? "/spark" : "/signup?plan=free"}>
              <Plus strokeWidth={1.5} /> Use your own files
            </Link>
          </Button>
          <p className="type-label">
            {member
              ? `Try the same with your files · ${plan.storage} on ${plan.name}`
              : "Needs a free account, so your files are saved."}
          </p>
        </div>
      </div>

      <section aria-labelledby="related-title" className="grid gap-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="related-title" className="type-heading-md">More from the community</h2>
          <Link href="/spark/explore" className="type-label underline underline-offset-[3px] hover:text-foreground">
            See all
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {related.map((e) => (
            <ExampleCard key={e.slug} example={e} compact />
          ))}
        </div>
      </section>
    </div>
  )
}

const THINK_MS = 1400

/** One example, open: the conversation in the middle, its sources in the right pane. */
export function ExampleWorkspace({ example }: { example: Example }) {
  const demo = useDemo()
  const [turns, setTurns] = React.useState<Turn[]>([{ qa: example.primary, cost: "saved" }])
  const [focus, setFocus] = React.useState<Focus | null>(example.primary.cites[0] ?? null)
  const [reading, setReading] = React.useState<string[]>([])
  const [paneOpen, setPaneOpen] = React.useState(true)
  const { width: paneWidth, resize: resizePane, reset: resetPane, rowRef: paneRowRef, max: paneMax } = usePaneWidth("spark.pane.sources", 480, paneOpen)
  const [view, setView] = React.useState<"chat" | "sources">("chat")
  const [draft, setDraft] = React.useState("")
  const endRef = React.useRef<HTMLDivElement>(null)

  const asked = new Set(turns.flatMap((t) => ("qa" in t ? [t.qa.q] : [])))
  const suggestions = example.followUps.filter((f) => !asked.has(f.q))
  const out = demo.remaining <= 0
  const visitor = demo.preset.mode === "anonymous"
  const busy = reading.length > 0
  const fileById = (id: string) => example.files.find((f) => f.id === id)

  // Which files the latest finished answer cites, with their numbers: the pane's "pins".
  const latest = [...turns].reverse().find((t): t is Extract<Turn, { qa: QA }> => "qa" in t && !t.pending)
  const cited = new Map<string, { n: number; at: string }[]>()
  latest?.qa.cites.forEach((c, i) => cited.set(c.file, [...(cited.get(c.file) ?? []), { n: i + 1, at: c.at }]))

  const scrollDown = () => requestAnimationFrame(() => endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }))

  const showSource = (f: Focus) => {
    setFocus(f)
    setPaneOpen(true)
    setView("sources")
  }

  const askSuggested = (qa: QA) => {
    if (busy || !demo.ask()) return
    setTurns((t) => [...t, { qa, cost: "credit", pending: true }])
    setReading([...new Set(qa.cites.map((c) => c.file))])
    setPaneOpen(true)
    scrollDown()
    window.setTimeout(() => {
      setTurns((t) => t.map((x) => ("qa" in x && x.qa === qa ? { ...x, pending: false } : x)))
      setReading([])
      setFocus(qa.cites[0] ?? null)
      scrollDown()
    }, THINK_MS)
  }

  const askFreeText = (e: React.FormEvent) => {
    e.preventDefault()
    const q = draft.trim()
    if (!q) return
    setTurns((t) => [
      ...t,
      { q, note: "This example answers its prepared questions in the concept. Pick one below; it won't cost you for this." },
    ])
    setDraft("")
    scrollDown()
  }

  return (
    <div ref={paneRowRef} className="flex flex-1 flex-col lg:min-h-0 lg:flex-row">
      <div className={cn("flex min-w-0 flex-1 flex-col lg:overflow-y-auto", view === "sources" && "hidden lg:flex")}>
        <div className="sticky top-14 z-20 flex min-h-14 items-center gap-3 border-b bg-background px-5 py-2 sm:px-6 lg:top-0">
          <Link href="/spark" aria-label="All examples" className="inline-flex size-8 shrink-0 items-center justify-center hover:bg-accent">
            <ArrowLeft className="size-4" strokeWidth={1.5} />
          </Link>
          <div className="grid min-w-0 flex-1">
            <h1 className="truncate type-heading-sm">{example.title}</h1>
            <p className="truncate type-label">
              {example.category} · shared by {example.by}
            </p>
          </div>
          <span className="hidden shrink-0 items-center gap-1.5 2xl:flex">
            {(Object.keys(example.mix) as FileKind[]).map((k) => (
              <FileChip key={k} kind={k}>
                {example.mix[k]} {k}
              </FileChip>
            ))}
          </span>
          <Segmented value={view} onValueChange={(v) => setView(v as "chat" | "sources")} aria-label="Show" className="shrink-0 lg:hidden">
            <SegmentedItem value="chat" className="h-8 px-3">Chat</SegmentedItem>
            <SegmentedItem value="sources" className="h-8 px-3">Sources</SegmentedItem>
          </Segmented>
          <button
            type="button"
            onClick={() => setPaneOpen((o) => !o)}
            aria-label={paneOpen ? "Hide sources" : "Show sources"}
            aria-pressed={paneOpen}
            className="hidden size-9 shrink-0 cursor-pointer items-center justify-center hover:bg-accent lg:inline-flex"
          >
            {paneOpen ? <PanelRightClose className="size-4" strokeWidth={1.5} /> : <PanelRightOpen className="size-4" strokeWidth={1.5} />}
          </button>
        </div>

        <div className="mx-auto w-full max-w-[720px] flex-1 px-5 pt-8 pb-6 sm:px-8">
          <ol className="grid gap-10">
            {turns.map((t, i) => (
              <li key={i} className="grid gap-4">
                <div>
                  <p className="type-key">Your question</p>
                  <p className="mt-1.5 type-heading-md">{"qa" in t ? t.qa.q : t.q}</p>
                </div>
                {"qa" in t && t.pending ? (
                  <div className="grid gap-2 border-l-2 border-border pl-5" aria-live="polite">
                    <p className="flex items-center gap-2 type-body-sm">
                      <SparkMark thinking className="size-4" />
                      Reading {reading.length} files…
                    </p>
                    <ul className="grid gap-1">
                      {reading.map((id) => (
                        <li key={id} className="flex items-center gap-2 type-label animate-pulse">
                          <FileChip kind={fileById(id)?.kind ?? "text"}>{fileById(id)?.kind}</FileChip>
                          {fileById(id)?.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : "qa" in t ? (
                  <div className="grid gap-4 border-l-2 border-edge pl-5">
                    <AnswerText qa={t.qa} onCite={showSource} />
                    <ul className="flex flex-wrap gap-1.5" aria-label="Sources for this answer">
                      {t.qa.cites.map((c, n) => {
                        const f = fileById(c.file)
                        if (!f) return null
                        return (
                          <li key={n}>
                            <button
                              type="button"
                              onClick={() => showSource(c)}
                              className="flex cursor-pointer text-left hover:[&>span]:border-foreground"
                            >
                              <FileChip kind={f.kind}>
                                {n + 1} · {f.name.replace(/\.[a-z0-9]+$/i, "")} · {c.at}
                              </FileChip>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                    <p className="flex flex-wrap items-center gap-x-2 type-label">
                      {/* As in Claude: the mark rests under the latest answer. */}
                      {t === latest && <SparkMark className="size-4 text-foreground" />}
                      <span>
                      {t.cost === "saved"
                        ? "Saved answer · free"
                        : visitor
                          ? "1 free question"
                          : "1 credit"}{" "}
                      · {t.qa.cites.length} sources across{" "}
                      {[...new Set(t.qa.cites.map((c) => fileById(c.file)?.kind).filter(Boolean))].join(", ")}
                      </span>
                    </p>
                  </div>
                ) : (
                  <p className="border-l-2 border-border pl-5 type-body-sm text-muted-foreground">{t.note}</p>
                )}
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-3">
            {out ? (
              <OutOfCredits />
            ) : suggestions.length > 0 ? (
              <>
                <p className="type-key">Follow up</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((s) => (
                    <Button key={s.q} variant="outline" size="sm" disabled={busy} className="h-auto py-2 text-left whitespace-normal" onClick={() => askSuggested(s)}>
                      {s.q}
                    </Button>
                  ))}
                </div>
              </>
            ) : (
              <p className="type-label">
                That&apos;s every prepared question for this example.{" "}
                <Link href="/spark/explore" className="underline underline-offset-[3px] hover:text-foreground">
                  Open another
                </Link>
              </p>
            )}
          </div>
          <div ref={endRef} />
        </div>

        <div className="sticky bottom-0 z-10 border-t bg-background">
          <form onSubmit={askFreeText} className="mx-auto flex w-full max-w-[720px] items-center gap-2 px-5 py-3 sm:px-8">
            <label htmlFor="followup" className="sr-only">
              Your question about {example.title}
            </label>
            <input
              id="followup"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              disabled={out}
              placeholder={out ? demo.preset.mode === "anonymous" ? "Out of free questions" : "Out of credits" : `What else do you want to know about ${example.title}?`}
              className={cn(
                "h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-[15px] outline-none placeholder:text-subtle-foreground focus:border-foreground disabled:opacity-45"
              )}
            />
            <Button type="submit" size="icon" disabled={out} aria-label="Send">
              <ArrowUp strokeWidth={1.5} />
            </Button>
          </form>
        </div>
      </div>

      {paneOpen && (
        <div className="relative hidden w-0 shrink-0 lg:block">
          <ResizeHandle edge="left" value={paneWidth} min={PANE_MIN} max={paneMax} label="Resize sources pane" onResize={resizePane} onReset={resetPane} />
        </div>
      )}
      {(paneOpen || view === "sources") && (
        <aside
          aria-label="Sources"
          style={{ "--pane-w": `${paneWidth}px` } as React.CSSProperties}
          className={cn(
            "bg-card lg:w-[min(var(--pane-w),calc(100%_-_var(--chat-min)))] lg:shrink-0 lg:overflow-y-auto lg:border-l",
            view === "chat" && "hidden lg:block",
            !paneOpen && "lg:hidden"
          )}
        >
          <div className="sticky top-14 z-20 flex min-h-14 items-center gap-3 border-b bg-card px-5 py-2 sm:px-8 lg:hidden">
            <Link href="/spark" aria-label="All examples" className="inline-flex size-8 shrink-0 items-center justify-center hover:bg-accent">
              <ArrowLeft className="size-4" strokeWidth={1.5} />
            </Link>
            <div className="grid min-w-0 flex-1">
              <p className="truncate type-heading-sm">{example.title}</p>
              <p className="truncate type-label">
                {example.category} · shared by {example.by}
              </p>
            </div>
            <Segmented value={view} onValueChange={(v) => setView(v as "chat" | "sources")} aria-label="Show" className="shrink-0">
              <SegmentedItem value="chat" className="h-8 px-3">Chat</SegmentedItem>
              <SegmentedItem value="sources" className="h-8 px-3">Sources</SegmentedItem>
            </Segmented>
          </div>
          <SourcesPane example={example} focus={focus} cited={cited} reading={reading} onFocus={showSource} />
        </aside>
      )}
    </div>
  )
}
