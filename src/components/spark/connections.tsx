"use client"

import * as React from "react"
import Link from "next/link"
import { Check, Plus, Search } from "lucide-react"
import { useDemo } from "@/components/spark/demo-provider"
import { PageSection, PageShell } from "@/components/spark/page-shell"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Chip, ChipGroup } from "@/components/ui/chip"
import { Input } from "@/components/ui/input"
import { connections, type Connection } from "@/lib/workspace"

const groups: { id: Connection["group"]; title: string; description: string }[] = [
  { id: "storage", title: "Files and storage", description: "How files get into Spark today: upload, the S3 API, or a copy with the CLI." },
  { id: "apps", title: "Apps", description: "Keep folders in sync from the tools your files already live in." },
  { id: "web", title: "Public web", description: "Build a source from something public: a channel or a site." },
]

/**
 * A connection as the kit's connector card: a two-letter logo tile, the name and one action in the
 * top row (+ to connect, Manage once connected), then what it does and its state across the card's
 * full width, so the description isn't squeezed into the gap between logo and button.
 */
function ConnectionCard({ c, visitor, onConnect }: { c: Connection; visitor: boolean; onConnect: (c: Connection) => void }) {
  const connected = !visitor && c.connected
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)_auto] grid-rows-[auto_1fr] items-center gap-x-3 gap-y-3 rounded-lg border bg-card p-4">
      <span aria-hidden className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-muted type-label font-medium text-foreground shadow-control">
        {c.mark}
      </span>
      <p className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
        <span className="type-heading-sm">{c.name}</span>
        {c.concept && <Badge variant="outline">Concept</Badge>}
      </p>
      {connected ? (
        <Button variant="outline" size="sm" onClick={() => onConnect(c)}>
          Manage
        </Button>
      ) : visitor ? (
        <Button asChild variant="outline" size="icon-sm">
          <Link href="/signup?plan=free" aria-label={`Connect ${c.name}`}>
            <Plus />
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="icon-sm" aria-label={`Connect ${c.name}`} onClick={() => onConnect(c)}>
          <Plus />
        </Button>
      )}
      <div className="col-span-3 grid h-full content-between gap-2">
        <p className="type-body-sm text-pretty text-muted-foreground">{c.blurb}</p>
        {connected ? (
          <span className="inline-flex items-center gap-1.5 type-label">
            <Check className="size-3.5 shrink-0 text-success" strokeWidth={2} />
            <span>
              <span className="text-foreground">Connected</span> · feeds {c.connected}
            </span>
          </span>
        ) : (
          <span className="type-label">{c.concept ? "Not in the docs yet" : "Available on every plan"}</span>
        )}
      </div>
    </li>
  )
}

/**
 * Connections: where files come in from. Storage ways are what Graphon's docs describe today;
 * app and web connectors are marked Concept, to check with engineering.
 */
export function Connections() {
  const { preset } = useDemo()
  const visitor = preset.mode === "anonymous"
  const [filter, setFilter] = React.useState("All")
  const [query, setQuery] = React.useState("")
  const q = query.trim().toLowerCase()
  const [picked, setPicked] = React.useState<Connection | null>(null)
  const notice = React.useRef<HTMLDivElement>(null)

  const show = (c: Connection) =>
    (!q || `${c.name} ${c.blurb}`.toLowerCase().includes(q)) &&
    (filter === "All" || (filter === "Connected" ? !visitor && !!c.connected : groups.find((g) => g.title === filter)?.id === c.group))
  const count = (f: string) => connections.filter((c) => (f === "Connected" ? !visitor && !!c.connected : groups.find((g) => g.title === f)?.id === c.group)).length

  function connect(c: Connection) {
    setPicked(c)
    requestAnimationFrame(() => notice.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }))
  }

  return (
    <PageShell
      title="Connections"
      lede="Bring files in from where they already live. Each connection feeds a data source and keeps it indexed as files change."
    >
      <div ref={notice} className="grid gap-4 empty:hidden">
        {visitor && (
          <Alert variant="info">
            <AlertTitle>Connections need a free account</AlertTitle>
            <AlertDescription>
              <p>Your files are kept in your workspace, so connecting one starts with signing up. No card needed.</p>
            </AlertDescription>
          </Alert>
        )}
        {picked && (
          <Alert variant="info">
            <AlertTitle>{picked.name}: {picked.concept ? "a concept" : "not wired up in this demo"}</AlertTitle>
            <AlertDescription>
              <p>
                {picked.concept
                  ? "Graphon's docs don't describe this connector yet. It's here to show where it would sit; it's on the list of questions for engineering."
                  : picked.id === "s3"
                    ? "Copy a bucket with the CLI: graphon objects sync --from s3://your-bucket. It streams each file through your machine."
                    : picked.id === "upload"
                      ? "Uploads start on Data sources."
                      : "Use the endpoint and keys on the API page with any S3 tool."}
              </p>
            </AlertDescription>
          </Alert>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <ChipGroup value={filter} onValueChange={setFilter} aria-label="Filter connections" className="min-w-0 max-w-full">
          <Chip value="All" count={connections.length}>All</Chip>
          {!visitor && <Chip value="Connected" count={count("Connected")}>Connected</Chip>}
          {groups.map((g) => (
            <Chip key={g.id} value={g.title} count={count(g.title)}>
              {g.title}
            </Chip>
          ))}
        </ChipGroup>
        <div className="relative w-full sm:w-60">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search connections" aria-label="Search connections" className="h-9 pl-9 text-sm [&::-webkit-search-cancel-button]:appearance-none" />
        </div>
      </div>

      {q && groups.every((g) => !connections.some((c) => c.group === g.id && show(c))) && (
        <p className="py-8 text-center type-body-sm text-muted-foreground">No connection matches “{query}”.</p>
      )}

      <div className="@container grid grid-cols-1 gap-4">
        {groups.map((g) => {
          const items = connections.filter((c) => c.group === g.id && show(c))
          if (items.length === 0) return null
          return (
            <PageSection key={g.id} bare title={g.title} description={g.description}>
              <ul className="grid grid-cols-1 gap-4 @xl:grid-cols-2 @4xl:grid-cols-3">
                {items.map((c) => (
                  <ConnectionCard key={c.id} c={c} visitor={visitor} onConnect={connect} />
                ))}
              </ul>
            </PageSection>
          )
        })}
      </div>
    </PageShell>
  )
}
