"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, Bell, Ellipsis, MessageSquare, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { useDemo } from "@/components/spark/demo-provider"
import { OutOfCredits } from "@/components/spark/example-workspace"
import { AddWidget } from "@/components/spark/project/add-widget"
import { AlertsSection } from "@/components/spark/project/alerts"
import type { ProjectCtx } from "@/components/spark/project/frame"
import { DashboardWidget } from "@/components/spark/project/widgets"
import { Button } from "@/components/ui/button"
import { Composer } from "@/components/ui/composer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getMetric } from "@/lib/metrics"
import { chatsOf, suggestionsFor } from "@/lib/project-chat"
import { getInsight, newChat, projectHref, widgetName, widgetSizes, type Widget, type WidgetSize } from "@/lib/projects"
import { SparkWidgets } from "@/spark-widgets/provider"

const sizeNames: Record<WidgetSize, string> = { s: "Small", m: "Wide", l: "Large" }

/** What to ask about a widget, from its menu. */
function askAbout(wd: Widget): string | undefined {
  if (wd.kind === "insight") return getInsight(wd.insight)?.ask
  if (wd.kind === "balance") return "What's my net calorie intake vs. burn today?"
  const m = wd.metric ? getMetric(wd.metric) : undefined
  return m ? `How is my ${m.name.toLowerCase()} doing?` : undefined
}

