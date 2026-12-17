"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Check, Ellipsis, Pencil, Trash2, Unplug } from "lucide-react"
import { cn } from "cn"
import { SparkMark } from "@/components/brand/spark-logo"
import { sourceIcons } from "@/components/spark/connect-sources"
import { useDemo } from "@/components/spark/demo-provider"
import { EditProject } from "@/components/spark/project/edit-project"
import { ProjectGlyph } from "@/components/spark/project/glyph"
import { SourceDialog } from "@/components/spark/source-dialog"
import { Alert, AlertActions, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Empty } from "@/components/ui/empty"
import { Spinner } from "@/components/ui/spinner"
import { useConnected } from "@/lib/connected"
import { NOW_LABEL, metricsFor } from "@/lib/metrics"
import { projectFor, projectHref, removeProject, updateProject, useProjects, type Project } from "@/lib/projects"
import { connectLabel, getSource, type Source } from "@/lib/workspace"

export type ProjectTab = "dashboard" | "chat" | "alerts" | "data"

/** What every project page is handed: the project, who is looking, and how to change it. */
export type ProjectCtx = {
  project: Project
  /** No account: prompts spend free tries. */
  visitor: boolean
  /** Signed in with history (not a visitor, not a brand-new account). */
  member: boolean
  /** A combined dashboard: each widget and column says which source it is from. */
  shared: boolean
  save: (change: (p: Project) => Project) => void
}

