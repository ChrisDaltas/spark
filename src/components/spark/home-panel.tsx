"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Bot, Braces, ChevronDown, Database, KeyRound, LayoutGrid, Play, Terminal } from "lucide-react"
import { cn } from "cn"
import { useDemo } from "@/components/spark/demo-provider"
import { connectIcons } from "@/components/spark/connect-kinds"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import { meterStatus } from "@/components/ui/meter"
import { examples, coverSrc } from "@/lib/spark-examples"
import { apiKeys, connectKinds, madeWithSpark, personalConnections } from "@/lib/workspace"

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

/** One row: an icon or thumbnail, a name, and something on the right (a status, or an action). */
function Row({ href, lead, name, end, action }: { href: string; lead: React.ReactNode; name: React.ReactNode; end?: React.ReactNode; action?: string }) {
  return (
    <li>
      <Link href={href} className="group flex h-10 items-center gap-3 rounded-md px-2 hover:bg-accent">
        <span className="flex size-6 shrink-0 items-center justify-center">{lead}</span>
        <span className="min-w-0 flex-1 truncate type-body-sm">{name}</span>
        {end && <span className="shrink-0 type-label">{end}</span>}
        {action && (
          <span className="shrink-0 rounded-md border border-input px-2 py-0.5 text-[length:var(--text-label)] font-medium group-hover:border-foreground">
            {action}
          </span>
        )}
      </Link>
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

function MadeWith() {
  return (
    <Section title="Made with Spark">
      <li className="grid grid-cols-2 gap-x-2 gap-y-3 px-2 pt-1 pb-2">
        {madeWithSpark.map((m) => (
          <Link key={m.title} href={`/spark/${m.slug}`} className="group grid gap-1.5">
            <span className="relative block aspect-video overflow-hidden rounded-md border border-edge bg-muted">
              <Image src={m.thumb} alt="" fill sizes="150px" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              <span aria-hidden className="absolute inset-0 m-auto flex size-7 items-center justify-center rounded-full bg-background">
                <Play className="size-3 translate-x-px fill-foreground" />
              </span>
              <span className="absolute right-1.5 bottom-1.5 bg-foreground px-1 py-0.5 text-[length:var(--text-label)] leading-none text-background tabular-nums">
                {m.length}
              </span>
            </span>
            <span className="grid">
              <span className="line-clamp-2 type-body-sm font-medium group-hover:underline group-hover:underline-offset-[3px]">{m.title}</span>
              <span className="truncate type-label">{m.by}</span>
            </span>
          </Link>
        ))}
      </li>
    </Section>
  )
}

function Personal() {
  const { preset } = useDemo()
  const visitor = preset.mode === "anonymous"
  // Nothing done yet: a visitor or a brand-new account has no connections to show.
  const empty = visitor || preset.id.startsWith("new-")
  const connectHref = visitor ? "/signup?plan=free" : "/spark/connections"
  if (empty)
    return (
      <>
        <Section title="Try it">
          {examples.slice(0, 4).map((e) => (
            <Row
              key={e.slug}
              href={`/spark/${e.slug}`}
              lead={
                <span className="relative block size-6 overflow-hidden rounded-xs bg-muted">
                  <Image src={coverSrc(e.slug)} alt="" fill sizes="24px" className="object-cover" />
                </span>
              }
              name={e.title}
              end={`${e.fileCount.toLocaleString("en-US")} files`}
            />
          ))}
          <MoreLink href="/spark/explore">All sample data</MoreLink>
        </Section>
        <Section title="Connect your own">
          {connectKinds.slice(0, 4).map((k) => {
            const Icon = connectIcons[k.id]
            return <Row key={k.id} href={connectHref} lead={<Icon className="size-4" />} name={k.label} action={visitor ? "Sign up" : "Connect"} />
          })}
        </Section>
        <MadeWith />
      </>
    )
  return (
    <>
      <Section title="Connections">
        {personalConnections.map((c) => {
          const Icon = connectIcons[c.kind]
          return <Row key={c.name} href="/spark/connections" lead={<Icon className="size-4" />} name={c.name} end={c.items} action={c.items ? undefined : "Connect"} />
        })}
        <MoreLink href="/spark/connections">Show more</MoreLink>
      </Section>
      <MadeWith />
      <Section title="Sample data" defaultOpen={false}>
        {examples.slice(0, 4).map((e) => (
          <Row key={e.slug} href={`/spark/${e.slug}`} lead={<LayoutGrid className="size-4" />} name={e.title} end={`${e.fileCount.toLocaleString("en-US")} files`} />
        ))}
        <MoreLink href="/spark/explore">All sample data</MoreLink>
      </Section>
    </>
  )
}

function Developer() {
  const { preset, used, total } = useDemo()
  const visitor = preset.mode === "anonymous"
  const go = visitor ? "/signup?plan=free" : "/spark/api"
  const pct = total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0
  const fill = { ok: "bg-success", warning: "bg-warning", exhausted: "bg-destructive" }[meterStatus(used, total)]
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
          <Row href={go} lead={<KeyRound className="size-4" />} name="Create a key" action="Sign up" />
        ) : (
          apiKeys.map((k) => <Row key={k.last4} href={go} lead={<KeyRound className="size-4" />} name={`${k.name} ···${k.last4}`} end={`Used ${k.lastUsed.toLowerCase()}`} />)
        )}
      </Section>
      <Section title="Agents and tools">
        <Row href={go} lead={<Bot className="size-4" />} name="Plugin for Claude Code, Codex" action="Install" />
        <Row href={go} lead={<Bot className="size-4" />} name="MCP server" end="Personal" />
        <Row href={go} lead={<Terminal className="size-4" />} name="CLI" action="Install" />
      </Section>
      <Section title="Storage">
        <Row href={visitor ? go : "/spark/connections"} lead={<Database className="size-4" />} name="Amazon S3" end={visitor ? undefined : "Turbine service"} action={visitor ? "Sign up" : undefined} />
        <Row href={visitor ? go : "/spark/connections"} lead={<Database className="size-4" />} name="S3-compatible API" action={visitor ? "Sign up" : "Set up"} />
      </Section>
    </>
  )
}

/** The panel itself: Personal / Developer tabs over the sections. */
export function HomePanel() {
  const [tab, setTab] = React.useState("personal")
  return (
    <div className="px-3 pt-4 pb-10">
      <Segmented value={tab} onValueChange={setTab} aria-label="Show" className="mx-2 grid grid-cols-2">
        <SegmentedItem value="personal" className="h-8">Personal</SegmentedItem>
        <SegmentedItem value="developer" className="h-8">Developer</SegmentedItem>
      </Segmented>
      <div className="mt-2">{tab === "personal" ? <Personal /> : <Developer />}</div>
    </div>
  )
}
