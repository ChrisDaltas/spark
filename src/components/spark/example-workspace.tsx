"use client"

import * as React from "react"
import { SparkMark } from "@/components/brand/spark-logo"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, AudioLines, ChartLine, Clapperboard, FileText, Images, PanelRightClose, PanelRightOpen, Play, Plus, Table2 } from "lucide-react"
import { cn } from "cn"
import { PANE_MIN, usePaneWidth } from "@/components/spark/shell"
import { ResizeHandle } from "@/components/ui/resize-handle"
import { useDemo } from "@/components/spark/demo-provider"
import { Alert, AlertActions, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Composer } from "@/components/ui/composer"
import { ExampleCard } from "@/components/spark/example-card"
import { FileChip, type FileKind } from "@/components/ui/file-chip"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import { creditAdvice, RESET_LABEL } from "@/lib/demo"
import { getPlan, usd } from "@/lib/plans"
import { examples, type Example, type Make, type MakeKind, type QA, type SourceFile } from "@/lib/spark-examples"

const fmt = (n: number) => n.toLocaleString("en-US")

type Turn = { qa: QA; cost: "saved" | "credit"; pending?: boolean } | { note: string; q: string }
type Focus = { file: string; at: string }
/**
 * Set when the workspace is one of your own connected sources, not a sample: prompts then spend
 * free tries or credits, and the sample-only parts (free saved results, "use your own files") go.
 */
export type Own = { noun: string; detail: string; tryLimit: string; onDisconnect: () => void }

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
                className="mx-0.5 inline-flex size-4.5 -translate-y-px cursor-pointer items-center justify-center rounded-sm border border-edge bg-control align-middle text-[length:var(--text-label)] leading-none transition-colors hover:bg-accent"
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

/**
 * A result shown as the moments themselves: a still per citation, cued to the time it was found
 * at, with what happens there. Clicking one opens it in the sources pane at that moment.
 */