const list = (names: string[]) => (names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`)

const tabs: { id: ProjectTab; name: string }[] = [
  { id: "dashboard", name: "Dashboard" },
  { id: "chat", name: "Chat" },
  { id: "alerts", name: "Alerts" },
  { id: "data", name: "Data" },
]

/**
 * A new project's first moment (decided Dec 10, 2026): Spark says what it is doing while it
 * builds the dashboard, once. Short, and it ends on the dashboard, never on a "done" screen.
 */
function Building({ project, onDone }: { project: Project; onDone: () => void }) {
  const names = project.sources.flatMap((s) => getSource(s)?.name ?? [])
  const steps =
    project.kind === "board"
      ? [`Lining up ${list(names)} hour by hour`, "Working out what you asked for", "Drawing your dashboard"]
      : [`Reading 90 days from ${project.name}`, "Finding what's worth a widget", "Drawing your dashboard"]
  const [done, setDone] = React.useState(0)
  React.useEffect(() => {
    const id = window.setTimeout(() => (done >= steps.length ? onDone() : setDone((n) => n + 1)), done >= steps.length ? 250 : 750)
    return () => window.clearTimeout(id)
  }, [done, steps.length, onDone])
  return (
    <div className="mx-auto grid w-full max-w-120 flex-1 content-center justify-items-center gap-6 px-5 py-16 text-center">
      <SparkMark thinking className="size-8 text-brand" />
      <div className="grid gap-2">
        <h1 className="type-heading-lg">Building {project.kind === "board" ? project.name : `your ${project.name} dashboard`}</h1>
        {project.prompt && <p className="type-body-sm text-muted-foreground">“{project.prompt}”</p>}
      </div>
      <ol className="grid w-full max-w-80 gap-2 text-left" aria-live="polite">
        {steps.map((s, i) => (
          <li key={s} className={cn("flex items-center gap-2.5 type-body-sm", i > done && "text-muted-foreground")}>
            <span className="inline-flex size-4 shrink-0 items-center justify-center">{i < done ? <Check className="size-4 text-success" /> : i === done ? <Spinner /> : <span className="size-1.5 rounded-full bg-border" />}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  )
}

function Header({ ctx, tab, source, onDelete }: { ctx: ProjectCtx; tab: ProjectTab; source?: Source; onDelete: () => void }) {
  const { project: p, visitor } = ctx
  const [editing, setEditing] = React.useState(false)
  const [confirming, setConfirming] = React.useState(false)
  const names = p.sources.flatMap((s) => getSource(s)?.name ?? [])
  const kinds = metricsFor(p.sources).length
  const detail =
    p.kind === "board"
      ? `Combined from ${list(names)} · synced ${NOW_LABEL}`
      : [source?.name === p.name ? undefined : source?.name, `${kinds} kinds of data`, `synced ${NOW_LABEL}`, visitor ? "free try" : undefined].filter(Boolean).join(" · ")
  const on = p.alerts.filter((a) => a.on).length
  return (
    <header className="border-b">
      <div className="mx-auto w-full max-w-277 px-5 pt-6 sm:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setEditing(true)}
            aria-label="Change name and icon"
            className="group/icon relative shrink-0 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ProjectGlyph project={p} size="lg" />
            <span className="absolute inset-0 hidden items-center justify-center rounded-md bg-accent group-hover/icon:flex group-focus-visible/icon:flex">
              <Pencil className="size-4" />
            </span>
          </button>
          <div className="grid min-w-0 flex-1">
            <h1 className="truncate type-heading-lg">{p.name}</h1>
            <p className="truncate type-label">{detail}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="Project options" className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-edge bg-control text-muted-foreground shadow-control transition-colors hover:bg-accent hover:text-foreground data-[state=open]:bg-accent">
              <Ellipsis className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-52">
              <DropdownMenuItem onSelect={() => setEditing(true)}>
                <Pencil /> Rename and change icon
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => setConfirming(true)}>
                {p.kind === "board" ? <Trash2 /> : <Unplug />}
                {p.kind === "board" ? "Delete dashboard" : "Disconnect"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <nav aria-label={p.name} className="-mb-px mt-5 flex items-end gap-7 overflow-x-auto [scrollbar-width:none]">
          {tabs.map((t) => (
            <Link
              key={t.id}
              href={projectHref(p, t.id === "dashboard" ? undefined : t.id)}
              aria-current={tab === t.id ? "page" : undefined}
              className="inline-flex items-center gap-1.5 border-b-2 border-transparent pt-1 pb-3 type-ui whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current=page]:border-foreground aria-[current=page]:text-foreground"
            >
              {t.name}
              {t.id === "alerts" && on > 0 && <span className="type-label tabular-nums">{on}</span>}
            </Link>
          ))}
        </nav>
      </div>
      <EditProject project={p} open={editing} onOpenChange={setEditing} onSave={(name, icon) => ctx.save((x) => ({ ...x, name, icon }))} />
      <Dialog open={confirming} onOpenChange={setConfirming}>
        <DialogContent className="sm:max-w-100">
          <DialogHeader>
            <DialogTitle>{p.kind === "board" ? `Delete ${p.name}?` : `Disconnect ${p.name}?`}</DialogTitle>
            <DialogDescription>
              {p.kind === "board"
                ? "The dashboard, its alerts and its chats go. The sources it pulls from stay connected."
                : "Spark stops reading it and removes this project: its dashboard, alerts and chats. Nothing changes in the app or device it came from."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={onDelete}>
              {p.kind === "board" ? "Delete dashboard" : "Disconnect"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </header>
  )
}

/**
 * The frame every project page sits in (decided Dec 10, 2026): its icon and name (click the icon
 * to change both), one line on where the data is from, and four tabs that are real pages:
 * Dashboard, Chat, Alerts, Data. It also covers the moments around a project: not connected yet,
 * a dashboard that isn't here, a source a combined dashboard has lost, and the first build.
 */
export function ProjectFrame({ kind, id, tab, children }: { kind: "source" | "board"; id: string; tab: ProjectTab; children: (ctx: ProjectCtx) => React.ReactNode }) {
  const router = useRouter()
  const { preset } = useDemo()
  const store = useProjects()
  const connected = useConnected()
  const [asking, setAsking] = React.useState<Source | null>(null)
  const source = kind === "source" ? getSource(id) : undefined
  const mine = kind === "source" ? connected?.find((c) => c.id === id) : undefined
  const project = kind === "source" ? (mine ? projectFor(store, mine) : undefined) : store?.[id]
  const save = React.useCallback((change: (p: Project) => Project) => updateProject(id, change, project), [id, project])
  const built = React.useCallback(() => save((p) => ({ ...p, built: true })), [save])

  if (store === null || connected === null) return <div className="flex-1" />

  if (kind === "source" && source && !mine) {
    const Icon = sourceIcons[source.kind]
    return (
      <Empty heading="h1" className="flex-1" icon={<Icon />} title={<>{source.name} isn&apos;t connected</>} description={source.what}>
        <Button onClick={() => setAsking(source)}>{connectLabel(source)}</Button>
        <SourceDialog source={asking} onClose={() => setAsking(null)} />
      </Empty>
    )
  }
  if (!project) {
    return (
      <Empty heading="h1" className="flex-1" title="This dashboard isn't here" description="It may have been deleted, or made in another browser. Dashboards are kept on this device in the concept.">
        <Button asChild>
          <Link href="/spark/board/new">New dashboard</Link>
        </Button>
      </Empty>
    )
  }
  if (!project.built) return <Building project={project} onDone={built} />

  const visitor = preset.mode === "anonymous"
  const ctx: ProjectCtx = { project, visitor, member: !visitor && !preset.id.startsWith("new-"), shared: project.kind === "board", save }
  const lost = project.kind === "board" ? project.sources.filter((s) => !connected.some((c) => c.id === s)).flatMap((s) => getSource(s) ?? []) : []
  return (
    <div className="flex flex-1 flex-col">
      <Header
        ctx={ctx}
        tab={tab}
        source={source}
        onDelete={() => {
          removeProject(project.id)
          router.push("/spark")
        }}
      />
      {lost.length > 0 && (
        <div className="mx-auto w-full max-w-277 px-5 pt-6 sm:px-8">
          <Alert variant="warning">
            <AlertTitle>
              {list(lost.map((s) => s.name))} {lost.length === 1 ? "isn't" : "aren't"} connected any more
            </AlertTitle>
            <AlertDescription>
              <p>The widgets that use {lost.length === 1 ? "it" : "them"} show the last numbers Spark read.</p>
            </AlertDescription>
            <AlertActions>
              {lost.map((s) => (
                <Button key={s.id} variant="outline" size="sm" onClick={() => setAsking(s)}>
                  Reconnect {s.name}
                </Button>
              ))}
            </AlertActions>
          </Alert>
          <SourceDialog source={asking} onClose={() => setAsking(null)} onConnected={() => setAsking(null)} />
        </div>
      )}
      {children(ctx)}
    </div>
  )
}
