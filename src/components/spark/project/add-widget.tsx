"use client"

import * as React from "react"
import Link from "next/link"
import { Check, Search, Sparkles } from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"
import { useDemo } from "@/components/spark/demo-provider"
import type { ProjectCtx } from "@/components/spark/project/frame"
import { DashboardWidget, MetricGlyph } from "@/components/spark/project/widgets"
import { Button } from "@/components/ui/button"
import { Chip, ChipGroup } from "@/components/ui/chip"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { IconTile } from "@/components/ui/icon-tile"
import { Input } from "@/components/ui/input"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import { Spinner } from "@/components/ui/spinner"
import { getMetric, metricsFor } from "@/lib/metrics"
import { kitShelves, kitWidget, newWidget, widgetFromPrompt, widgetIdeas, widgetName, widgetSizes, type Widget, type WidgetSize } from "@/lib/projects"
import { allWidgets } from "@/spark-widgets/catalog"
import { SparkWidgets } from "@/spark-widgets/provider"
import { totalWidgets } from "@/spark-widgets/library"

const BUILD_MS = 1100
const sizeNames: Record<WidgetSize, string> = { s: "Small", m: "Wide", l: "Large" }

/** The kit names things in Title Case; Spark writes sentence case. */
const sentence = (t: string) => t.charAt(0) + t.slice(1).replace(/\b([A-Z])([a-z]+)/g, (_, a: string, b: string) => a.toLowerCase() + b)

type Row = { key: string; name: string; note: string; widget: Widget }