function Moments({ qa, files, onOpen }: { qa: QA; files: SourceFile[]; onOpen: (f: Focus) => void }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3" aria-label="Moments">
      {qa.cites.map((c, n) => {
        const f = files.find((x) => x.id === c.file)
        if (!f) return null
        const clip = f.kind === "video"
        return (
          <li key={n}>
            <button type="button" onClick={() => onOpen(c)} className="group grid w-full cursor-pointer gap-2 text-left">
              <span className="relative block aspect-video overflow-hidden rounded-lg border bg-muted">
                {f.thumb && (
                  <Image src={f.thumb} alt="" fill sizes="(min-width: 640px) 220px, 45vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                )}
                <span className="absolute top-2 left-2 inline-flex size-4.5 items-center justify-center rounded-sm bg-card text-[length:var(--text-label)] leading-none">
                  {n + 1}
                </span>
                {clip && (
                  <>
                    <span aria-hidden className="absolute inset-0 m-auto flex size-9 items-center justify-center rounded-full bg-card shadow-control opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Play className="size-4 translate-x-px fill-foreground" />
                    </span>
                    <span className="absolute bottom-2 left-2 rounded-sm bg-foreground px-1.5 py-0.5 text-[length:var(--text-label)] leading-none text-background tabular-nums">
                      {c.at}
                    </span>
                  </>
                )}
              </span>
              <span className="grid gap-0.5">
                <span className="type-body-sm font-medium group-hover:underline">{c.label ?? f.name}</span>
                <span className="type-label">{f.meta.split(" · ")[0]}</span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

const makeIcons: Record<MakeKind, React.ComponentType<{ className?: string }>> = {
  Video: Clapperboard,
  Album: Images,
  Chart: ChartLine,
  Table: Table2,
  Summary: FileText,
}

/**
 * What a sample opens on, when it has things to make (decided Dec 9, 2026): a card per result,
 * stills for photo and video samples, an icon for the rest, and the prompt Spark will run. Picking
 * one sends that prompt, reads the files and returns the result. Saved results, so free.
 */
function MakeMenu({ note, makes, onPick }: { note: string; makes: Make[]; onPick: (m: Make) => void }) {
  return (
    <section aria-labelledby="make-title" className="grid gap-5">
      <div className="grid gap-1">
        <h2 id="make-title" className="type-heading-sm">What do you want to make?</h2>
        <p className="type-body-sm text-pretty text-muted-foreground">{note}</p>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {makes.map((m) => {
          const Icon = makeIcons[m.kind]
          return (
            <li key={m.title}>
              <button
                type="button"
                onClick={() => onPick(m)}
                className="group grid h-full w-full cursor-pointer content-start gap-3 rounded-lg border bg-card p-2 pb-3 text-left transition-colors hover:border-edge"
              >
                {m.thumbs ? (
                  <span aria-hidden className="grid aspect-video grid-cols-3 gap-px overflow-hidden rounded-md bg-border">
                    {m.thumbs.slice(0, 3).map((t) => (
                      <span key={t} className="relative block bg-muted">
                        <Image src={t} alt="" fill sizes="80px" className="object-cover" />
                      </span>
                    ))}
                  </span>
                ) : (
                  <span aria-hidden className="flex aspect-video items-center justify-center rounded-md bg-muted text-muted-foreground">
                    <Icon className="size-6" />
                  </span>
                )}
                <span className="grid gap-1 px-1">
                  <span className="flex items-center gap-1.5 type-label">
                    <Icon className="size-3.5" />
                    {m.kind}
                  </span>
                  <span className="type-body-sm font-medium group-hover:underline">{m.title}</span>
                  <span className="type-label">“{m.qa.q}”</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** The gate when there is nothing left to spend: sign-up for visitors, top-up or upgrade for members. */
export function OutOfCredits() {
  const { preset, planId, used, total, openCredits } = useDemo()
  if (preset.mode === "anonymous")
    return (
      <Alert variant="brand">
        <AlertTitle>That was your last free try</AlertTitle>
        <AlertDescription>
          <p>Sign up free to keep going: 25 credits a week, all of your data, no card.</p>
        </AlertDescription>
        <AlertActions>
          {/* Ink: the top bar's Sign up free is a visitor's one orange button on every page. */}
          <Button asChild size="sm">
            <Link href="/signup?plan=free">Sign up free</Link>
          </Button>
          <Link href="/pricing" className="text-sm underline">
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
            ? `A ${fmt(advice.pack.credits)}-credit top-up is ${usd(advice.pack.price)} and keeps for 12 months. Or move to ${advice.next.name}: ${fmt(advice.next.credits ?? 0)} credits a week for ${usd(advice.nextMonthly)} a month.`
            : `${advice.next.name} is ${usd(advice.nextMonthly)} a month for ${fmt(advice.next.credits ?? 0)} credits a week, less than topping up at your pace. Or add a one-time pack.`}{" "}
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
  photo: "bg-tone-photo",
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
    <figure className="overflow-hidden rounded-lg border bg-card">
      {file.thumb ? (
        <div className="relative flex aspect-video items-center justify-center bg-muted">
          <Image src={file.thumb} alt="" fill sizes="480px" className="object-cover" />
          {file.kind === "video" && (
            <>
              <span className="relative flex size-12 items-center justify-center rounded-full bg-card shadow-control">
                <Play className="size-5 translate-x-px fill-foreground" />
              </span>
              <span className="absolute bottom-3 left-3 rounded-sm bg-foreground px-2 py-1 text-[length:var(--text-label)] text-background tabular-nums">
                {at}
              </span>
            </>
          )}
        </div>
      ) : file.kind === "video" || file.kind === "audio" || file.kind === "photo" ? (
        <div className={cn("relative flex aspect-video items-center justify-center", tone)}>
          {file.kind !== "audio" ? (
            <Play className="size-10 fill-foreground" strokeWidth={1} />
          ) : (
            <AudioLines className="size-12" strokeWidth={1} />
          )}
          <span className="absolute bottom-3 left-3 rounded-sm bg-foreground px-2 py-1 text-[length:var(--text-label)] text-background tabular-nums">
            {at}
          </span>
        </div>
      ) : file.kind === "data" ? (
        <div className="grid gap-px bg-border p-px text-[length:var(--text-label)]" aria-hidden>
          {Array.from({ length: 6 }, (_, r) => (
            <div key={r} className={cn("grid grid-cols-4 gap-px", r === 3 && "outline-2 outline-foreground")}>
              {Array.from({ length: 4 }, (_, c) => (
                <span key={c} className={cn("h-7 px-2 leading-7", r === 0 ? "bg-muted" : r === 3 ? cn(tone) : "bg-card")}>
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
      <figcaption className="flex items-center justify-between gap-3 border-t px-3 py-2">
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
function SourcesPane({ example, own, focus, cited, reading, onFocus }: {
  example: Example
  own?: Own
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
    <>
      {/* From lg the pane's heading sits in the same 60px band as the page title, on one rule. */}
      <div className="grid px-5 pt-6 sm:px-8 lg:sticky lg:top-0 lg:z-10 lg:min-h-15 lg:content-center lg:border-b lg:bg-card lg:px-6 lg:py-2">
        <h2 className="type-heading-sm">Sources</h2>
        <p className="truncate type-label" aria-live="polite">
          {reading.length > 0
            ? `Reading ${reading.length} of ${fmt(example.fileCount)} files…`
            : cited.size > 0
              ? `${fmt(example.fileCount)} files · the last result cites ${cited.size}`
              : `${fmt(example.fileCount)} files · ${example.size}`}
        </p>
      </div>

    <div className="grid gap-8 px-5 pt-8 pb-16 sm:px-8 lg:px-6 lg:pt-6">

      {focused && focus && reading.length === 0 && <SourcePreview file={focused} at={focus.at} />}

      <ul className="-mx-3 grid gap-0.5">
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
                  "grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 rounded-md px-3 py-2.5 text-left transition-colors",
                  marks.length > 0 && "cursor-pointer hover:bg-accent",
                  active && "bg-accent",
                  isReading && "bg-muted",
                  reading.length > 0 && !isReading && "opacity-45"
                )}
              >
                <span className="truncate type-body-sm font-medium">{f.name}</span>
                <span className="flex gap-1">
                  {isReading ? (
                    <span className="type-label animate-pulse">reading</span>
                  ) : (
                    marks.map((m) => (
                      <span key={m.n} className="inline-flex size-4.5 items-center justify-center rounded-sm border border-edge bg-control text-[length:var(--text-label)] leading-none">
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
      {own ? (
        <div className="-mt-5 grid gap-4">
          {example.fileCount > example.files.length && <p className="type-label">and {fmt(example.fileCount - example.files.length)} more in your {own.noun}</p>}
          {!member && (
            <div className="grid gap-2 rounded-lg border p-4">
              <p className="type-body-sm font-medium">This is a free try</p>
              <p className="type-label">{own.tryLimit}. A free account connects all of it and keeps it up to date.</p>
              <Button asChild variant="outline" size="sm" className="mt-1 w-full">
                <Link href="/signup?plan=free">Create a free account</Link>
              </Button>
            </div>
          )}
        </div>
      ) : (
        <>
      <div className="-mt-5 grid gap-4">
        <p className="type-label">and {fmt(example.fileCount - example.files.length)} more in this dataset</p>
        <div className="grid gap-2">
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href="/spark">
              <Plus /> Connect your own data
            </Link>
          </Button>
          <p className="type-label">
            {member
              ? `Try the same with your own · ${plan.storage} on ${plan.name}`
              : "Free to try with your own photos or health data. No account needed."}
          </p>
        </div>
      </div>

      <section aria-labelledby="related-title" className="grid gap-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="related-title" className="type-heading-sm">More sample data to try</h2>
          <Link href="/spark" className="type-label underline hover:text-foreground">
            See all
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {related.map((e) => (
            <ExampleCard key={e.slug} example={e} compact />
          ))}
        </div>
      </section>
        </>
      )}
    </div>
    </>
  )
}

const THINK_MS = 1400

/** One example, open: the conversation in the middle, its sources in the right pane. */
export function ExampleWorkspace({ example, make, own }: { example: Example; make?: number; own?: Own }) {
  const demo = useDemo()
  const makes = example.makes
  // A sample with things to make opens on the menu, unless a link named one (?make=n).
  const opened = makes ? (make !== undefined ? makes[make] : undefined) : undefined
  const first = makes ? opened?.qa : example.primary
  const [made, setMade] = React.useState<Make | undefined>(opened)
  // A make opened by link runs like a picked one: its prompt, the files being read, then the result.
  const [turns, setTurns] = React.useState<Turn[]>(first ? [{ qa: first, cost: "saved", pending: !!opened }] : [])
  const [focus, setFocus] = React.useState<Focus | null>(opened ? null : (first?.cites[0] ?? null))
  const [reading, setReading] = React.useState<string[]>(opened ? [...new Set(opened.qa.cites.map((c) => c.file))] : [])
  React.useEffect(() => {
    if (!opened) return
    const id = window.setTimeout(() => {
      setTurns((t) => t.map((x) => ("qa" in x && x.qa === opened.qa ? { ...x, pending: false } : x)))
      setReading([])
      setFocus(opened.qa.cites[0] ?? null)
    }, THINK_MS)
    return () => window.clearTimeout(id)
  }, [opened])
  const [paneOpen, setPaneOpen] = React.useState(true)
  const { width: paneWidth, resize: resizePane, reset: resetPane, rowRef: paneRowRef, max: paneMax } = usePaneWidth("spark.pane.sources", 480)
  const [view, setView] = React.useState<"chat" | "sources">("chat")
  const [draft, setDraft] = React.useState("")
  const endRef = React.useRef<HTMLDivElement>(null)

  const asked = new Set(turns.flatMap((t) => ("qa" in t ? [t.qa.q] : [])))
  const suggestions = (makes ? (made?.next ?? []) : example.followUps).filter((f) => !asked.has(f.q))
  // The other things to make, once one is open: saved results, so free.
  const otherMakes = makes && made ? makes.filter((m) => !asked.has(m.qa.q)) : []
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

  // Send a prepared prompt: show it, read its files in the pane, then land the result.
  const run = (qa: QA, cost: "saved" | "credit") => {
    setTurns((t) => [...t, { qa, cost, pending: true }])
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

  const askSuggested = (qa: QA) => {
    if (busy || !demo.ask()) return
    run(qa, "credit")
  }

  // A sample's thing to make is a saved result: it runs the same way, and costs nothing.
  // From your own data nothing is saved, so it spends a free try or a credit like any prompt.
  const pick = (m: Make) => {
    if (busy || (own && !demo.ask())) return
    setMade(m)
    run(m.qa, own ? "credit" : "saved")
  }

  const askFreeText = () => {
    const q = draft.trim()
    if (!q) return
    setTurns((t) => [
      ...t,
      { q, note: `In the concept, ${own ? "a connection" : "this example"} only runs its prepared prompts. Pick one below; it won't cost you for this.` },
    ])
    setDraft("")
    scrollDown()
  }

  return (
    <div ref={paneRowRef} className="flex flex-1 flex-col lg:min-h-0 lg:flex-row">
      <div className={cn("flex min-w-0 flex-1 flex-col lg:overflow-y-auto", view === "sources" && "hidden lg:flex")}>
        <div className="sticky top-15 z-20 flex min-h-15 items-center gap-3 border-b bg-card px-5 py-2 sm:px-6 lg:top-0">
          <Link href="/spark" aria-label="All examples" className="inline-flex size-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
            <ArrowLeft className="size-4" />
          </Link>
          <div className="grid min-w-0 flex-1">
            <h1 className="truncate type-heading-md">{example.title}</h1>
            <p className="truncate type-label">
              {own ? `${own.detail}${visitor ? " · free try" : ""}` : `${example.category} · sample data, free to try`}
            </p>
          </div>
          <span className="hidden shrink-0 items-center gap-1.5 2xl:flex">
            {(Object.keys(example.mix) as FileKind[]).map((k) => (
              <FileChip key={k} kind={k}>
                {example.mix[k]} {k}
              </FileChip>
            ))}
          </span>
          {own && (
            <Button variant="outline" size="xs" className="hidden shrink-0 sm:inline-flex" onClick={own.onDisconnect}>
              Disconnect
            </Button>
          )}
          <Segmented value={view} onValueChange={(v) => setView(v as "chat" | "sources")} aria-label="Show" className="shrink-0 lg:hidden">
            <SegmentedItem value="chat" className="px-3">Chat</SegmentedItem>
            <SegmentedItem value="sources" className="px-3">Sources</SegmentedItem>
          </Segmented>
          <button
            type="button"
            onClick={() => setPaneOpen((o) => !o)}
            aria-label={paneOpen ? "Hide sources" : "Show sources"}
            aria-pressed={paneOpen}
            className="hidden size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-edge bg-control text-muted-foreground shadow-control transition-colors hover:bg-accent hover:text-foreground lg:inline-flex"
          >
            {paneOpen ? <PanelRightClose className="size-4" /> : <PanelRightOpen className="size-4" />}
          </button>
        </div>

        <div className="mx-auto w-full max-w-chat flex-1 px-5 pt-8 pb-6 sm:px-8">
          {makes && turns.length === 0 && (
            <MakeMenu
              note={
                own
                  ? `Pick one and Spark runs the prompt on your ${own.noun}. ${visitor ? `${demo.remaining} free ${demo.remaining === 1 ? "try" : "tries"} left, no account needed.` : "1 credit each."}`
                  : `Pick one and Spark runs the prompt on the ${fmt(example.fileCount)} files in ${example.title}. Free to try.`
              }
              makes={makes}
              onPick={pick}
            />
          )}
          <ol className="grid gap-10">
            {turns.map((t, i) => (
              <li key={i} className="grid gap-4">
                <p className="type-heading-md">{"qa" in t ? t.qa.q : t.q}</p>
                {"qa" in t && t.pending ? (
                  <div className="grid gap-2 border-l-2 border-border pl-5" aria-live="polite">
                    <p className="flex items-center gap-2 type-body-sm">
                      <SparkMark thinking className="size-4 text-brand" />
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
                  <div className={cn("grid gap-4", !t.qa.moments && "border-l-2 border-edge pl-5")}>
                    <AnswerText qa={t.qa} onCite={showSource} />
                    {t.qa.moments ? (
                      <Moments qa={t.qa} files={example.files} onOpen={showSource} />
                    ) : (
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
                    )}
                    <p className="flex flex-wrap items-center gap-x-2 type-label">
                      {/* As in Claude: the mark rests under the latest answer. */}
                      {t === latest && <SparkMark className="size-4 text-brand" />}
                      <span>
                      {t.cost === "saved"
                        ? "Saved result · free"
                        : visitor
                          ? "1 free try"
                          : "1 credit"}{" "}
                      ·{" "}
                      {t.qa.moments
                        ? `${t.qa.cites.length} moments in ${new Set(t.qa.cites.map((c) => c.file)).size} of ${fmt(example.fileCount)} files`
                        : `${t.qa.cites.length} sources across ${[...new Set(t.qa.cites.map((c) => fileById(c.file)?.kind).filter(Boolean))].join(", ")}`}
                      </span>
                    </p>
                  </div>
                ) : (
                  <p className="border-l-2 border-border pl-5 type-body-sm text-muted-foreground">{t.note}</p>
                )}
              </li>
            ))}
          </ol>

          <div className={cn("mt-10 grid gap-6", turns.length === 0 && !(own && out) && "hidden")}>
            {out ? (
              <OutOfCredits />
            ) : suggestions.length > 0 || otherMakes.length > 0 ? (
              <>
              {suggestions.length > 0 && (
              <div className="grid gap-3">
                <p className="type-key">Keep going</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((s) => (
                    <Button key={s.q} variant="outline" size="sm" disabled={busy} className="h-auto min-h-8 py-1 text-left leading-5 whitespace-normal" onClick={() => askSuggested(s)}>
                      {s.q}
                    </Button>
                  ))}
                </div>
              </div>
              )}
              {otherMakes.length > 0 && (
                <div className="grid gap-3">
                  <p className="type-key">{own ? "Make something else" : "Make something else · free"}</p>
                  <div className="flex flex-wrap gap-2">
                    {otherMakes.map((m) => {
                      const Icon = makeIcons[m.kind]
                      return (
                        <Button key={m.title} variant="outline" size="sm" disabled={busy} className="h-auto min-h-8 py-1 text-left leading-5 whitespace-normal" onClick={() => pick(m)}>
                          <Icon />
                          {m.title}
                        </Button>
                      )
                    })}
                  </div>
                </div>
              )}
              </>
            ) : (
              <p className="type-label">
                That&apos;s every prepared prompt for this example.{" "}
                <Link href="/spark" className="underline hover:text-foreground">
                  Try another
                </Link>
              </p>
            )}
          </div>
          <div ref={endRef} />
        </div>

        <div className="sticky bottom-0 z-10 bg-card">
          <Composer
            id="followup"
            label={own ? `Ask your ${own.noun}` : `Keep working with ${example.title}`}
            value={draft}
            onValueChange={setDraft}
            onSubmit={askFreeText}
            disabled={out}
            placeholder={out ? (demo.preset.mode === "anonymous" ? "Out of free tries" : "Out of credits") : (own ? `Ask your ${own.noun}` : `Keep working with ${example.title}`)}
            cost={out ? undefined : own && visitor ? "1 free try" : "1 credit"}
            className="mx-auto w-full max-w-chat px-5 py-3 sm:px-8"
          />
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
          <div className="sticky top-15 z-20 flex min-h-15 items-center gap-3 border-b bg-card px-5 py-2 sm:px-8 lg:hidden">
            <Link href="/spark" aria-label="All examples" className="inline-flex size-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
              <ArrowLeft className="size-4" />
            </Link>
            <div className="grid min-w-0 flex-1">
              <p className="truncate type-heading-md">{example.title}</p>
              <p className="truncate type-label">
                {own ? `${own.detail}${visitor ? " · free try" : ""}` : `${example.category} · sample data, free to try`}
              </p>
            </div>
            <Segmented value={view} onValueChange={(v) => setView(v as "chat" | "sources")} aria-label="Show" className="shrink-0">
              <SegmentedItem value="chat" className="px-3">Chat</SegmentedItem>
              <SegmentedItem value="sources" className="px-3">Sources</SegmentedItem>
            </Segmented>
          </div>
          <SourcesPane example={example} own={own} focus={focus} cited={cited} reading={reading} onFocus={showSource} />
        </aside>
      )}
    </div>
  )
}
