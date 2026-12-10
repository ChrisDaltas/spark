"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Bot, Braces, ChevronDown, Database, KeyRound, LayoutGrid, Terminal } from "lucide-react"
import { cn } from "cn"
import { useDemo } from "@/components/spark/demo-provider"
import { ConnectDialog, type ConnectTarget } from "@/components/spark/connect-dialog"
import { connectIcons } from "@/components/spark/connect-kinds"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import { meterStatus } from "@/components/ui/meter"
import { examples, coverSrc } from "@/lib/spark-examples"
import { apiKeys, connectKinds, personalConnections } from "@/lib/workspace"

// The home's right panel, after Claude Code's side panel (decided Dec 9, 2026): collapsible
// sections of compact rows, an icon, a name, and a status or action on the right. Two tabs:
// Personal (your photos, videos and health data) and Developer (keys, agents, storage, usage).

/** A section with a title that folds it, like Claude Code's "Environment ⌄". */
function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen)
  return (
    <section className="border-b py-3 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex h-8 w-full cursor-pointer items-center gap-1.5 px-2 text-left type-ui font-medium"
      >
        {title}
        <ChevronDown className={cn("size-4 transition-transform", !open && "-rotate-90")} />
      </button>
      {open && <ul className="mt-1 grid">{children}</ul>}
    </section>
  )
}

/**
 * One row: an icon or thumbnail, a name, and something on the right (a status, or an action).
 * A row with `onClick` is a button (it opens the connect dialog); otherwise it's a link.
 */
function Row({ href, onClick, lead, name, end, action }: { href?: string; onClick?: () => void; lead: React.ReactNode; name: React.ReactNode; end?: React.ReactNode; action?: string }) {
  const cls = "group flex h-10 w-full cursor-pointer items-center gap-3 rounded-md px-2 text-left hover:bg-accent"
  const inner = (
    <>
      <span className="flex size-6 shrink-0 items-center justify-center">{lead}</span>
      <span className="min-w-0 flex-1 truncate type-body-sm">{name}</span>
      {end && <span className="shrink-0 type-label">{end}</span>}
      {action && (
        <span className="shrink-0 rounded-md border border-input px-2 py-0.5 text-[length:var(--text-label)] font-medium group-hover:border-foreground">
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
      ) : (
        <Link href={href ?? "#"} className={cls}>
          {inner}
        </Link>
      )}
    </li>
  )
}

const MoreLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <li>
    <Link href={href} className="flex h-9 items-center px-2 type-label underline-offset-[3px] hover:text-foreground hover:underline">
      {children}
    </Link>
  </li>
)

type Open = (t: ConnectTarget) => void

function Personal({ open }: { open: Open }) {
  const { preset } = useDemo()
  // Nothing done yet: a visitor or a brand-new account has no connections to show.
  const empty = preset.mode === "anonymous" || preset.id.startsWith("new-")
  const whatFor = (kind: string) => connectKinds.find((k) => k.id === kind)?.what ?? ""
  const samples = (lead: (slug: string) => React.ReactNode) => (
    <>
      {examples.slice(0, 4).map((e) => (
        <Row key={e.slug} href={`/spark/${e.slug}`} lead={lead(e.slug)} name={e.title} end={`${e.fileCount.toLocaleString("en-US")} files`} />
      ))}
      <MoreLink href="/spark/explore">All sample data</MoreLink>
    </>
  )
  if (empty)
    return (
      <>
        <Section title="Sample data">
          {samples((slug) => (
            <span className="relative block size-6 overflow-hidden rounded-xs bg-muted">
              <Image src={coverSrc(slug)} alt="" fill sizes="24px" className="object-cover" />
            </span>
          ))}
        </Section>
        <Section title="Connect your own">
          {connectKinds.map((k) => {
            const Icon = connectIcons[k.id]
            return <Row key={k.id} onClick={() => open({ title: k.title, what: k.what })} lead={<Icon className="size-4" />} name={k.label} action="Connect" />
          })}
        </Section>
      </>
    )
  return (
    <>
      <Section title="Connections">
        {personalConnections.map((c) => {
          const Icon = connectIcons[c.kind]
          return c.items ? (
            <Row key={c.name} href="/spark/connections" lead={<Icon className="size-4" />} name={c.name} end={c.items} />
          ) : (
            <Row key={c.name} onClick={() => open({ title: `Connect ${c.name}`, what: whatFor(c.kind) })} lead={<Icon className="size-4" />} name={c.name} action="Connect" />
          )
        })}
        <MoreLink href="/spark/connections">Show more</MoreLink>
      </Section>
      <Section title="Sample data" defaultOpen={false}>
        {samples(() => <LayoutGrid className="size-4" />)}
      </Section>
    </>
  )
}

function Developer({ open }: { open: Open }) {
  const { preset, planId, used, total } = useDemo()
  const visitor = preset.mode === "anonymous"
  const pct = total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0
  const fill = { ok: "bg-success", warning: "bg-warning", exhausted: "bg-destructive" }[meterStatus(used, total)]
  // A visitor's buttons keep their own verbs and open the dialog; a member's rows go to the page.
  const tool = (t: ConnectTarget) => (visitor ? { onClick: () => open({ ...t, dev: true, href: "/spark/api" }) } : { href: "/spark/api" })
  const mcpLocked = visitor || planId === "free"
  return (
    <>
      <Section title="Usage">
        <Row
          href={visitor ? "/pricing" : "/spark/billing"}
          lead={<Braces className="size-4" />}
          name={visitor ? "Free questions" : "Credits"}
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
          apiKeys.map((k) => <Row key={k.last4} href="/spark/api" lead={<KeyRound className="size-4" />} name={`${k.name} ···${k.last4}`} end={`Used ${k.lastUsed.toLowerCase()}`} />)
        )}
      </Section>
      <Section title="Agents and tools">
        <Row {...tool({ title: "Install the plugin", what: "One install for Claude Code, Codex and Cursor: the MCP server, the CLI and Graphon skills." })} lead={<Bot className="size-4" />} name="Plugin for Claude Code, Codex" action="Install" />
        {mcpLocked ? (
          <Row
            onClick={() => open({ title: "Connect the MCP server", what: "One remote server for any MCP client, so your coding agent can search your data.", dev: true, locked: true, note: "The MCP server starts on Personal, $25 a month. The plugin and the CLI are on Free." })}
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
  return (
    <div className="px-3 pt-4 pb-10">
      <Segmented value={tab} onValueChange={setTab} aria-label="Show" className="mx-2 grid grid-cols-2">
        <SegmentedItem value="personal" className="h-8">Personal</SegmentedItem>
        <SegmentedItem value="developer" className="h-8">Developer</SegmentedItem>
      </Segmented>
      <div className="mt-2">{tab === "personal" ? <Personal open={setTarget} /> : <Developer open={setTarget} />}</div>
      <ConnectDialog target={target} onClose={() => setTarget(null)} />
    </div>
  )
}
