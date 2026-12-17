"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Bot, Braces, ChevronDown, Database, Gauge, KeyRound, Plug, Terminal } from "lucide-react"
import { cn } from "cn"
import { useDemo } from "@/components/spark/demo-provider"
import { ConnectDialog, type ConnectTarget } from "@/components/spark/connect-dialog"
import { sourceHues, sourceIcons } from "@/components/spark/connect-sources"
import { SourceDialog } from "@/components/spark/source-dialog"
import { IconTile } from "@/components/ui/icon-tile"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import { meterStatus } from "@/components/ui/meter"
import { getPlan, priceNow, usd } from "@/lib/plans"
import { examples, coverSrc } from "@/lib/spark-examples"
import { useConnected } from "@/lib/connected"
import { apiKeys, connections, dataSources, isReady, sources, type Source } from "@/lib/workspace"

// The home's right panel, after Claude Code's side panel (decided Dec 9, 2026): collapsible
// sections of compact rows, an icon, a name, and a status or action on the right. Two tabs:
// Personal (your photos, videos and health data) and Developer (keys, agents, storage, usage).

/** A section with a title that folds it, like Claude Code's "Environment ⌄". */
function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen)
  return (
    <section className="py-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex h-8 w-full cursor-pointer items-center gap-1.5 rounded-md px-2 text-left type-ui"
      >
        {title}
        <ChevronDown className={cn("size-4 transition-transform", !open && "-rotate-90")} />
      </button>
      {open && <ul className="mt-1 grid grid-cols-1 gap-0.5">{children}</ul>}
    </section>
  )
}

/**
 * One row: an icon or thumbnail, a name, and something on the right (a status, or an action).
 * A row with `onClick` is a button (it opens a connect dialog), one with `href` a link, and one
 * with neither just sits there ("Soon").
 */
function Row({ href, onClick, lead, name, end, action }: { href?: string; onClick?: () => void; lead: React.ReactNode; name: React.ReactNode; end?: React.ReactNode; action?: string }) {
  const cls = "group flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-md px-2 text-left transition-colors hover:bg-accent"
  const inner = (
    <>
      <span className="flex size-6 shrink-0 items-center justify-start">{lead}</span>
      <span className="min-w-0 flex-1 truncate type-body-sm">{name}</span>
      {end && <span className="shrink-0 type-label">{end}</span>}
      {action && (
        <span className="inline-flex h-7 shrink-0 items-center rounded-md border border-edge bg-control px-2.5 type-label font-medium text-foreground shadow-control transition-colors group-hover:bg-accent">
          {action}
        </span>
      )}
    </>
  )
  return (
    <li>
      {onClick ? (
        <button type="button" onClick={onClick} className={cls}>
          {inner}
        </button>
      ) : href ? (
        <Link href={href} className={cls}>
          {inner}
        </Link>
      ) : (
        <div className="flex h-10 items-center gap-2.5 px-2 text-muted-foreground">{inner}</div>
      )}
    </li>
  )
}

const MoreLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <li>
    <Link href={href} className="flex h-9 items-center px-2 type-label transition-colors hover:text-foreground">
      {children}
    </Link>
  </li>
)

function Personal({ connect }: { connect: (s: Source) => void }) {
  const connected = useConnected() ?? []
  return (
    <>
      {/* The sources come first: they are the product. A connected one opens its own page. */}
      <Section title="Your data">
        {sources.map((s) => {
          const Icon = sourceIcons[s.kind]
          const mine = connected.find((c) => c.id === s.id)
          const lead = (
            <IconTile hue={sourceHues[s.kind]} size="sm">
              <Icon />
            </IconTile>
          )
          if (mine) return <Row key={s.id} href={`/spark/my/${s.id}`} lead={lead} name={s.name} end={mine.items ? `${mine.items} items` : "Connected"} />
          if (!isReady(s)) return <Row key={s.id} lead={lead} name={s.name} end="Soon" />
          return <Row key={s.id} onClick={() => connect(s)} lead={lead} name={s.name} action="Connect" />
        })}
        {/* Two or more connected: one dashboard can pull them together. */}
        <MoreLink href="/spark/board/new">Combine them in one dashboard</MoreLink>
      </Section>
      <Section title="Sample data">
        {examples.slice(0, 4).map((e) => (
          <Row
            key={e.slug}
            href={`/spark/${e.slug}`}
            lead={
              <span className="relative block size-6 overflow-hidden rounded-sm bg-muted">
                <Image src={coverSrc(e.slug)} alt="" fill sizes="24px" className="object-cover" />
              </span>
            }
            name={e.title}
            end={`${e.fileCount.toLocaleString("en-US")} files`}
          />
        ))}
        <MoreLink href="/spark/explore">All sample data</MoreLink>
      </Section>
    </>
  )
}

