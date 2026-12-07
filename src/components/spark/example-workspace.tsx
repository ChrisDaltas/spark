"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, ArrowUp, Plus } from "lucide-react"
import { cn } from "cn"
import { useDemo } from "@/components/spark/demo-provider"
import { Alert, AlertActions, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { FileChip } from "@/components/ui/file-chip"
import { creditAdvice, RESET_LABEL } from "@/lib/demo"
import { usd } from "@/lib/plans"
import type { Example, QA } from "@/lib/spark-examples"

const fmt = (n: number) => n.toLocaleString("en-US")

type Turn = { qa: QA; cost: "saved" | "credit" } | { note: string; q: string }

/** Answer text with its [n] markers turned into small numbered squares. */
function AnswerText({ qa, onCite }: { qa: QA; onCite: (file: string) => void }) {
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
                onClick={() => cite && onCite(cite.file)}
                aria-label={`Source ${m[1]}`}
                className="mx-0.5 inline-flex size-[18px] -translate-y-px cursor-pointer items-center justify-center border border-input align-middle font-mono text-[length:var(--text-label)] leading-none hover:border-foreground hover:bg-accent"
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
      <AlertTitle>Add credits to keep asking</AlertTitle>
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

/** One example, open: its sources on the left, a cited conversation in the middle. */
export function ExampleWorkspace({ example }: { example: Example }) {
  const demo = useDemo()
  const [turns, setTurns] = React.useState<Turn[]>([{ qa: example.primary, cost: "saved" }])
  const [activeFile, setActiveFile] = React.useState<string | null>(null)
  const [draft, setDraft] = React.useState("")
  const endRef = React.useRef<HTMLDivElement>(null)

  const asked = new Set(turns.flatMap((t) => ("qa" in t ? [t.qa.q] : [])))
  const suggestions = example.followUps.filter((f) => !asked.has(f.q))
  const out = demo.remaining <= 0
  const visitor = demo.preset.mode === "anonymous"
  const fileById = (id: string) => example.files.find((f) => f.id === id)

  const scrollDown = () => requestAnimationFrame(() => endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }))

  const askSuggested = (qa: QA) => {
    if (!demo.ask()) return
    setTurns((t) => [...t, { qa, cost: "credit" }])
    scrollDown()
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
    <div className="grid flex-1 lg:grid-cols-[320px_minmax(0,1fr)]">
      <aside aria-label="Sources" className="border-b border-foreground lg:border-r lg:border-b-0">
        <div className="lg:sticky lg:top-14 lg:max-h-[calc(100vh-3.5rem)] lg:overflow-y-auto">
          <div className="px-5 pt-4 pb-5 lg:border-b">
            <Link href="/spark" className="flex w-fit items-center gap-1.5 label-mono hover:text-foreground">
              <ArrowLeft className="size-3" strokeWidth={1.5} /> All examples
            </Link>
            <h1 className="mt-3 type-heading-lg">{example.title}</h1>
            <p className="mt-1 label-mono">
              {example.category} · shared by {example.by}
            </p>
            <p className="mt-0.5 label-mono">
              {example.fileCount} files · {example.size}
            </p>
          </div>
          <div className="hidden px-5 pt-4 pb-5 lg:block">
            <h2 className="key-mono">Sources</h2>
            <ul className="mt-2">
              {example.files.map((f) => (
                <li
                  key={f.id}
                  data-active={activeFile === f.id}
                  className="-mx-2 grid gap-1 border-b px-2 py-2.5 data-[active=true]:bg-accent"
                >
                  <span className="type-body-sm font-medium">{f.name}</span>
                  <span className="flex items-center gap-2">
                    <FileChip kind={f.kind}>{f.kind}</FileChip>
                    <span className="label-mono">{f.meta}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 label-mono">and {example.fileCount - example.files.length} more</p>
            <Button asChild variant="outline" size="sm" className="mt-5 w-full">
              <Link href="/signup?plan=free">
                <Plus strokeWidth={1.5} /> Use your own files
              </Link>
            </Button>
            <p className="mt-2 label-mono">Needs a free account, so your files are saved.</p>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <div className="mx-auto w-full max-w-[760px] flex-1 px-5 pt-8 pb-6 sm:px-8">
          <ol className="grid gap-10">
            {turns.map((t, i) => (
              <li key={i} className="grid gap-4">
                <div>
                  <p className="key-mono">You asked</p>
                  <p className="mt-1.5 type-heading-md">{"qa" in t ? t.qa.q : t.q}</p>
                </div>
                {"qa" in t ? (
                  <div className="grid gap-4 border-l-2 border-foreground pl-5">
                    <AnswerText qa={t.qa} onCite={setActiveFile} />
                    <ul className="flex flex-wrap gap-1.5" aria-label="Sources for this answer">
                      {t.qa.cites.map((c, n) => {
                        const f = fileById(c.file)
                        if (!f) return null
                        return (
                          <li key={n}>
                            <button
                              type="button"
                              onClick={() => setActiveFile(f.id)}
                              className="flex cursor-pointer hover:[&>span]:border-foreground"
                            >
                              <FileChip kind={f.kind}>
                                {n + 1} · {f.name.replace(/\.[a-z0-9]+$/i, "")} · {c.at}
                              </FileChip>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                    <p className="label-mono">
                      {t.cost === "saved"
                        ? "Saved answer · free"
                        : visitor
                          ? "1 free question"
                          : "1 credit"}{" "}
                      · {t.qa.cites.length} sources across{" "}
                      {[...new Set(t.qa.cites.map((c) => fileById(c.file)?.kind).filter(Boolean))].join(", ")}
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
                <p className="key-mono">Ask next</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((s) => (
                    <Button key={s.q} variant="outline" size="sm" className="h-auto py-2 text-left whitespace-normal" onClick={() => askSuggested(s)}>
                      {s.q}
                    </Button>
                  ))}
                </div>
              </>
            ) : (
              <p className="label-mono">
                That&apos;s every prepared question for this example.{" "}
                <Link href="/spark" className="underline underline-offset-[3px] hover:text-foreground">
                  Open another
                </Link>
              </p>
            )}
          </div>
          <div ref={endRef} />
        </div>

        <div className="sticky bottom-0 border-t bg-background">
          <form onSubmit={askFreeText} className="mx-auto flex w-full max-w-[760px] items-center gap-2 px-5 py-3 sm:px-8">
            <label htmlFor="ask" className="sr-only">
              Ask about {example.title}
            </label>
            <input
              id="ask"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              disabled={out}
              placeholder={out ? demo.preset.mode === "anonymous" ? "Out of free questions" : "Out of credits" : `Ask about ${example.title}`}
              className={cn(
                "h-10 min-w-0 flex-1 border border-input bg-background px-3 text-[15px] outline-none placeholder:text-subtle-foreground focus:border-foreground disabled:opacity-45"
              )}
            />
            <Button type="submit" size="icon" disabled={out} aria-label="Ask">
              <ArrowUp strokeWidth={1.5} />
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
