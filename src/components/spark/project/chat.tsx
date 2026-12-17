"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowLeft, Check, MessageSquare, Plus } from "lucide-react"
import { toast } from "sonner"
import { SparkMark } from "@/components/brand/spark-logo"
import { useDemo } from "@/components/spark/demo-provider"
import { OutOfCredits } from "@/components/spark/example-workspace"
import type { ProjectCtx } from "@/components/spark/project/frame"
import { DashboardWidget } from "@/components/spark/project/widgets"
import { Button } from "@/components/ui/button"
import { Composer } from "@/components/ui/composer"
import { Empty } from "@/components/ui/empty"
import { answerFor, cantAnswer, chatsOf, suggestionsFor, type Answer } from "@/lib/project-chat"
import { newChat, newWidget, projectHref, type Project, type ProjectChat, type Widget } from "@/lib/projects"
import { SparkWidgets } from "@/spark-widgets/provider"

const THINK_MS = 1300

const sameWidget = (a: Widget, b: Widget) => a.kind === b.kind && a.metric === b.metric && a.insight === b.insight && a.kit === b.kit

/** Answer text with its [n] markers as small numbered squares that open the data behind them. */
function AnswerText({ answer, project }: { answer: Answer; project: Project }) {
  return (
    <div className="grid gap-3 type-body">
      {answer.a.map((para, i) => (
        <p key={i}>
          {para.split(/(\[\d+\])/g).map((part, j) => {
            const m = part.match(/^\[(\d+)\]$/)
            if (!m) return <React.Fragment key={j}>{part}</React.Fragment>
            const cite = answer.cites[Number(m[1]) - 1]
            return (
              <Link
                key={j}
                href={`${projectHref(project, "data")}${cite?.metric ? `?col=${cite.metric}` : ""}`}
                aria-label={`Source ${m[1]}: ${cite?.label ?? ""}`}
                className="mx-0.5 inline-flex size-4.5 -translate-y-px items-center justify-center rounded-sm border border-edge bg-control align-middle text-[length:var(--text-label)] leading-none transition-colors hover:bg-accent"
              >
                {m[1]}
              </Link>
            )
          })}
        </p>
      ))}
    </div>
  )
}