/** The corner menu every widget carries: resize, reorder, alert, ask, remove. Shown on hover, focus, and always on touch. */
function WidgetMenu({ ctx, spec, at, count, onAlert, onAsk }: { ctx: ProjectCtx; spec: Widget; at: number; count: number; onAlert: (metric: string) => void; onAsk: (q: string) => void }) {
  const sizes = spec.kind === "kit" ? [] : widgetSizes[spec.kind]
  const m = spec.metric ? getMetric(spec.metric) : undefined
  const ask = askAbout(spec)
  const move = (by: number) =>
    ctx.save((p) => {
      const widgets = [...p.widgets]
      const [it] = widgets.splice(at, 1)
      widgets.splice(at + by, 0, it)
      return { ...p, widgets }
    })
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`${spec.kind === "kit" ? "Widget" : widgetName(spec)} options`}
        className="absolute top-2 right-2 z-10 inline-flex size-7 cursor-pointer items-center justify-center rounded-md border bg-card opacity-0 shadow-control group-focus-within/w:opacity-100 group-hover/w:opacity-100 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=open]:opacity-100 pointer-coarse:opacity-100"
      >
        <Ellipsis className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-48">
        {sizes.length > 1 && (
          <>
            <DropdownMenuLabel className="type-key">Size</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={spec.size} onValueChange={(v) => ctx.save((p) => ({ ...p, widgets: p.widgets.map((x) => (x.id === spec.id ? { ...x, size: v as WidgetSize } : x)) }))}>
              {sizes.map((s) => (
                <DropdownMenuRadioItem key={s} value={s}>
                  {sizeNames[s]}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuItem disabled={at === 0} onSelect={() => move(-1)}>
          <ArrowLeft /> Move earlier
        </DropdownMenuItem>
        <DropdownMenuItem disabled={at === count - 1} onSelect={() => move(1)}>
          <ArrowRight /> Move later
        </DropdownMenuItem>
        {(m || ask) && <DropdownMenuSeparator />}
        {m && (
          <DropdownMenuItem onSelect={() => onAlert(m.id)}>
            <Bell /> Set an alert
          </DropdownMenuItem>
        )}
        {ask && (
          <DropdownMenuItem onSelect={() => onAsk(ask)}>
            <MessageSquare /> Ask about this
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() => {
            ctx.save((p) => ({ ...p, widgets: p.widgets.filter((x) => x.id !== spec.id) }))
            toast("Widget removed", { action: { label: "Undo", onClick: () => ctx.save((p) => ({ ...p, widgets: [...p.widgets.slice(0, at), spec, ...p.widgets.slice(at)] })) } })
          }}
        >
          <Trash2 /> Remove
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * A project's landing page (decided Dec 10, 2026): ask at the top with your recent chats, the
 * dashboard of widgets under it, then alerts. One number and a small trend per widget, stat tiles
 * beside chart cards, as in Apple Fitness, Withings and Bevel. Every widget has the same corner
 * menu, and the last cell of the grid is the way to add another.
 */
export function Dashboard({ ctx }: { ctx: ProjectCtx }) {
  const { project, visitor, member } = ctx
  const router = useRouter()
  const demo = useDemo()
  const [draft, setDraft] = React.useState("")
  const [adding, setAdding] = React.useState(false)
  const [alerting, setAlerting] = React.useState(false)
  const [seed, setSeed] = React.useState<string | undefined>()
  const chats = chatsOf(project, member)
  const ideas = suggestionsFor(project)
  const out = demo.remaining <= 0

  const ask = (q: string) => {
    const text = q.trim()
    if (!text || !demo.ask()) return
    const chat = newChat(text)
    ctx.save((p) => ({ ...p, chats: [...p.chats, chat] }))
    router.push(`${projectHref(project, "chat")}?c=${chat.id}&new=1`)
  }

  return (
    <main className="mx-auto grid w-full max-w-277 flex-1 grid-cols-[minmax(0,1fr)] content-start gap-12 px-5 pt-8 pb-16 sm:px-8">
      <section aria-labelledby="chats-title" className="grid gap-4">
        <Composer
          id="project-ask"
          label={`Ask ${project.name}`}
          value={draft}
          onValueChange={setDraft}
          onSubmit={() => ask(draft)}
          disabled={out}
          placeholder={out ? (visitor ? "Out of free tries" : "Out of credits") : `Ask ${project.name} anything`}
          cost={out ? undefined : visitor ? "1 free try" : "1 credit"}
          className="max-w-chat"
        />
        {out && (
          <div className="max-w-chat">
            <OutOfCredits />
          </div>
        )}
        <div className="flex items-center justify-between gap-3 pt-2">
          <h2 id="chats-title" className="type-heading-md">
            {chats.length > 0 ? "Recent chats" : "Try asking"}
          </h2>
          {chats.length > 0 && (
            <Link href={projectHref(project, "chat")} className="type-body-sm underline hover:decoration-2">
              All chats
            </Link>
          )}
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {chats.length > 0
            ? chats.slice(0, 3).map((c) => (
                <li key={c.id}>
                  <Link href={`${projectHref(project, "chat")}?c=${c.id}`} className="grid h-full content-between gap-3 rounded-lg border bg-card p-4 transition-colors hover:border-edge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    <span className="line-clamp-2 type-body-sm font-medium">{c.asks[0]}</span>
                    <span className="flex items-center gap-1.5 type-label">
                      <MessageSquare aria-hidden className="size-3.5" />
                      {c.when} · {c.asks.length} {c.asks.length === 1 ? "question" : "questions"}
                    </span>
                  </Link>
                </li>
              ))
            : ideas.slice(0, 3).map((q) => (
                <li key={q}>
                  <button
                    type="button"
                    disabled={out}
                    onClick={() => ask(q)}
                    className="grid h-full w-full cursor-pointer content-between gap-3 rounded-lg border bg-card p-4 text-left transition-colors hover:border-edge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-45"
                  >
                    <span className="line-clamp-2 type-body-sm font-medium">{q}</span>
                    <span className="type-label">{visitor ? "1 free try" : "1 credit"}</span>
                  </button>
                </li>
              ))}
        </ul>
      </section>

      <section aria-labelledby="widgets-title" className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="grid gap-0.5">
            <h2 id="widgets-title" className="type-heading-md">
              Dashboard
            </h2>
            {project.prompt && <p className="type-body-sm text-muted-foreground">Built from “{project.prompt}”</p>}
          </div>
          <Button variant="outline" size="sm" onClick={() => setAdding(true)}>
            <Plus /> Add widget
          </Button>
        </div>
        <div className="widget-shelf">
          <SparkWidgets fallback={<div className="h-dvh" />}>
            <div className="widget-grid">
              {project.widgets.map((spec, i) => (
                <DashboardWidget key={spec.id} spec={spec} index={i} shared={ctx.shared} onAsk={ask}>
                  <WidgetMenu
                    ctx={ctx}
                    spec={spec}
                    at={i}
                    count={project.widgets.length}
                    onAsk={ask}
                    onAlert={(metric) => {
                      setSeed(metric)
                      setAlerting(true)
                    }}
                  />
                </DashboardWidget>
              ))}
              <button
                type="button"
                onClick={() => setAdding(true)}
                className="col-span-1 row-span-1 grid cursor-pointer content-center justify-items-center gap-2 rounded-lg border border-dashed text-muted-foreground hover:border-edge hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Plus className="size-5" />
                <span className="type-body-sm font-medium">Add widget</span>
              </button>
            </div>
          </SparkWidgets>
        </div>
      </section>

      <AlertsSection
        ctx={ctx}
        adding={alerting}
        seed={seed}
        onAdding={(open) => {
          setAlerting(open)
          if (!open) setSeed(undefined)
        }}
      />
      <AddWidget ctx={ctx} open={adding} onOpenChange={setAdding} />
    </main>
  )
}
