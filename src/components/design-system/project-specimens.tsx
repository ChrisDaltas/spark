"use client"

import { ProjectGlyph } from "@/components/spark/project/glyph"
import { DashboardWidget } from "@/components/spark/project/widgets"
import type { Project, Widget } from "@/lib/projects"
import { SparkWidgets } from "@/spark-widgets/provider"

const widgets: Widget[] = [
  { id: "ds-goal", kind: "ring", size: "s", metric: "steps" },
  { id: "ds-stat", kind: "stat", size: "s", metric: "active" },
  { id: "ds-week", kind: "bars", size: "m", metric: "steps" },
  { id: "ds-month", kind: "line", size: "m", metric: "sleep" },
  { id: "ds-balance", kind: "balance", size: "l", metric: "net" },
  { id: "ds-today", kind: "today", size: "m", metric: "w-burn" },
  { id: "ds-meals", kind: "meals", size: "m" },
]

/** The data widgets a project dashboard is made of, on the widget grid, drawn from the mock numbers. */
export function DataWidgetSpecimens() {
  return (
    <SparkWidgets fallback={<div className="h-50" />}>
      <div className="widget-shelf">
        <div className="widget-grid">
          {widgets.map((w, i) => (
            <DashboardWidget key={w.id} spec={w} index={i} shared={w.kind === "balance" || w.kind === "today" || w.kind === "meals"} />
          ))}
        </div>
      </div>
    </SparkWidgets>
  )
}

const marks: { label: string; project: Pick<Project, "icon" | "sources" | "kind"> }[] = [
  { label: "The source's own", project: { kind: "source", sources: ["health"], icon: { type: "source" } } },
  { label: "An icon on a hue", project: { kind: "board", sources: ["watch", "food"], icon: { type: "icon", name: "Flame", hue: "orange" } } },
  { label: "An emoji", project: { kind: "source", sources: ["health"], icon: { type: "emoji", char: "🏃" } } },
]

/** A project's icon in its three kinds and three sizes. A picture fills the same tile. */
export function ProjectIconSpecimens() {
  return (
    <div className="flex flex-wrap items-end gap-10">
      {marks.map((m) => (
        <div key={m.label} className="grid gap-3">
          <div className="flex items-end gap-3">
            <ProjectGlyph project={m.project} size="lg" />
            <ProjectGlyph project={m.project} />
            <ProjectGlyph project={m.project} size="sm" />
          </div>
          <span className="type-label text-muted-foreground">{m.label}</span>
        </div>
      ))}
    </div>
  )
}