function Turn({ ctx, q, pending, latest }: { ctx: ProjectCtx; q: string; pending: boolean; latest: boolean }) {
  const { project } = ctx
  const answer = React.useMemo(() => answerFor(q, project), [q, project])
  const on = answer?.widget ? project.widgets.some((w) => sameWidget(w, answer.widget!)) : false
  return (
    <li className="grid gap-4">
      <p className="type-heading-md">{q}</p>
      {pending ? (
        <p className="flex items-center gap-2 border-l-2 border-border pl-5 type-body-sm" aria-live="polite">
          <SparkMark thinking className="size-4 text-brand" />
          Reading {project.name}…
        </p>
      ) : !answer ? (
        <p className="border-l-2 border-border pl-5 type-body-sm text-muted-foreground">{cantAnswer(project)}</p>
      ) : (
        <div className="grid gap-4 border-l-2 border-edge pl-5">
          <AnswerText answer={answer} project={project} />
          {answer.widget && (
            <div className="grid gap-3">
              <div className="widget-shelf">
                <SparkWidgets fallback={<div className="h-48" />}>
                  <div className="widget-grid">
                    <DashboardWidget spec={answer.widget} index={0} shared={ctx.shared} />
                  </div>
                </SparkWidgets>
              </div>
              {on ? (
                <p className="flex items-center gap-1.5 type-label">
                  <Check aria-hidden className="size-3.5" /> On your dashboard
                </p>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-fit"
                  onClick={() => {
                    ctx.save((p) => ({ ...p, widgets: [...p.widgets, newWidget(answer.widget!)] }))
                    toast.success("Added to your dashboard")
                  }}
                >
                  <Plus /> Add to dashboard
                </Button>
              )}
            </div>
          )}
          <ul className="flex flex-wrap gap-1.5" aria-label="Data behind this answer">
            {answer.cites.map((c, n) => (
              <li key={n}>
                <Link
                  href={`${projectHref(project, "data")}${c.metric ? `?col=${c.metric}` : ""}`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-edge bg-control px-2 py-1 text-[length:var(--text-label)] leading-none shadow-control transition-colors hover:bg-accent"
                >
                  <span className="tabular-nums">{n + 1}</span>
                  <span className="font-medium">{c.label}</span>
                  <span className="text-muted-foreground">{c.detail}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2 type-label">
            {latest && <SparkMark className="size-4 text-brand" />}
            {ctx.visitor ? "1 free try" : "1 credit"} · worked out from {answer.cites.length} {answer.cites.length === 1 ? "kind" : "kinds"} of data
          </p>
        </div>
      )}
    </li>
  )
}

/**
 * The Chat tab (decided Dec 10, 2026): ask a project anything about its data. An answer names the
 * data it read (each marker opens the Data tab on that column) and comes with the chart that goes
 * with it, which one click pins to the dashboard. That is the loop: ask, see, keep. With no chat
 * open it lists the project's chats; `?c=` opens one.
 */
export function ChatPage({ ctx }: { ctx: ProjectCtx }) {
  const { project, visitor, member } = ctx
  const router = useRouter()
  const params = useSearchParams()
  const demo = useDemo()
  const chats = chatsOf(project, member)
  const open = chats.find((c) => c.id === params.get("c"))
  const [draft, setDraft] = React.useState("")
  // The ask Spark is still reading for: "chat id:index". A chat opened from the dashboard's box starts on its first.
  const [pending, setPending] = React.useState<string | null>(params.get("new") && open ? `${open.id}:0` : null)
  const endRef = React.useRef<HTMLDivElement>(null)
  const out = demo.remaining <= 0
  const base = projectHref(project, "chat")

  React.useEffect(() => {
    if (!pending) return
    const id = window.setTimeout(() => {
      setPending(null)
      requestAnimationFrame(() => endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }))
    }, THINK_MS)
    return () => window.clearTimeout(id)
  }, [pending])

  const ask = (q: string) => {
    const text = q.trim()
    if (!text || pending || !demo.ask()) return
    setDraft("")
    if (!open) {
      const chat = newChat(text)
      ctx.save((p) => ({ ...p, chats: [...p.chats, chat] }))
      setPending(`${chat.id}:0`)
      router.push(`${base}?c=${chat.id}`)
      return
    }
    const next: ProjectChat = { ...open, asks: [...open.asks, text], when: "Just now" }
    // A seeded chat is stored the first time it is continued.
    ctx.save((p) => ({ ...p, chats: [...p.chats.filter((c) => c.id !== open.id), next] }))
    setPending(`${open.id}:${open.asks.length}`)
    requestAnimationFrame(() => endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }))
  }

  const asked = new Set(open?.asks ?? [])
  const ideas = suggestionsFor(project).filter((q) => !asked.has(q))

  return (
    <div className="flex flex-1 flex-col">
      <main className="mx-auto w-full max-w-chat flex-1 px-5 pt-8 pb-6 sm:px-8">
        {open ? (
          <>
            <Link href={base} className="mb-8 inline-flex items-center gap-1.5 type-body-sm underline hover:decoration-2">
              <ArrowLeft aria-hidden className="size-3.5" /> All chats
            </Link>
            <ol className="grid gap-10">
              {open.asks.map((q, i) => (
                <Turn key={i} ctx={ctx} q={q} pending={pending === `${open.id}:${i}`} latest={i === open.asks.length - 1} />
              ))}
            </ol>
            <div className="mt-10 grid gap-3">
              {out ? (
                <OutOfCredits />
              ) : (
                ideas.length > 0 && (
                  <>
                    <p className="type-key">Keep going</p>
                    <div className="flex flex-wrap gap-2">
                      {ideas.slice(0, 3).map((q) => (
                        <Button key={q} variant="outline" size="sm" disabled={!!pending} className="h-auto min-h-8 py-1 text-left leading-5 whitespace-normal" onClick={() => ask(q)}>
                          {q}
                        </Button>
                      ))}
                    </div>
                  </>
                )
              )}
            </div>
          </>
        ) : (
          <div className="grid gap-10">
            <section aria-labelledby="ask-title" className="grid gap-3">
              <h2 id="ask-title" className="type-heading-md">
                Ask {project.name}
              </h2>
              {out ? (
                <OutOfCredits />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {ideas.slice(0, 5).map((q) => (
                    <Button key={q} variant="outline" size="sm" className="h-auto min-h-8 py-1 text-left leading-5 whitespace-normal" onClick={() => ask(q)}>
                      {q}
                    </Button>
                  ))}
                </div>
              )}
              <p className="type-label">{visitor ? `${demo.remaining} free ${demo.remaining === 1 ? "try" : "tries"} left, no account needed.` : "Each question is 1 credit."}</p>
            </section>
            <section aria-labelledby="chats-title" className="grid gap-3">
              <h2 id="chats-title" className="type-heading-md">
                Chats
              </h2>
              {chats.length === 0 ? (
                <div className="rounded-lg border border-dashed">
                  <Empty size="sm" icon={<MessageSquare />} title="No chats yet" description="Ask something above or in the box below. Your chats with this project are kept here." />
                </div>
              ) : (
                <ul className="grid rounded-lg border bg-card p-1">
                  {chats.map((c) => (
                    <li key={c.id}>
                      <Link href={`${base}?c=${c.id}`} className="flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-accent">
                        <MessageSquare aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                        <span className="min-w-0 flex-1 truncate type-body-sm font-medium">{c.asks[0]}</span>
                        <span className="shrink-0 type-label">
                          {c.when} · {c.asks.length} {c.asks.length === 1 ? "question" : "questions"}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}
        <div ref={endRef} />
      </main>
      <div className="sticky bottom-0 z-10 bg-card">
        <Composer
          id="project-chat"
          label={`Ask ${project.name}`}
          value={draft}
          onValueChange={setDraft}
          onSubmit={() => ask(draft)}
          disabled={out}
          placeholder={out ? (visitor ? "Out of free tries" : "Out of credits") : open ? "Ask a follow-up" : `Ask ${project.name} anything`}
          cost={out ? undefined : visitor ? "1 free try" : "1 credit"}
          className="mx-auto w-full max-w-chat px-5 py-3 sm:px-8"
        />
      </div>
    </div>
  )
}
