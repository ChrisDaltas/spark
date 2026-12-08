"use client"

import * as React from "react"
import Link from "next/link"
import { useDemo } from "@/components/spark/demo-provider"
import { Button } from "@/components/ui/button"

/**
 * The frame for the app's own pages (Billing, Data sources, Connections, API): a label line, a
 * `type-heading-xl` title, an optional lede and actions, then settings sections. Max 1040 wide.
 */
export function PageShell({ title, lede, actions, children }: {
  title: string
  lede?: React.ReactNode
  actions?: React.ReactNode
  children: React.ReactNode
}) {
  const { preset } = useDemo()
  const visitor = preset.mode === "anonymous"
  return (
    <main className="mx-auto w-full max-w-[1040px] flex-1 px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 pb-10">
        <div className="grid max-w-[640px] gap-2">
          <p className="type-label">{visitor ? "Spark · no account yet" : "Maya Ortiz’s workspace"}</p>
          <h1 className="type-heading-xl">{title}</h1>
          {lede && <p className="type-body text-muted-foreground">{lede}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </header>
      {children}
    </main>
  )
}

/** A settings section: a 1px ink rule, a 240px label column beside the content from 1024 up. */
export function PageSection({ title, description, children, id }: {
  title: string
  description?: React.ReactNode
  children: React.ReactNode
  id?: string
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="grid gap-5 border-t border-foreground pt-6 pb-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8">
      <div className="grid content-start gap-1.5">
        <h2 id={id ? `${id}-title` : undefined} className="type-heading-md">
          {title}
        </h2>
        {description && <p className="type-body-sm text-muted-foreground">{description}</p>}
      </div>
      <div className="grid min-w-0 content-start gap-6">{children}</div>
    </section>
  )
}

/** Key / value rows under an ink rule. */
export function Facts({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="border-t border-foreground">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[120px_minmax(0,1fr)] gap-4 border-b py-2.5 sm:grid-cols-[160px_minmax(0,1fr)]">
          <dt className="type-key pt-0.5">{k}</dt>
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
      <p className="type-body text-muted-foreground">{children}</p>
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild>
          <Link href="/signup?plan=free">Sign up free</Link>
        </Button>
        <Button variant="ghost" onClick={() => setPreset("p80")}>
          Show a signed-in account
        </Button>
      </div>
    </PageSection>
  )
}