function Body({ ctx, onClose }: { ctx: ProjectCtx; onClose: () => void }) {
  const { project } = ctx
  const demo = useDemo()
  const [prompt, setPrompt] = React.useState("")
  const [building, setBuilding] = React.useState(false)
  const [missed, setMissed] = React.useState(false)
  const [filter, setFilter] = React.useState("ready")
  const [query, setQuery] = React.useState("")
  const [picked, setPicked] = React.useState<Widget | null>(null)
  const [fromPrompt, setFromPrompt] = React.useState(false)
  const out = demo.remaining <= 0

  const ready: Row[] = React.useMemo(
    () =>
      widgetIdeas(project).map((wd) => {
        const m = wd.metric ? getMetric(wd.metric) : undefined
        return { key: wd.id, name: widgetName(wd), note: wd.kind === "insight" ? "Found across your data" : (m?.device ?? "Your data"), widget: wd }
      }),
    [project]
  )
  const shelves = React.useMemo(() => kitShelves(project), [project])
  const library: Row[] = React.useMemo(
    () =>
      allWidgets
        .filter((w) => shelves.includes(w.category.slug) && !project.widgets.some((x) => x.kit === w.key))
        .map((w) => ({ key: w.key, name: sentence(w.entry.title), note: w.entry.description, widget: kitWidget(w.key, w.entry.size) })),
    [project.widgets, shelves]
  )
  const q = query.trim().toLowerCase()
  const rows = (filter === "ready" ? ready : library).filter((r) => !q || `${r.name} ${r.note}`.toLowerCase().includes(q))

  const build = () => {
    const text = prompt.trim()
    if (!text || building) return
    if (!demo.ask()) return
    setBuilding(true)
    setMissed(false)
    window.setTimeout(() => {
      const wd = widgetFromPrompt(text, project)
      setBuilding(false)
      setPicked(wd ?? null)
      setFromPrompt(!!wd)
      setMissed(!wd)
    }, BUILD_MS)
  }

  const add = () => {
    if (!picked) return
    ctx.save((p) => ({ ...p, widgets: [...p.widgets, newWidget(picked)] }))
    toast.success("Added to your dashboard", { description: picked.kind === "kit" ? "It's at the end. Move it from its menu." : `${widgetName(picked)} is at the end. Move it from its menu.` })
    onClose()
  }

  const sizes = picked && picked.kind !== "kit" ? widgetSizes[picked.kind] : []
  const names = [...new Set(metricsFor(project.sources).map((m) => m.name.toLowerCase()))]

  return (
    <DialogContent className="max-h-[calc(100dvh-2rem)] grid-rows-[auto_auto_minmax(0,1fr)] overflow-hidden sm:max-w-230">
      <DialogHeader>
        <DialogTitle>Add a widget</DialogTitle>
        <DialogDescription>Describe what you want to see, or pick one that&apos;s ready.</DialogDescription>
      </DialogHeader>

      <form
        className="grid gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          build()
        }}
      >
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Sparkles aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="My weight over the last month" aria-label="Describe a widget" className="pl-9" disabled={out} autoComplete="off" />
          </div>
          <Button type="submit" disabled={!prompt.trim() || building || out}>
            {building && <Spinner />}
            {building ? "Building…" : "Build"}
          </Button>
        </div>
        <p className="type-label" aria-live="polite">
          {out
            ? ctx.visitor
              ? "You're out of free tries. The ready-made widgets below are still free to add."
              : "You're out of credits. The ready-made widgets below are still free to add."
            : missed
              ? `Spark couldn't match that to ${project.name}. It can chart: ${names.join(", ")}. That one didn't cost you.`
              : `Building one from a description is ${ctx.visitor ? "1 free try" : "1 credit"}. Ready-made ones are free.`}
        </p>
      </form>

      <div className="grid min-h-0 gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]">
        <div className="flex min-h-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <ChipGroup value={filter} onValueChange={setFilter} aria-label="Show" className="flex-1">
              <Chip value="ready" count={ready.length}>
                From your data
              </Chip>
              {shelves.length > 0 && (
                <Chip value="library" count={library.length}>
                  From the library
                </Chip>
              )}
            </ChipGroup>
          </div>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search widgets" className="h-9 pl-9" />
          </div>
          <ul className="min-h-40 flex-1 overflow-y-auto rounded-md border md:min-h-0">
            {rows.length === 0 && <li className="px-3 py-6 text-center type-body-sm text-muted-foreground">{q ? `Nothing matches “${query}”.` : "Every ready-made widget is already on your dashboard."}</li>}
            {rows.map((r) => {
              const m = r.widget.metric ? getMetric(r.widget.metric) : undefined
              const on = picked?.id === r.widget.id && !fromPrompt
              return (
                <li key={r.key} className="border-b last:border-b-0">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setPicked(r.widget)
                      setFromPrompt(false)
                      setMissed(false)
                    }}
                    className="flex w-full cursor-pointer items-center gap-3 px-3 py-2 text-left hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground aria-pressed:bg-accent"
                  >
                    {m ? (
                      <IconTile hue={m.hue} size="sm">
                        <MetricGlyph metric={m} />
                      </IconTile>
                    ) : (
                      <IconTile hue="cyan" size="sm">
                        <Sparkles />
                      </IconTile>
                    )}
                    <span className="grid min-w-0 flex-1">
                      <span className="truncate type-body-sm font-medium">{r.name}</span>
                      <span className="truncate type-label">{r.note}</span>
                    </span>
                    {on && <Check className="size-4 shrink-0" />}
                  </button>
                </li>
              )
            })}
          </ul>
          {filter === "library" && (
            <p className="type-label">
              Library widgets show sample numbers until they&apos;re wired to your data.{" "}
              <Link href="/spark/widgets" className="underline hover:text-foreground">
                Browse all {totalWidgets}
              </Link>
            </p>
          )}
        </div>

        <div className="flex min-h-0 flex-col gap-3 rounded-md border bg-muted p-4">
          <div className="flex min-h-8 items-center justify-between gap-3">
            <p className="type-key">{picked ? (fromPrompt ? "Spark built this" : "Preview") : "Preview"}</p>
            {sizes.length > 1 && picked && (
              <Segmented value={picked.size} onValueChange={(v) => setPicked({ ...picked, size: v as WidgetSize })} aria-label="Size">
                {sizes.map((s) => (
                  <SegmentedItem key={s} value={s} className="h-8 px-3">
                    {sizeNames[s]}
                  </SegmentedItem>
                ))}
              </Segmented>
            )}
          </div>
          <div className={cn("widget-shelf flex min-h-52 flex-1 items-center justify-center overflow-y-auto", !picked && "text-center")}>
            {building ? (
              <p className="flex items-center gap-2 type-body-sm">
                <Spinner /> Reading {project.name}…
              </p>
            ) : picked ? (
              <SparkWidgets>
                <div className="widget-grid [--cols:2]!" key={`${picked.id}:${picked.size}`}>
                  <DashboardWidget spec={picked} index={0} shared={ctx.shared} />
                </div>
              </SparkWidgets>
            ) : (
              <p className="max-w-60 type-body-sm text-muted-foreground">Pick a widget on the left, or describe one above, to see it with your numbers before it lands.</p>
            )}
          </div>
          <Button disabled={!picked || building} onClick={add}>
            Add to dashboard
          </Button>
        </div>
      </div>
    </DialogContent>
  )
}

/**
 * Add a widget (decided Dec 10, 2026). Three ways in, cheapest first on the page: describe it
 * and Spark builds it (a prompt, so it spends a try or a credit); pick a ready-made one drawn
 * from this project's own numbers; or take one from the widget library. Whichever way, it is
 * shown live at its real size before it lands, as in Sentry's and Hotjar's widget pickers.
 */
export function AddWidget({ ctx, open, onOpenChange }: { ctx: ProjectCtx; open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && <Body ctx={ctx} onClose={() => onOpenChange(false)} />}
    </Dialog>
  )
}
