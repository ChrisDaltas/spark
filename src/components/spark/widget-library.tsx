"use client"

import * as React from "react"
import { Briefcase, Car, CloudSun, HeartPulse, House, Plane, Search, Wallet } from "lucide-react"
import { PageShell } from "@/components/spark/page-shell"
import { Chip, ChipGroup } from "@/components/ui/chip"
import { IconTile } from "@/components/ui/icon-tile"
import { Input } from "@/components/ui/input"
import { LazyWidget } from "@/spark-widgets/motion/lazy-widget"
import { SparkWidgets } from "@/spark-widgets/provider"
import { totalWidgets, widgetCount, widgetGroups, type WidgetGroup } from "@/spark-widgets/library"
import type { WidgetEntry } from "@/spark-widgets/catalog"

const groupIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  health: HeartPulse,
  home: House,
  car: Car,
  weather: CloudSun,
  travel: Plane,
  money: Wallet,
  work: Briefcase,
}

/** The kit names things in Title Case; Spark writes sentence case and keeps acronyms (EV, CO₂, HR). */
const sentence = (t: string) =>
  t
    .split(" ")
    .map((w, i) => (i === 0 || /^[A-Z0-9&₂-]{2,}$/.test(w) || /\d/.test(w) ? w : w.toLowerCase()))
    .join(" ")

const fmt = (n: number) => n.toLocaleString("en-US")

const matches = (e: WidgetEntry, q: string) => !q || `${e.title} ${e.description}`.toLowerCase().includes(q)

/**
 * The widget library (/spark/widgets): every Spark Widget, live, at its real size, grouped by the
 * data that fills it in. Patterns from Jira's "Add a gadget" and QuickBooks' "Add widgets" (search
 * plus categories) and Apple's widget gallery (each widget at its size with its name under it).
 */
export function WidgetLibrary() {
  const [filter, setFilter] = React.useState("all")
  const [query, setQuery] = React.useState("")
  const q = query.trim().toLowerCase()
  const groups = widgetGroups
    .filter((g) => filter === "all" || g.id === filter)
    .map((g) => ({ ...g, shelves: g.shelves.map((s) => ({ ...s, entries: s.entries.filter((e) => matches(e, q)) })).filter((s) => s.entries.length) }))
    .filter((g) => g.shelves.length)

  return (
    <PageShell
      title="Widgets"
      lede={`${fmt(totalWidgets)} live widgets for your dashboards. Each one fills in from something you connect: your health data, your home, your car. Until then it shows sample numbers.`}
    >
      <div className="flex flex-wrap-reverse items-center justify-between gap-3">
        <ChipGroup value={filter} onValueChange={setFilter} aria-label="Show widgets for" className="min-w-0 max-w-full">
          <Chip value="all" count={totalWidgets}>
            All
          </Chip>
          {widgetGroups.map((g) => (
            <Chip key={g.id} value={g.id} count={widgetCount(g)}>
              {g.name}
            </Chip>
          ))}
        </ChipGroup>
        <div className="relative w-full sm:w-60">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search widgets" aria-label="Search widgets" className="h-9 pl-9 text-sm [&::-webkit-search-cancel-button]:appearance-none" />
        </div>
      </div>

      <SparkWidgets fallback={<div className="h-dvh" />}>
        {groups.length === 0 && <p className="py-8 text-center type-body-sm text-muted-foreground">No widget matches “{query}”.</p>}
        {groups.map((g) => (
          <GroupSection key={g.id} group={g} />
        ))}
      </SparkWidgets>
    </PageShell>
  )
}

function GroupSection({ group }: { group: WidgetGroup }) {
  const Icon = groupIcons[group.id] ?? Briefcase
  const many = group.shelves.length > 1
  return (
    <section aria-labelledby={`group-${group.id}`} className="pt-6">
      <header className="mb-6 flex items-start gap-3">
        <IconTile hue={group.hue} size="lg">
          <Icon />
        </IconTile>
        <div className="grid min-w-0 flex-1 gap-0.5">
          <h2 id={`group-${group.id}`} className="type-heading-md">
            {group.name}
          </h2>
          <p className="type-body-sm text-muted-foreground">
            Fills in from {group.source === "Your location" ? "your location" : `your ${group.source.toLowerCase()}`}: {group.from.join(", ")}.
          </p>
        </div>
        <span className="type-label shrink-0 pt-1">{fmt(widgetCount(group))} widgets</span>
      </header>
      {group.shelves.map((shelf) => (
        <div key={shelf.slug} className="widget-shelf">
          {many && <h3 className="type-label mb-3">{sentence(shelf.name)}</h3>}
          <div className="widget-gallery">
            {shelf.entries.map((entry, i) => (
              <LazyWidget key={entry.id} entry={entry} index={i}>
                <div className="absolute inset-x-0 top-full grid gap-0.5 pt-2">
                  <span className="truncate type-body-sm font-medium">{sentence(entry.title)}</span>
                  <span className="truncate type-label">Sample data · {group.source}</span>
                </div>
              </LazyWidget>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
