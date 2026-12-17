"use client"

import * as React from "react"
import Link from "next/link"
import { Bell, BellOff, BellRing, Ellipsis, Mail, Pencil, Plus, Send, Smartphone, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { cn } from "cn"
import { SparkMark } from "@/components/brand/spark-logo"
import type { ProjectCtx } from "@/components/spark/project/frame"
import { MetricGlyph } from "@/components/spark/project/widgets"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Empty } from "@/components/ui/empty"
import { Field, FieldHelp } from "@/components/ui/field"
import { IconTile, hueSolid } from "@/components/ui/icon-tile"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { clock, day, dayValue, getMetric, metricsFor, sayWith, unitOf, valueAt, type Metric } from "@/lib/metrics"
import { alertFromText, alertHistory, alertMessage, alertSentence, alertValue, firedAt, newAlert, opVerb, projectHref, type AlertOp, type AlertRule, type Project } from "@/lib/projects"
import { getSource } from "@/lib/workspace"

const channels = (a: AlertRule) => [a.push ? "Push" : "", a.email ? "Email" : ""].filter(Boolean).join(" and ") || "Nowhere yet"

/** Which comparisons make sense: a running total reaches a number or ends the day under it; a reading goes above or below. */
const opsFor = (m: Metric): AlertOp[] => (m.roll === "sum" ? ["atLeast", "below"] : ["above", "below", "atLeast"])

/** What a rule's number is today, in words: when it went off, or how far there is to go. */
function today(a: AlertRule, m: Metric): { text: string; share?: number } {
  const hit = firedAt(a, 0)
  const now = dayValue(a.metric, 0)
  if (hit !== null) return { text: `Went off today at ${clock(hit)}`, share: 1 }
  if (m.roll === "sum" && a.op === "atLeast") return { text: `${alertValue(m, Math.max(0, Math.round((a.value - now) * 10) / 10)).replace(/^\+/, "")} to go today · at ${sayWith(m, now)}`, share: Math.max(0, Math.min(1, now / a.value)) }
  if (m.roll === "sum") return { text: `At ${sayWith(m, now)} so far · checked at the end of the day` }
  return { text: `Today's reading is ${sayWith(m, now)}` }
}

/** The last time a rule went off before today. */
function last(a: AlertRule): string {
  for (let ago = 1; ago <= 30; ago++) {
    const hour = firedAt(a, ago)
    if (hour !== null) return `Last went off ${day(ago).label.toLowerCase() === "yesterday" ? "yesterday" : day(ago).label} at ${clock(hour)}`
  }
  return "Hasn't gone off in the last 30 days"
}

/** What lands on the phone or in the inbox, drawn as the notification itself. */
function NotificationPreview({ project, rule }: { project: Project; rule: Omit<AlertRule, "id"> }) {
  const m = getMetric(rule.metric)
  return (
    <div className="flex items-start gap-3 rounded-lg border bg-card p-3 shadow-control">
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-brand text-brand-foreground">
        <SparkMark className="size-4" />
      </span>
      <div className="grid min-w-0 flex-1 gap-0.5">
        <p className="flex items-baseline justify-between gap-3">
          <span className="truncate type-body-sm font-medium">Spark · {project.name}</span>
          <span className="shrink-0 type-label">now</span>
        </p>
        <p className="type-body-sm">{m ? alertMessage({ ...rule, id: "preview" }) : "Pick what to watch."}</p>
      </div>
    </div>
  )
}

