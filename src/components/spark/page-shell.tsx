"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { useDemo } from "@/components/spark/demo-provider"
import { Button } from "@/components/ui/button"

/**
 * The frame for the app's own pages (Billing, Data sources, Connections, API, Widgets), as the
 * GrowAI kit's settings pages: a `type-heading-lg` title with a muted line under it and the page's
 * actions beside it, then sections stacked 16px apart. Max 1040 wide.
 */
export function PageShell({ title, lede, actions, children }: {
  title: string
  lede?: React.ReactNode
  actions?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <main className="mx-auto w-full max-w-260 flex-1 px-5 pt-8 pb-16 sm:px-8 sm:pt-10">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 pb-6">
        <div className="grid max-w-measure gap-1">
          <h1 className="type-heading-lg">{title}</h1>
          {lede && <p className="type-body-sm text-muted-foreground">{lede}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </header>
      <div className="grid min-w-0 grid-cols-1 gap-4">{children}</div>
    </main>
  )
}

/**
 * A settings section, as the kit's section cards ("Current Plan", "Usage Record"): a bordered
 * 16px card with 20px padding, a header (title, a muted line, an optional action on the right),
 * then the content 16px below. `bare` drops the card for a section that holds cards of its own
 * (a grid of connections), so cards never sit three deep.
 */
export function PageSection({ title, description, action, children, id, bare = false, className }: {
  title: string
  description?: React.ReactNode
  /** Top right of the header: the section's one button. */
  action?: React.ReactNode
  children: React.ReactNode
  id?: string
  bare?: boolean
  className?: string
}) {
  const titleId = id ? `${id}-title` : undefined
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn("grid min-w-0 grid-cols-1 content-start gap-4", bare ? "pt-4" : "rounded-xl border bg-card p-4 sm:p-5", className)}
    >
      <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="grid min-w-0 max-w-measure flex-1 gap-1">
          <h2 id={titleId} className={bare ? "type-heading-sm" : "type-heading-md"}>
            {title}
          </h2>
          {description && <p className="type-body-sm text-muted-foreground">{description}</p>}
        </div>
        {action && <div className="flex flex-wrap items-center gap-2">{action}</div>}
      </header>
      <div className="grid min-w-0 grid-cols-1 content-start gap-4">{children}</div>
    </section>
  )
}

/**
 * A card inside a section card (the kit's plan and credits rows): 12px corners on the same
 * hairline, an optional header strip with a divider under it, then the body.
 */
export function Panel({ header, children, className, bodyClassName }: {
  header?: React.ReactNode
  children?: React.ReactNode
  className?: string
  bodyClassName?: string
}) {
  return (
    <div className={cn("min-w-0 overflow-hidden rounded-lg border bg-card", className)}>
      {header && <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-b p-4">{header}</div>}
      {children && <div className={cn("grid gap-4 p-4", bodyClassName)}>{children}</div>}
    </div>
  )
}

/** Key / value rows on hairline dividers: the key muted on the left (above, on phones), the value in ink. */
export function Facts({ rows, className }: { rows: [string, React.ReactNode][]; className?: string }) {
  return (
    <dl className={cn("divide-y", className)}>
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
          <dt className="type-body-sm text-muted-foreground">{k}</dt>
          <dd className="type-body-sm">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** What a visitor sees on a page that needs an account: why, and the way in. */
export function NeedsAccount({ title, children }: { title: string; children: React.ReactNode }) {
  const { setPreset } = useDemo()
  return (
    <PageSection title={title} description="You're trying Spark without an account.">
      <p className="max-w-measure type-body-sm text-muted-foreground">{children}</p>
      <div className="flex flex-wrap items-center gap-2">
        {/* Ink: for visitors the top bar always carries the view's one orange "Sign up free". */}
        <Button asChild>
          <Link href="/signup?plan=free">Sign up free</Link>
        </Button>
        <Button variant="outline" onClick={() => setPreset("p80")}>
          Show a signed-in account
        </Button>
      </div>
    </PageSection>
  )
}
