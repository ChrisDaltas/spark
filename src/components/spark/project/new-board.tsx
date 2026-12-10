"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Check } from "lucide-react"
import { cn } from "cn"
import { sourceHues, sourceIcons } from "@/components/spark/connect-sources"
import { useDemo } from "@/components/spark/demo-provider"
import { OutOfCredits } from "@/components/spark/example-workspace"
import { ProjectGlyph } from "@/components/spark/project/glyph"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Composer } from "@/components/ui/composer"
import { IconTile } from "@/components/ui/icon-tile"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { connect, useConnected } from "@/lib/connected"
import { metricsFor } from "@/lib/metrics"
import { boardIdeas, createBoard, matchIdea, projectHref, saveProject, sourceProject, useProjects } from "@/lib/projects"
import { sources, type Source } from "@/lib/workspace"

const CONNECT_MS = 900
const list = (names: string[]) => (names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`)

/** The sources a combined dashboard can pull from: the ones with numbers of their own. */
const pullable = sources.filter((s) => s.dashboard)

function SourceRow({ source, from, picked, busy, onPick, onConnect }: { source: Source; from?: string; picked: boolean; busy: boolean; onPick: (on: boolean) => void; onConnect: (from?: string) => void }) {
  const Icon = sourceIcons[source.kind]
  const [choice, setChoice] = React.useState(source.from?.[0])
  const connected = from !== undefined
  const id = `pull-${source.id}`
  return (
    <li className="flex min-h-14 flex-wrap items-center gap-3 border-b px-4 py-2.5 last:border-b-0">
      <Checkbox id={id} checked={picked} disabled={!connected} onCheckedChange={(v) => onPick(v === true)} aria-label={`Pull from ${source.name}`} />
      <IconTile hue={sourceHues[source.kind]} size="sm">
        <Icon />
      </IconTile>
      <label htmlFor={id} className={cn("grid min-w-0 flex-1", connected && "cursor-pointer")}>
        <span className="truncate type-body-sm font-medium">{source.name}</span>
        <span className="truncate type-label">
          {connected
            ? `${from || source.name} · ${metricsFor([source.id])
                .map((m) => m.name.toLowerCase())
                .join(", ")}`
            : source.what}
        </span>
      </label>
      {connected ? (
        <span className="flex shrink-0 items-center gap-1.5 type-label">
          <Check aria-hidden className="size-3.5 text-success" /> Connected
        </span>
      ) : (
        <span className="flex shrink-0 items-center gap-2">
          {source.from && (
            <Select value={choice} onValueChange={setChoice}>
              <SelectTrigger size="sm" aria-label={`Connect ${source.name} from`} className="min-w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {source.from.map((f) => (
                  <SelectItem key={f} value={f}>
                    {f}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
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
 * New dashboard (decided Dec 10, 2026): one dashboard from several sources, made by saying what
 * you want to see. The prompt sits where the result will appear, with the sources it can pull
 * from as a checklist under it, as in Gemini and Basedash; a source that isn't connected yet
 * connects right in its row (free, no account), so the flow never leaves the page. Three starting
 * prompts show what combining is for. What comes back is a draft: every widget can be resized,
 * moved, removed or added to afterwards.
 */
export function NewBoard() {
  const router = useRouter()
  const demo = useDemo()
  const connected = useConnected()
  const store = useProjects()
  const visitor = demo.preset.mode === "anonymous"
  const [prompt, setPrompt] = React.useState("")
  // Sources the person unticked, so a newly connected one starts ticked.
  const [left, setLeft] = React.useState<string[]>([])
  const [connecting, setConnecting] = React.useState<string | null>(null)
  const [building, setBuilding] = React.useState(false)
  const out = demo.remaining <= 0

  if (connected === null || store === null) return <div className="flex-1" />

  const mine = pullable.filter((s) => connected.some((c) => c.id === s.id))
  const picked = mine.filter((s) => !left.includes(s.id)).map((s) => s.id)
  const idea = matchIdea(prompt)
  const need = idea ? idea.needs.filter((s) => !picked.includes(s)).flatMap((s) => pullable.find((x) => x.id === s) ?? []) : []
  const ready = prompt.trim().length > 0 && picked.length >= 2

  const connectNow = (s: Source, from?: string) => {
    setConnecting(s.id)
    window.setTimeout(() => {
      connect({ id: s.id, from })
      // It gets its own project too; that one is already built, so it opens straight on its dashboard.
      if (!store[s.id]) saveProject(sourceProject(s, from, true))
      setLeft((l) => l.filter((x) => x !== s.id))
      setConnecting(null)
    }, CONNECT_MS)
  }

  const build = () => {
    if (!ready || building || !demo.ask()) return
    setBuilding(true)
    router.push(projectHref(createBoard(prompt, picked)))
  }

  return (
    <main className="mx-auto grid w-full max-w-200 flex-1 content-start gap-10 px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
      <header className="grid gap-2">
        <p className="type-label">New dashboard</p>
        <h1 className="type-heading-lg">What do you want to see?</h1>
        <p className="type-body text-muted-foreground">Say it in your own words. Spark pulls the numbers together from everything you tick below and builds the dashboard.</p>
      </header>

      <section aria-label="Your prompt" className="grid gap-4">
        <Composer
          id="board-prompt"
          label="What do you want to see?"
          value={prompt}
          onValueChange={setPrompt}
          onSubmit={build}
          rows={2}
          disabled={out || building}
          placeholder="I want to see my net calorie intake vs. burn throughout the day"
          cost={out ? undefined : visitor ? "1 free try" : "1 credit"}
          sendLabel="Build dashboard"
        />
        {out && <OutOfCredits />}
        <div className="grid gap-2">
          <p className="type-key">Or start from one of these</p>
          <ul className="grid gap-2 sm:grid-cols-3">
            {boardIdeas.map((b) => (
              <li key={b.id}>
                <button
                  type="button"
                  aria-pressed={prompt === b.prompt}
                  onClick={() => setPrompt(b.prompt)}
                  className="grid h-full w-full cursor-pointer content-start gap-2.5 rounded-lg border bg-card p-3.5 text-left hover:border-edge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-pressed:border-foreground"
                >
                  <ProjectGlyph project={{ icon: b.icon, sources: [], kind: "board" }} size="sm" />
                  <span className="type-body-sm font-medium">{b.prompt}</span>
                  <span className="type-label">{list(b.needs.flatMap((s) => pullable.find((x) => x.id === s)?.name ?? []))}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="pull-title" className="grid gap-3">
        <div className="grid gap-0.5">
          <h2 id="pull-title" className="type-heading-md">
            Pull from
          </h2>
          <p className="type-body-sm text-muted-foreground">
            {picked.length === 0 ? "Connect two or more sources to combine them." : `${picked.length} ticked. Connecting is free and needs no account.`}
          </p>
        </div>
        <ul className="rounded-lg border bg-card">
          {pullable.map((s) => (
            <SourceRow
              key={s.id}
              source={s}
              from={connected.some((c) => c.id === s.id) ? (connected.find((c) => c.id === s.id)?.from ?? "") : undefined}
              picked={picked.includes(s.id)}
              busy={connecting === s.id}
              onPick={(on) => setLeft((l) => (on ? l.filter((x) => x !== s.id) : [...l, s.id]))}
              onConnect={(from) => connectNow(s, from)}
            />
          ))}
        </ul>
        <p className="type-label">Each source&apos;s own permission step is skipped in this demo.</p>
      </section>

      <div className="grid gap-3">
        {need.length > 0 && prompt.trim() && (
          <p className="type-body-sm" aria-live="polite">
            For this one Spark also needs {list(need.map((s) => s.name))}. {picked.length >= 2 ? "You can build without, and add it later." : ""}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg" disabled={!ready || out || building} onClick={build}>
            {building && <Spinner />}
            {building ? "Building…" : "Build dashboard"}
          </Button>
          <p className="type-label">
            {!prompt.trim() ? "Say what you want to see first." : picked.length < 2 ? "Tick at least two sources." : `From ${list(mine.filter((s) => picked.includes(s.id)).map((s) => s.name))}. You can change every widget afterwards.`}
          </p>
        </div>
      </div>
    </main>
  )
}
