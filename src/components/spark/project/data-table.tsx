"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { ArrowDown, ArrowUp, ArrowUpDown, Columns3, Download, ListFilter, Plus, X } from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"
import { sourceIcons } from "@/components/spark/connect-sources"
import type { ProjectCtx } from "@/components/spark/project/frame"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Empty } from "@/components/ui/empty"
import { hueSolid } from "@/components/ui/icon-tile"
import { Input } from "@/components/ui/input"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { NOW_LABEL, clock, day, dayValue, metricsFor, records, say, sayWith, unitOf, type Metric } from "@/lib/metrics"
import { getSource } from "@/lib/workspace"

type View = "days" | "readings"
type Op = "above" | "below" | "is"
type Filter = { id: number; col: string; op: Op; value: string }
type Sort = { col: string; dir: "asc" | "desc" }

const opNames: Record<Op, string> = { above: "is above", below: "is below", is: "is" }
const PAGE = 60
const ranges = ["7", "30", "90"]

/** A column header that sorts: first click newest or highest first, second click the other way. */
function SortHead({ col, sort, onSort, align = "left", children, title }: { col: string; sort: Sort; onSort: (col: string) => void; align?: "left" | "right"; children: React.ReactNode; title?: string }) {
  const on = sort.col === col
  const Icon = on ? (sort.dir === "asc" ? ArrowUp : ArrowDown) : ArrowUpDown
  return (
    <TableHead aria-sort={on ? (sort.dir === "asc" ? "ascending" : "descending") : "none"} className={cn("px-0", align === "right" && "text-right")}>
      <button
        type="button"
        title={title}
        onClick={() => onSort(col)}
        className={cn(
          "inline-flex h-10 w-full cursor-pointer items-center gap-1.5 px-3.5 type-key hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
          align === "right" && "justify-end",
          on && "text-foreground"
        )}
      >
        {children}
        <Icon aria-hidden className={cn("size-3.5 shrink-0", !on && "opacity-45")} />
      </button>
    </TableHead>
  )
}

const unitLabel = (m: Metric) => (m.hours ? "hr" : unitOf(m))

