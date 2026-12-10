"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Check } from "lucide-react"
import { useDemo } from "@/components/spark/demo-provider"
import { OutOfCredits } from "@/components/spark/example-workspace"
import { TemplateIcon } from "@/components/spark/template/tiles"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field } from "@/components/ui/field"
import { IconTile } from "@/components/ui/icon-tile"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { connect, useConnected, type Connected } from "@/lib/connected"
import { projectHref, saveProject, sourceProject, useProjects, type Project } from "@/lib/projects"
import { connectFeed, saveMine, useTemplateStore } from "@/lib/template-store"
import { getFeed, isProjectTemplate, projectWidgets, type Feed, type Slot, type Template } from "@/lib/templates"
import { getSource, sources } from "@/lib/workspace"

const CONNECT_MS = 900
/** A project id that is unique in this browser. Only ever made in an event handler. */
const newId = () => `t-${Date.now().toString(36)}`

/** Where a template's source comes from once connected ("Oura"), or undefined while it is still the sample. */
export function connectedFrom(feed: Feed, connected: Connected[], own: Record<string, string>): string | undefined {
  if (!feed.source) return own[feed.id]
  const c = connected.find((x) => x.id === feed.source)
  return c ? c.from || feed.name : undefined
}

function SlotRow({ slot, feed, from, busy, onConnect }: { slot: Slot; feed: Feed; from?: string; busy: boolean; onConnect: (from: string) => void }) {
  const [choice, setChoice] = React.useState(feed.from[0])
  return (
    <li className="flex min-h-14 flex-wrap items-center gap-3 border-b px-4 py-2.5 last:border-b-0">
      <IconTile hue={feed.hue} size="sm">
        <TemplateIcon name={feed.icon} />
      </IconTile>
      <span className="grid min-w-0 flex-1">
        <span className="truncate type-body-sm font-medium">{slot.as}</span>
        <span className="truncate type-label">{from ? `${from} · replaces the sample` : `Now: ${slot.sample}`}</span>
      </span>
      {from ? (
        <span className="flex shrink-0 items-center gap-1.5 type-label">
          <Check aria-hidden className="size-3.5 text-success" /> Connected
        </span>
      ) : (
        <span className="flex shrink-0 items-center gap-2">
          <Select value={choice} onValueChange={setChoice}>
            <SelectTrigger size="sm" aria-label={`Connect ${slot.as} from`} className="min-w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {feed.from.map((f) => (
                <SelectItem key={f} value={f}>
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" disabled={busy} onClick={() => onConnect(choice)} aria-live="polite">
            {busy && <Spinner />}
            {busy ? "Connecting…" : "Connect"}
          </Button>
        </span>
      )}
    </li>
  )
}

/**
 * Make a template yours (decided Dec 10, 2026): name it, then connect each thing it reads, in
 * its row, as on "New dashboard". Each row says what sample is standing in now and what replaces
 * it. Connecting is free and needs no account. When every source is yours, Spark builds the
 * dashboard: a project when projects read these sources, otherwise this template's page with
 * your data in place of the sample.
 */
export function MakeYours({ template: t, open, onOpenChange }: { template: Template; open: boolean; onOpenChange: (open: boolean) => void }) {
  const router = useRouter()
  const demo = useDemo()
  const connected = useConnected()
  const projects = useProjects()
  const store = useTemplateStore()
  const [name, setName] = React.useState(t.name)
  const [connecting, setConnecting] = React.useState<string | null>(null)
  const [building, setBuilding] = React.useState(false)
  if (!connected || !projects || !store) return null

  const visitor = demo.preset.mode === "anonymous"
  const out = demo.remaining <= 0
  const rows = t.slots.flatMap((slot) => {
    const feed = getFeed(slot.feed)
    return feed ? [{ slot, feed, from: connectedFrom(feed, connected, store.feeds) }] : []
  })
  const left = rows.filter((r) => !r.from).length
  const ready = left === 0 && name.trim().length > 0

  const connectNow = (feed: Feed, from: string) => {
    setConnecting(feed.id)
    window.setTimeout(() => {
      const source = feed.source ? getSource(feed.source) : undefined
      if (source) {
        const album = source.albums?.[0]
        connect({ id: source.id, from, album: album?.name, items: album?.items })
        // A source with numbers of its own gets its project too, already built, as on "New dashboard".
        if (source.dashboard && !projects[source.id]) saveProject(sourceProject(source, from, true))
      } else {
        connectFeed(feed.id, from)
      }
      setConnecting(null)
    }, CONNECT_MS)
  }

  const build = () => {
    if (!ready || building || !demo.ask()) return
    if (isProjectTemplate(t)) {
      setBuilding(true)
      const ids = rows.flatMap((r) => r.feed.source ?? [])
      const p: Project = {
        id: newId(),
        kind: "board",
        name: name.trim(),
        icon: { type: "icon", name: t.icon, hue: t.hue },
        sources: sources.filter((s) => ids.includes(s.id)).map((s) => s.id),
        widgets: projectWidgets(t),
        alerts: [],
        chats: [],
        prompt: t.prompt,
        built: false,
      }
      saveProject(p)
      saveMine(t.id, { name: p.name, projectId: p.id, built: true })
      router.push(projectHref(p))
      return
    }
    saveMine(t.id, { name: name.trim(), built: false })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-140">
        <DialogHeader>
          <DialogTitle>Make it yours</DialogTitle>
          <DialogDescription>Connect what this template reads. Spark swaps the sample for your data and builds your dashboard. Connecting is free and needs no account.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-5">
          <Field>
            <Label htmlFor="template-name">Name</Label>
            <Input id="template-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={36} />
          </Field>
          <div className="grid gap-2">
            <p className="type-key">It reads</p>
            <ul className="rounded-lg border bg-card">
              {rows.map((r) => (
                <SlotRow key={r.slot.as} slot={r.slot} feed={r.feed} from={r.from} busy={connecting === r.feed.id} onConnect={(from) => connectNow(r.feed, from)} />
              ))}
            </ul>
            <p className="type-label">Each source&apos;s own permission step is skipped in this demo. Nothing is sent anywhere.</p>
          </div>
          {out && <OutOfCredits />}
        </div>
        <DialogFooter className="sm:items-center sm:justify-between">
          <p className="type-label" aria-live="polite">
            {left > 0 ? `Connect ${left === 1 ? "one more source" : `${left} sources`} to build it.` : visitor ? "Ready. Building it uses 1 free try." : "Ready. Building it uses 1 credit."}
          </p>
          <Button disabled={!ready || out || building} onClick={build}>
            {building && <Spinner />}
            {building ? "Building…" : "Build my dashboard"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