function AlertForm({ ctx, initial, seed, onDone }: { ctx: ProjectCtx; initial?: AlertRule; seed?: string; onDone: () => void }) {
  const { project } = ctx
  const ms = React.useMemo(() => metricsFor(project.sources), [project.sources])
  const start: Omit<AlertRule, "id"> = initial ?? { metric: seed ?? ms[0]?.id ?? "", op: (seed ? getMetric(seed) : ms[0])?.roll === "sum" ? "atLeast" : "above", value: (seed ? getMetric(seed) : ms[0])?.goal ?? Math.round((seed ? getMetric(seed) : ms[0])?.base ?? 0), push: true, email: false, on: true }
  const [rule, setRule] = React.useState(start)
  const [text, setText] = React.useState("")
  const [number, setNumber] = React.useState(String(start.value))
  const m = getMetric(rule.metric)
  const read = text.trim() ? alertFromText(text, ms) : undefined
  const valid = !!m && Number.isFinite(Number(number)) && number.trim() !== "" && (rule.push || rule.email)

  const set = (change: Partial<Omit<AlertRule, "id">>) => setRule((r) => ({ ...r, ...change }))
  const pickMetric = (id: string) => {
    const next = getMetric(id)
    if (!next) return
    const op = opsFor(next).includes(rule.op) ? rule.op : opsFor(next)[0]
    const value = next.goal ?? Math.round(next.base)
    set({ metric: id, op, value })
    setNumber(String(value))
  }

  const full = { ...rule, value: Number(number) || 0 }
  return (
    <DialogContent className="sm:max-w-120">
      <DialogHeader>
        <DialogTitle>{initial ? "Edit alert" : "New alert"}</DialogTitle>
        <DialogDescription>Spark watches {project.name} and tells you the moment it happens.</DialogDescription>
      </DialogHeader>
      <form
        className="grid gap-5"
        onSubmit={(e) => {
          e.preventDefault()
          if (!valid) return
          ctx.save((p) => ({ ...p, alerts: initial ? p.alerts.map((a) => (a.id === initial.id ? { ...full, id: a.id } : a)) : [...p.alerts, newAlert(full)] }))
          toast.success(initial ? "Alert updated" : "Alert on", { description: `${alertSentence({ ...full, id: "x" })}.` })
          onDone()
        }}
      >
        {!initial && (
          <Field>
            <label htmlFor="alert-text" className="type-key">
              Say it in your own words
            </label>
            <Input
              id="alert-text"
              value={text}
              placeholder="Tell me when I burn 1,000 calories"
              autoComplete="off"
              onChange={(e) => {
                setText(e.target.value)
                const got = alertFromText(e.target.value, ms)
                if (got) {
                  setRule(got)
                  setNumber(String(got.value))
                }
              }}
            />
            <FieldHelp>{text.trim() ? (read ? "Spark filled in the rule below. Change anything it got wrong." : "Keep going: name what to watch and a number. Or build it below.") : "Or build it below."}</FieldHelp>
          </Field>
        )}

        <fieldset className="grid gap-2">
          <legend className="mb-2 type-key">Tell me when</legend>
          <div className="flex flex-wrap items-center gap-2">
            <Select value={rule.metric} onValueChange={pickMetric}>
              <SelectTrigger aria-label="What to watch" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ms.map((x) => (
                  <SelectItem key={x.id} value={x.id}>
                    {x.name}
                    {ctx.shared && <span className="text-muted-foreground"> · {getSource(x.needs ? "" : x.source)?.name ?? "Combined"}</span>}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {m && (
              <Select value={rule.op} onValueChange={(v) => set({ op: v as AlertOp })}>
                <SelectTrigger aria-label="How it compares" className="min-w-44 flex-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {opsFor(m).map((op) => (
                    <SelectItem key={op} value={op}>
                      {opVerb(op, m)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <span className="flex items-center gap-2">
              <Input aria-label="The number" inputMode="decimal" value={number} onChange={(e) => setNumber(e.target.value.replace(/[^\d.\-−]/g, "").replace("−", "-"))} className="w-24 text-right tabular-nums" />
              {m && <span className="min-w-12 type-body-sm text-muted-foreground">{m.hours ? "hours" : unitOf(m)}</span>}
            </span>
          </div>
          {m && <p className="type-label">{m.roll === "sum" ? `Counted from midnight. You're at ${sayWith(m, dayValue(m.id, 0))} today.` : `Checked each morning. Today's reading is ${sayWith(m, dayValue(m.id, 0))}.`}</p>}
        </fieldset>

        <fieldset className="grid gap-2">
          <legend className="mb-2 type-key">Tell me by</legend>
          <label className="flex cursor-pointer items-center gap-2.5 type-body-sm">
            <Checkbox checked={rule.push} onCheckedChange={(v) => set({ push: v === true })} />
            <Smartphone aria-hidden className="size-4" /> A notification on my phone
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 type-body-sm">
            <Checkbox checked={rule.email} onCheckedChange={(v) => set({ email: v === true })} />
            <Mail aria-hidden className="size-4" /> An email{ctx.visitor ? " (needs a free account)" : ""}
          </label>
          {!rule.push && !rule.email && <p className="type-label">Pick at least one way to hear about it.</p>}
        </fieldset>

        <div className="grid gap-2">
          <p className="type-key">What you&apos;ll get</p>
          <NotificationPreview project={project} rule={full} />
        </div>

        <DialogFooter className="sm:items-center">
          <Button
            type="button"
            variant="link"
            size="sm"
            className="sm:mr-auto"
            disabled={!valid}
            onClick={() => toast(`Spark · ${project.name}`, { description: `${alertMessage({ ...full, id: "x" })} (a test)`, icon: <BellRing className="size-4" /> })}
          >
            <Send /> Send a test
          </Button>
          <Button type="button" variant="outline" onClick={onDone}>
            Cancel
          </Button>
          <Button type="submit" disabled={!valid}>
            {initial ? "Save" : "Turn on alert"}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  )
}

/**
 * Make or change an alert (decided Dec 10, 2026). As in Mixpanel and Sentry the rule reads as one
 * sentence you fill in: what to watch, how it compares, a number. You can also just say it, and
 * Spark fills the sentence in. The notification is shown as it will arrive, and can be tested.
 * `seed` starts it on one metric (from a widget's menu).
 */
export function AlertDialog({ ctx, open, onOpenChange, initial, seed }: { ctx: ProjectCtx; open: boolean; onOpenChange: (open: boolean) => void; initial?: AlertRule; seed?: string }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && <AlertForm key={initial?.id ?? seed ?? "new"} ctx={ctx} initial={initial} seed={seed} onDone={() => onOpenChange(false)} />}
    </Dialog>
  )
}

function AlertRow({ ctx, rule, onEdit }: { ctx: ProjectCtx; rule: AlertRule; onEdit: () => void }) {
  const m = getMetric(rule.metric)
  if (!m) return null
  const now = today(rule, m)
  return (
    <li className="flex items-center gap-3 border-b py-3 last:border-b-0">
      <IconTile hue={m.hue} className={cn(!rule.on && "opacity-45")}>
        <MetricGlyph metric={m} />
      </IconTile>
      <div className="grid min-w-0 flex-1 gap-0.5">
        {/* Off reads in the muted ink (still 4.5:1); only the icon tile dims. */}
        <p className={cn("truncate type-body-sm font-medium", !rule.on && "text-muted-foreground")}>{alertSentence(rule)}</p>
        <p className="truncate type-label">
          {rule.on ? now.text : "Off"} · {channels(rule)}
        </p>
        {rule.on && now.share !== undefined && now.share < 1 && (
          <span className="mt-1 block h-1 w-full max-w-60 overflow-hidden rounded-full bg-muted" aria-hidden>
            <span className={cn("block h-full rounded-full", hueSolid[m.hue])} style={{ width: `${Math.round(now.share * 100)}%` }} />
          </span>
        )}
      </div>
      <p className="hidden shrink-0 type-label lg:block">{last(rule)}</p>
      <Switch checked={rule.on} aria-label={`${alertSentence(rule)}: ${rule.on ? "on" : "off"}`} onCheckedChange={(on) => ctx.save((p) => ({ ...p, alerts: p.alerts.map((a) => (a.id === rule.id ? { ...a, on } : a)) }))} />
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="Alert options" className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-accent data-[state=open]:bg-accent">
          <Ellipsis className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-44">
          <DropdownMenuItem onSelect={onEdit}>
            <Pencil /> Edit
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => toast(`Spark · ${ctx.project.name}`, { description: `${alertMessage(rule)} (a test)`, icon: <BellRing className="size-4" /> })}>
            <Send /> Send a test
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={() => {
              ctx.save((p) => ({ ...p, alerts: p.alerts.filter((a) => a.id !== rule.id) }))
              toast("Alert deleted")
            }}
          >
            <Trash2 /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </li>
  )
}

/** The rules as a list, with the dialog that makes and edits them. `limit` shows the first few (the dashboard). */
function AlertList({ ctx, limit }: { ctx: ProjectCtx; limit?: number }) {
  const [editing, setEditing] = React.useState<AlertRule | null>(null)
  const rules = limit ? ctx.project.alerts.slice(0, limit) : ctx.project.alerts
  return (
    <>
      <ul className="rounded-lg border bg-card px-4">
        {rules.map((rule) => (
          <AlertRow key={rule.id} ctx={ctx} rule={rule} onEdit={() => setEditing(rule)} />
        ))}
      </ul>
      <AlertDialog ctx={ctx} open={editing !== null} onOpenChange={(o) => !o && setEditing(null)} initial={editing ?? undefined} />
    </>
  )
}

const examples = (p: Project) => {
  const ms = metricsFor(p.sources)
  const pick = ms.find((m) => m.roll === "sum" && m.goal) ?? ms[0]
  return pick ? `For example: tell me when my ${pick.name.toLowerCase()} ${opVerb("atLeast", pick)} ${alertValue(pick, pick.goal ?? Math.round(pick.base))}.` : ""
}

/**
 * Alerts on the dashboard (decided Dec 10, 2026): the first few rules, each with where today
 * stands and a switch, and the way to add one. The whole list and its history are on the Alerts tab.
 */
export function AlertsSection({ ctx, adding, onAdding, seed }: { ctx: ProjectCtx; adding: boolean; onAdding: (open: boolean) => void; seed?: string }) {
  const { project } = ctx
  const more = project.alerts.length - 3
  return (
    <section aria-labelledby="alerts-title" className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid gap-0.5">
          <h2 id="alerts-title" className="type-heading-md">
            Alerts
          </h2>
          <p className="type-body-sm text-muted-foreground">Spark tells you when something you care about happens.</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => onAdding(true)}>
          <Plus /> New alert
        </Button>
      </div>
      {project.alerts.length === 0 ? (
        <div className="rounded-lg border border-dashed">
          <Empty size="sm" icon={<Bell />} title="No alerts yet" description={examples(project)}>
            <Button size="sm" onClick={() => onAdding(true)}>
              New alert
            </Button>
          </Empty>
        </div>
      ) : (
        <AlertList ctx={ctx} limit={3} />
      )}
      {more > 0 && (
        <Link href={projectHref(project, "alerts")} className="w-fit type-body-sm underline hover:decoration-2">
          {more} more on the Alerts tab
        </Link>
      )}
      <AlertDialog ctx={ctx} open={adding} onOpenChange={onAdding} seed={seed} />
    </section>
  )
}

/**
 * The Alerts tab: every rule, then every time one went off in the last two weeks, with the number
 * that set it off and where it was sent. The list-with-switch and "last triggered" pattern is
 * Sentry's and Cloudflare's; the history is what makes an alert trustworthy.
 */
export function AlertsPage({ ctx }: { ctx: ProjectCtx }) {
  const { project } = ctx
  const [adding, setAdding] = React.useState(false)
  const on = project.alerts.filter((a) => a.on)
  const history = alertHistory(on, 14).slice(0, 40)
  return (
    <main className="mx-auto grid w-full max-w-277 flex-1 grid-cols-[minmax(0,1fr)] content-start gap-10 px-5 pt-8 pb-16 sm:px-8">
      <section aria-labelledby="rules-title" className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="grid gap-0.5">
            <h2 id="rules-title" className="type-heading-md">
              {project.alerts.length === 0 ? "Alerts" : `${on.length} of ${project.alerts.length} on`}
            </h2>
            <p className="type-body-sm text-muted-foreground">Spark checks as new data arrives from {project.name} and tells you once per day per alert.</p>
          </div>
          <Button size="sm" onClick={() => setAdding(true)}>
            <Plus /> New alert
          </Button>
        </div>
        {project.alerts.length === 0 ? (
          <div className="rounded-lg border border-dashed">
            <Empty icon={<Bell />} title="No alerts yet" description={examples(project)}>
              <Button onClick={() => setAdding(true)}>New alert</Button>
            </Empty>
          </div>
        ) : (
          <AlertList ctx={ctx} />
        )}
      </section>

      {project.alerts.length > 0 && (
        <section aria-labelledby="history-title" className="grid gap-4">
          <div className="grid gap-0.5">
            <h2 id="history-title" className="type-heading-md">
              History
            </h2>
            <p className="type-body-sm text-muted-foreground">Every time an alert went off in the last 14 days.</p>
          </div>
          {history.length === 0 ? (
            <div className="rounded-lg border border-dashed">
              <Empty size="sm" icon={<BellOff />} title="Nothing has gone off" description="None of the alerts that are on were met in the last 14 days." />
            </div>
          ) : (
            <div className="overflow-hidden rounded-lg border bg-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>When</TableHead>
                    <TableHead>Alert</TableHead>
                    <TableHead className="text-right">At the time</TableHead>
                    <TableHead>Sent by</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {history.map((h) => {
                    const m = getMetric(h.alert.metric)
                    if (!m) return null
                    const at = m.roll === "sum" && h.alert.op !== "below" ? valueAt(m.id, h.hour, h.ago) : dayValue(m.id, h.ago)
                    return (
                      <TableRow key={`${h.alert.id}:${h.ago}`}>
                        <TableCell className="text-[length:var(--text-caption)] tabular-nums">
                          {day(h.ago).label} · {h.when}
                        </TableCell>
                        <TableCell>
                          <span className="flex items-center gap-2">
                            <span className={cn("size-2 shrink-0 rounded-full", hueSolid[m.hue])} aria-hidden />
                            {alertSentence(h.alert)}
                          </span>
                        </TableCell>
                        <TableCell className="text-right text-[length:var(--text-caption)] tabular-nums">{sayWith(m, at)}</TableCell>
                        <TableCell className="text-muted-foreground">{channels(h.alert)}</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </section>
      )}
      <AlertDialog ctx={ctx} open={adding} onOpenChange={setAdding} />
    </main>
  )
}