function download(name: string, rows: string[][]) {
  const csv = rows.map((r) => r.map((c) => (/[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c)).join(",")).join("\n")
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
  const a = document.createElement("a")
  a.href = url
  a.download = name
  a.click()
  URL.revokeObjectURL(url)
}

/**
 * The Data tab (decided Dec 10, 2026): the numbers Spark is pulling from, as a plain spreadsheet.
 * Two views of the same data: a row per day with a column per kind of number, or every reading
 * as the source recorded it. One toolbar, as in Mercury and Dovetail: the view, the range,
 * filters, columns, export. A filter is a sentence ("where Steps is above 8,000"), as in Neon, and
 * shows as a row you can change or remove. Click a column to sort. Averages sit in the footer.
 * A widget, an alert and a row here read the same numbers, so they always agree.
 */
export function DataPage({ ctx }: { ctx: ProjectCtx }) {
  const { project, shared } = ctx
  const params = useSearchParams()
  // A number Spark works out across sources (net calories) leads: it is what a combined dashboard is for.
  const all = React.useMemo(() => {
    const ms = metricsFor(project.sources)
    return [...ms.filter((m) => m.needs), ...ms.filter((m) => !m.needs)]
  }, [project.sources])
  const asked = params.get("col")
  const [view, setView] = React.useState<View>("days")
  const [range, setRange] = React.useState("30")
  const [hidden, setHidden] = React.useState<string[]>([])
  const [filters, setFilters] = React.useState<Filter[]>([])
  const [sort, setSort] = React.useState<Sort>(asked && all.some((m) => m.id === asked) ? { col: asked, dir: "desc" } : { col: "date", dir: "desc" })
  const [shown, setShown] = React.useState(PAGE)
  const nextId = React.useRef(1)
  const n = Number(range)
  const cols = all.filter((m) => !hidden.includes(m.id))
  // Readings are what a source recorded, so a number Spark works out (net calories) isn't one.
  const kinds = React.useMemo(() => all.filter((m) => !m.plus && !m.minus), [all])

  const onSort = (col: string) => setSort((s) => (s.col === col ? { col, dir: s.dir === "desc" ? "asc" : "desc" } : { col, dir: "desc" }))
  const addFilter = () => setFilters((f) => [...f, view === "days" ? { id: nextId.current++, col: cols[0]?.id ?? "", op: "above", value: "" } : { id: nextId.current++, col: "kind", op: "is", value: kinds[0]?.id ?? "" }])
  const setFilter = (id: number, change: Partial<Filter>) => setFilters((f) => f.map((x) => (x.id === id ? { ...x, ...change } : x)))
  const changeView = (v: View) => {
    setView(v)
    setFilters([])
    setSort({ col: "date", dir: "desc" })
    setShown(PAGE)
  }

  const passes = (value: number, f: Filter) => {
    if (f.value.trim() === "" || !Number.isFinite(Number(f.value))) return true
    return f.op === "above" ? value > Number(f.value) : f.op === "below" ? value < Number(f.value) : value === Number(f.value)
  }

  // A row per day.
  const days = React.useMemo(() => Array.from({ length: n }, (_, ago) => ({ day: day(ago), values: Object.fromEntries(all.map((m) => [m.id, dayValue(m.id, ago)])) as Record<string, number> })), [n, all])
  const dayRows = days
    .filter((r) => filters.every((f) => (f.col in r.values ? passes(r.values[f.col], f) : true)))
    .sort((a, b) => {
      const d = sort.col === "date" ? b.day.ago - a.day.ago : (a.values[sort.col] ?? 0) - (b.values[sort.col] ?? 0)
      return sort.dir === "asc" ? d : -d
    })

  // Every reading.
  const readings = React.useMemo(() => records(kinds.map((m) => m.id), Math.min(n, 30)), [kinds, n])
  const readingRows = readings
    .filter((r) => filters.every((f) => (f.col === "kind" ? !f.value || r.metric.id === f.value : passes(r.value, f))))
    .sort((a, b) => {
      const d = sort.col === "value" ? a.value - b.value : sort.col === "kind" ? b.metric.name.localeCompare(a.metric.name) : b.day.ago - a.day.ago || a.hour - b.hour
      return sort.dir === "asc" ? d : -d
    })

  const count = view === "days" ? dayRows.length : readingRows.length
  const mean = (m: Metric) => {
    const xs = dayRows.filter((r) => r.day.ago > 0).map((r) => r.values[m.id])
    if (!xs.length) return "–"
    const p = 10 ** (m.decimals ?? 0)
    return say(m, Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * p) / p)
  }

  const exportCsv = () => {
    const file = `${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${view}.csv`
    if (view === "days") download(file, [["Date", ...cols.map((m) => `${m.name} (${unitLabel(m)})`)], ...dayRows.map((r) => [r.day.iso, ...cols.map((m) => String(r.values[m.id]))])])
    else download(file, [["Date", "Time", "Kind", "Value", "Unit", "From"], ...readingRows.map((r) => [r.day.iso, clock(r.hour), r.metric.name, String(r.value), unitLabel(r.metric), r.metric.device])])
    toast.success(`${count.toLocaleString("en-US")} rows exported`, { description: file })
  }

  const from = (m: Metric) => (m.needs ? "Spark, from two sources" : `${getSource(m.source)?.name} · ${m.device}`)

  return (
    <main className="mx-auto grid w-full max-w-277 flex-1 grid-cols-[minmax(0,1fr)] content-start gap-4 px-5 pt-8 pb-16 sm:px-8">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented value={view} onValueChange={(v) => changeView(v as View)} aria-label="Show">
          <SegmentedItem value="days" className="px-3.5">
            By day
          </SegmentedItem>
          <SegmentedItem value="readings" className="px-3.5">
            Every reading
          </SegmentedItem>
        </Segmented>
        <Select
          value={range}
          onValueChange={(v) => {
            setRange(v)
            setShown(PAGE)
          }}
        >
          <SelectTrigger aria-label="Range" className="h-9!">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ranges.map((r) => (
              <SelectItem key={r} value={r}>
                Last {r} days
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm" className="h-9" onClick={addFilter}>
          <ListFilter /> Filter
          {filters.length > 0 && <span className="tabular-nums">{filters.length}</span>}
        </Button>
        <div className="ml-auto flex items-center gap-2">
          {view === "days" && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-9">
                  <Columns3 /> Columns
                  <span className="tabular-nums">
                    {cols.length} of {all.length}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-56">
                <DropdownMenuLabel className="type-key">Show columns</DropdownMenuLabel>
                {all.map((m) => (
                  <DropdownMenuCheckboxItem
                    key={m.id}
                    checked={!hidden.includes(m.id)}
                    disabled={!hidden.includes(m.id) && cols.length === 1}
                    onSelect={(e) => e.preventDefault()}
                    onCheckedChange={(on) => {
                      setHidden((h) => (on ? h.filter((x) => x !== m.id) : [...h, m.id]))
                      if (!on) {
                        setFilters((f) => f.filter((x) => x.col !== m.id))
                        setSort((s) => (s.col === m.id ? { col: "date", dir: "desc" } : s))
                      }
                    }}
                  >
                    {m.name}
                    {shared && <span className="ml-auto pl-3 type-label">{m.needs ? "Combined" : getSource(m.source)?.name}</span>}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <Button variant="outline" size="sm" className="h-9" onClick={exportCsv} disabled={count === 0}>
            <Download /> Export CSV
          </Button>
        </div>
      </div>

      {filters.length > 0 && (
        <ul className="grid gap-2 rounded-lg border bg-card p-3">
          {filters.map((f, i) => {
            const numeric = f.col !== "kind"
            return (
              <li key={f.id} className="flex flex-wrap items-center gap-2">
                <span className="w-12 type-label">{i === 0 ? "Where" : "and"}</span>
                <Select
                  value={f.col}
                  onValueChange={(col) => setFilter(f.id, col === "kind" ? { col, op: "is", value: kinds[0]?.id ?? "" } : { col, op: f.op === "is" && f.col === "kind" ? "above" : f.op, value: f.col === "kind" ? "" : f.value })}
                >
                  <SelectTrigger size="sm" aria-label="Column" className="min-w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {view === "days" ? (
                      cols.map((m) => (
                        <SelectItem key={m.id} value={m.id}>
                          {m.name}
                        </SelectItem>
                      ))
                    ) : (
                      <>
                        <SelectItem value="kind">Kind</SelectItem>
                        <SelectItem value="value">Value</SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
                {numeric ? (
                  <>
                    <Select value={f.op} onValueChange={(op) => setFilter(f.id, { op: op as Op })}>
                      <SelectTrigger size="sm" aria-label="Comparison" className="min-w-28">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="above">{opNames.above}</SelectItem>
                        <SelectItem value="below">{opNames.below}</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input aria-label="Value" inputMode="decimal" placeholder="a number" value={f.value} onChange={(e) => setFilter(f.id, { value: e.target.value.replace(/[^\d.\-]/g, "") })} className="h-8 w-28 text-[length:var(--text-caption)] tabular-nums" />
                    {view === "days" && <span className="type-label">{unitLabel(all.find((m) => m.id === f.col) ?? all[0])}</span>}
                  </>
                ) : (
                  <>
                    <span className="type-body-sm">is</span>
                    <Select value={f.value} onValueChange={(value) => setFilter(f.id, { value })}>
                      <SelectTrigger size="sm" aria-label="Kind" className="min-w-44">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {kinds.map((m) => (
                          <SelectItem key={m.id} value={m.id}>
                            {m.name}
                            {shared && <span className="text-muted-foreground"> · {getSource(m.source)?.name}</span>}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </>
                )}
                <button type="button" aria-label="Remove filter" onClick={() => setFilters((x) => x.filter((y) => y.id !== f.id))} className="ml-auto inline-flex size-8 cursor-pointer items-center justify-center rounded-md hover:bg-accent">
                  <X className="size-4" />
                </button>
              </li>
            )
          })}
          <li className="flex items-center gap-3 pl-14">
            <Button variant="link" size="sm" onClick={addFilter}>
              <Plus /> Add a filter
            </Button>
            <Button variant="link" size="sm" onClick={() => setFilters([])}>
              Clear all
            </Button>
          </li>
        </ul>
      )}

      <p className="type-label" aria-live="polite">
        {count.toLocaleString("en-US")} {view === "days" ? (count === 1 ? "day" : "days") : count === 1 ? "reading" : "readings"}
        {filters.length > 0 ? ` of ${(view === "days" ? days.length : readings.length).toLocaleString("en-US")}` : ""} · synced {NOW_LABEL}
        {view === "readings" && n > 30 ? " · readings go back 30 days in the concept" : ""}
      </p>

      {count === 0 ? (
        <div className="rounded-lg border border-dashed">
          <Empty size="sm" icon={<ListFilter />} title="No rows match" description="Loosen a filter or widen the range.">
            <Button variant="outline" size="sm" onClick={() => setFilters([])}>
              Clear filters
            </Button>
          </Empty>
        </div>
      ) : view === "days" ? (
        <div className="overflow-hidden rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <SortHead col="date" sort={sort} onSort={onSort}>
                  Date
                </SortHead>
                {cols.map((m) => {
                  const Icon = shared && !m.needs ? sourceIcons[getSource(m.source)?.kind ?? "health"] : null
                  return (
                    <SortHead key={m.id} col={m.id} sort={sort} onSort={onSort} align="right" title={`From ${from(m)}`}>
                      {Icon && <Icon className="size-3.5 shrink-0" />}
                      <span>
                        {m.name}
                        {unitLabel(m) !== m.name.toLowerCase() && <span className="font-normal normal-case"> {unitLabel(m)}</span>}
                      </span>
                    </SortHead>
                  )
                })}
              </TableRow>
            </TableHeader>
            <TableBody>
              {dayRows.map((r) => (
                <TableRow key={r.day.iso}>
                  <TableCell className="text-[length:var(--text-caption)]">
                    {r.day.label}
                    {r.day.ago === 0 && <span className="text-muted-foreground"> · so far</span>}
                  </TableCell>
                  {cols.map((m) => (
                    <TableCell key={m.id} className={cn("text-right text-[length:var(--text-caption)] tabular-nums", sort.col === m.id && "bg-muted")}>
                      {say(m, r.values[m.id])}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow className="hover:bg-transparent">
                <TableCell className="type-key">Average · whole days</TableCell>
                {cols.map((m) => (
                  <TableCell key={m.id} className="text-right text-[length:var(--text-caption)] tabular-nums">
                    {mean(m)}
                  </TableCell>
                ))}
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-lg border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <SortHead col="date" sort={sort} onSort={onSort}>
                    When
                  </SortHead>
                  <SortHead col="kind" sort={sort} onSort={onSort}>
                    Kind
                  </SortHead>
                  <SortHead col="value" sort={sort} onSort={onSort} align="right">
                    Value
                  </SortHead>
                  <TableHead>From</TableHead>
                  <TableHead>Covers</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {readingRows.slice(0, shown).map((r) => (
                  <TableRow key={r.key}>
                    <TableCell className="text-[length:var(--text-caption)] tabular-nums">
                      {r.day.label} · {clock(r.hour)}
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-2">
                        <span className={cn("size-2 shrink-0 rounded-full", hueSolid[r.metric.hue])} aria-hidden />
                        {r.metric.name}
                      </span>
                    </TableCell>
                    <TableCell className="text-right text-[length:var(--text-caption)] tabular-nums">{sayWith(r.metric, r.value)}</TableCell>
                    <TableCell className="text-muted-foreground">{shared ? `${getSource(r.metric.source)?.name} · ${r.metric.device}` : r.metric.device}</TableCell>
                    <TableCell className="text-muted-foreground">{r.note}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {readingRows.length > shown && (
            <Button variant="outline" size="sm" className="w-fit" onClick={() => setShown((s) => s + PAGE * 2)}>
              Show {Math.min(PAGE * 2, readingRows.length - shown)} more
            </Button>
          )}
        </>
      )}
    </main>
  )
}