function Developer({ open }: { open: (t: ConnectTarget) => void }) {
  const { preset, planId, used, total } = useDemo()
  const visitor = preset.mode === "anonymous"
  const pct = total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0
  // Brand orange while there is room, then the status colors: yellow from 80%, red at the limit.
  const fill = { ok: "bg-brand", warning: "bg-warning", exhausted: "bg-destructive" }[meterStatus(used, total)]
  // A visitor's buttons keep their own verbs and open the dialog; a member's rows go to the page.
  const tool = (t: ConnectTarget) => (visitor ? { onClick: () => open({ ...t, href: "/spark/api" }) } : { href: "/spark/api" })
  const mcpLocked = visitor || planId === "free"
  const personalNow = priceNow(getPlan("personal"))
  // A new account or a visitor has nothing to count yet.
  const has = !visitor && !preset.id.startsWith("new-")
  return (
    <>
      {/* The developer pages, moved here from the side nav (Dec 9, 2026). */}
      <Section title="Workspace">
        <Row href="/spark/data" lead={<Database className="size-4" />} name="Data sources" end={has ? `${dataSources.length} sources` : undefined} />
        <Row href="/spark/connections" lead={<Plug className="size-4" />} name="Connections" end={has ? `${connections.filter((c) => c.connected).length} connected` : undefined} />
        <Row href="/spark/api" lead={<Braces className="size-4" />} name="API" end={has ? `${apiKeys.length} keys` : undefined} />
      </Section>
      <Section title="Usage">
        <Row
          href={visitor ? "/pricing" : "/spark/billing"}
          lead={<Gauge className="size-4" />}
          name={visitor ? "Free tries" : "Credits"}
          end={
            <span className="flex items-center gap-2 tabular-nums">
              {pct}%
              <span aria-hidden className="relative block h-1.5 w-10 overflow-hidden rounded-full bg-muted">
                <span className={cn("absolute inset-y-0 left-0", fill)} style={{ width: `${pct}%` }} />
              </span>
            </span>
          }
        />
      </Section>
      <Section title="API keys">
        {visitor ? (
          <Row {...tool({ title: "Create an API key", what: "Call Search, Answer and Research from your own code, and write files in over the S3-compatible API." })} lead={<KeyRound className="size-4" />} name="Create a key" action="Create" />
        ) : (
          apiKeys.map((k) => <Row key={k.last4} href="/spark/api" lead={<KeyRound className="size-4" />} name={`${k.name} •••• ${k.last4}`} end={`Used ${k.lastUsed === "Today" ? "today" : k.lastUsed}`} />)
        )}
      </Section>
      <Section title="Agents and tools">
        <Row {...tool({ title: "Install the plugin", what: "One install for Claude Code, Codex and Cursor: the MCP server, the CLI and Graphon skills." })} lead={<Bot className="size-4" />} name="Coding agent plugin" action="Install" />
        {mcpLocked ? (
          <Row
            onClick={() => open({ title: "Connect the MCP server", what: "One remote server for any MCP client, so your coding agent can search your data.", locked: true, note: `The MCP server starts on Personal, ${usd(personalNow.charged)} a month${personalNow.off ? " on introductory pricing" : ""}. The plugin and the CLI are on Free.` })}
            lead={<Bot className="size-4" />}
            name="MCP server"
            end="Personal"
          />
        ) : (
          <Row href="/spark/api" lead={<Bot className="size-4" />} name="MCP server" action="Connect" />
        )}
        <Row {...tool({ title: "Install the CLI", what: "Upload, sync, search and ask from a terminal." })} lead={<Terminal className="size-4" />} name="CLI" action="Install" />
      </Section>
      <Section title="Storage">
        {visitor ? (
          <Row {...tool({ title: "Connect Amazon S3", what: "Copy a bucket in with the CLI. Also R2, GCS and MinIO." })} lead={<Database className="size-4" />} name="Amazon S3" action="Connect" />
        ) : (
          <Row href="/spark/connections" lead={<Database className="size-4" />} name="Amazon S3" end="Turbine service" />
        )}
        <Row {...tool({ title: "Set up the S3-compatible API", what: "Point any S3 tool at your workspace and write files straight in." })} lead={<Database className="size-4" />} name="S3-compatible API" action="Set up" />
      </Section>
    </>
  )
}

/** The panel itself: Personal / Developer tabs over the sections. */
export function HomePanel() {
  const [tab, setTab] = React.useState("personal")
  const [target, setTarget] = React.useState<ConnectTarget | null>(null)
  const [source, setSource] = React.useState<Source | null>(null)
  return (
    // One inset for everything (24px, the top bar's): tabs, section titles, icons, thumbnails and
    // the right-hand actions share the same two edges. The tabs are 36 tall, level with the panel button.
    <div className="px-4 pt-4 pb-10">
      <Segmented value={tab} onValueChange={setTab} aria-label="Show" className="mx-2 grid grid-cols-2">
        <SegmentedItem value="personal" className="px-0">Personal</SegmentedItem>
        <SegmentedItem value="developer" className="px-0">Developer</SegmentedItem>
      </Segmented>
      <div className="mt-2">{tab === "personal" ? <Personal connect={setSource} /> : <Developer open={setTarget} />}</div>
      <ConnectDialog target={target} onClose={() => setTarget(null)} />
      <SourceDialog source={source} onClose={() => setSource(null)} />
    </div>
  )
}
