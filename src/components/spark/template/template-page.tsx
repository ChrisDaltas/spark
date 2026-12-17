"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, Check } from "lucide-react"
import { cn } from "cn"
import { SparkMark } from "@/components/brand/spark-logo"
import { MakeYours, connectedFrom } from "@/components/spark/template/make-yours"
import { TemplateIcon, TemplateTile } from "@/components/spark/template/tiles"
import { Button } from "@/components/ui/button"
import { IconTile } from "@/components/ui/icon-tile"
import { Spinner } from "@/components/ui/spinner"
import { useConnected } from "@/lib/connected"
import { projectHref, useProjects } from "@/lib/projects"
import { removeMine, saveMine, useTemplateStore, type Mine } from "@/lib/template-store"
import { getFeed, groupOf, type Template } from "@/lib/templates"
import { SparkWidgets } from "@/spark-widgets/provider"

const list = (names: string[]) => (names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`)
const lower = (s: string) => s.toLowerCase()

/** The moment between "Build my dashboard" and the dashboard: what Spark is doing, once. */
function Building({ template: t, mine, onDone }: { template: Template; mine: Mine; onDone: () => void }) {
  const steps = [`Swapping the sample for your ${lower(list(t.slots.map((s) => s.as)))}`, t.steps[1] ?? "Working it out", "Drawing your dashboard"]
  const [done, setDone] = React.useState(0)
  React.useEffect(() => {
    const id = window.setTimeout(() => (done >= steps.length ? onDone() : setDone((n) => n + 1)), done >= steps.length ? 250 : 750)
    return () => window.clearTimeout(id)
  }, [done, steps.length, onDone])
  return (
    <div className="mx-auto grid w-full max-w-120 flex-1 content-center justify-items-center gap-6 px-5 py-16 text-center">
      <SparkMark thinking className="size-8 text-brand" />
      <div className="grid gap-2">
        <h1 className="type-heading-lg">Building {mine.name}</h1>
        <p className="type-body-sm text-muted-foreground">“{t.prompt}”</p>
      </div>
      <ol className="grid w-full max-w-80 gap-2 text-left" aria-live="polite">
        {steps.map((s, i) => (
          <li key={s} className={cn("flex items-center gap-2.5 type-body-sm", i > done && "text-muted-foreground")}>
            <span className="inline-flex size-4 shrink-0 items-center justify-center">
              {i < done ? <Check className="size-4 text-success" /> : i === done ? <Spinner /> : <span className="size-1.5 rounded-full bg-border" />}
            </span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  )
}

/**
 * A template's page (decided Dec 10, 2026). Before: the finished dashboard on sample data, with
 * what it reads and how it works, and one action, "Use this template", as in template galleries
 * (a preview first, one button to make it yours). After, for a template that doesn't become a
 * project: the same dashboard, named by you, with your sources in place of the sample.
 */
export function TemplatePage({ template: t }: { template: Template }) {
  const store = useTemplateStore()
  const connected = useConnected()
  const projects = useProjects()
  const [open, setOpen] = React.useState(false)
  const mine = store?.mine[t.id]
  const built = React.useCallback(() => mine && saveMine(t.id, { ...mine, built: true }), [mine, t.id])

  if (!store || !connected || !projects) return <div className="flex-1" />

  const group = groupOf(t)
  const project = mine?.projectId ? projects[mine.projectId] : undefined
  // Made yours here, on this page (a template that became a project lives at the project instead).
  const yours = !!mine && !mine.projectId
  if (yours && mine && !mine.built) return <Building template={t} mine={mine} onDone={built} />

  const slots = t.slots.flatMap((slot) => {
    const feed = getFeed(slot.feed)
    return feed ? [{ slot, feed, from: yours ? connectedFrom(feed, connected, store.feeds) : undefined }] : []
  })
  const reads = lower(list(t.slots.map((s) => s.as)))

  return (
    // Templates lay their widgets out in rows of four, so the page is as wide as a four-column grid
    // (4 × 196 + 3 × 16 = 832, plus the 32px gutters): no empty fifth column, and the header's button
    // ends where the widgets do.
    <div className="flex flex-1 flex-col">
      <header className="border-b">
        <div className="mx-auto grid w-full max-w-224 gap-5 px-5 pt-6 pb-6 sm:px-8">
          <Link href="/spark" className="inline-flex items-center gap-1.5 justify-self-start type-label transition-colors hover:text-foreground">
            <ArrowLeft aria-hidden className="size-3.5" /> Templates
          </Link>
          <div className="flex flex-wrap items-start gap-x-4 gap-y-4">
            <IconTile hue={t.hue} size="lg">
              <TemplateIcon name={t.icon} />
            </IconTile>
            <div className="grid min-w-0 flex-1 basis-80 gap-1">
              <p className="type-label">{yours ? `Yours · from the ${group.name} template “${t.title}”` : `${group.name} template · sample data`}</p>
              <h1 className="type-heading-lg">{yours && mine ? mine.name : t.title}</h1>
              <p className="max-w-160 type-body-sm text-pretty text-muted-foreground">{t.what}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {yours ? (
                <Button variant="outline" onClick={() => removeMine(t.id)}>
                  Back to the sample
                </Button>
              ) : project ? (
                <Button asChild>
                  <Link href={projectHref(project)}>Open your dashboard</Link>
                </Button>
              ) : (
                <Button onClick={() => setOpen(true)}>Use this template</Button>
              )}
            </div>
          </div>
          <ul aria-label={yours ? "Your sources" : "Sample data it is built on"} className="flex flex-wrap gap-2">
            {slots.map(({ slot, feed, from }) => (
              <li key={slot.as} className="inline-flex h-8 max-w-full items-center gap-2 rounded-md border bg-card pr-3 pl-1 type-label">
                <IconTile hue={feed.hue} size="sm">
                  <TemplateIcon name={feed.icon} />
                </IconTile>
                <span className="font-medium text-foreground">{slot.as}</span>
                <span className="truncate">{from ?? slot.sample}</span>
                {from && <Check aria-label="Connected" className="size-3.5 shrink-0 text-success" />}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-224 flex-1 grid-cols-[minmax(0,1fr)] content-start gap-12 px-5 pt-8 pb-16 sm:px-8">
        <section aria-labelledby="found-title" className="grid gap-4">
          <div className="grid gap-0.5">
            <h2 id="found-title" className="type-heading-md">
              {yours ? "Your dashboard" : "What it finds"}
            </h2>
            <p className="type-body-sm text-muted-foreground">
              {yours ? `Built from “${t.prompt}”` : project ? `You made this yours as ${project.name}. This is still the sample.` : `On sample data. Make it yours and Spark draws this from your ${reads}.`}
            </p>
          </div>
          <div className="widget-shelf">
            <SparkWidgets fallback={<div className="h-dvh" />}>
              <div className="widget-grid">
                {t.tiles.map((tile, i) => (
                  <TemplateTile key={i} tile={tile} index={i} />
                ))}
              </div>
            </SparkWidgets>
          </div>
          {yours && <p className="type-label">A concept: the figures stay scripted in this demo. With your sources connected, Spark fills every widget from your own data.</p>}
        </section>

        <section aria-labelledby="how-title" className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
          <div className="grid content-start gap-4">
            <h2 id="how-title" className="type-heading-md">
              How it works
            </h2>
            <figure className="grid gap-1.5 rounded-lg bg-muted p-4">
              <figcaption className="type-key">The prompt behind it</figcaption>
              <blockquote className="type-body">“{t.prompt}”</blockquote>
            </figure>
            <ol className="grid gap-2.5">
              {t.steps.map((s, i) => (
                <li key={s} className="flex items-baseline gap-3 type-body-sm">
                  <span className="w-4 shrink-0 type-label tabular-nums">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          {!yours && (
            <div className="grid content-start gap-4 rounded-lg border bg-card p-5">
              <div className="grid gap-1">
                <h2 className="type-heading-sm">Make it yours</h2>
                <p className="type-body-sm text-muted-foreground">
                  Connect your {reads} and Spark swaps the sample for your data, then builds this dashboard from it. Free, no account.
                </p>
              </div>
              <ul className="grid gap-2.5">
                {slots.map(({ slot, feed }) => (
                  <li key={slot.as} className="flex items-center gap-3">
                    <IconTile hue={feed.hue} size="sm">
                      <TemplateIcon name={feed.icon} />
                    </IconTile>
                    <span className="grid min-w-0">
                      <span className="truncate type-body-sm font-medium">{slot.as}</span>
                      <span className="truncate type-label">From {list(feed.from.slice(0, 3))}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div>
                {project ? (
                  <Button asChild variant="outline">
                    <Link href={projectHref(project)}>Open your dashboard</Link>
                  </Button>
                ) : (
                  <Button onClick={() => setOpen(true)}>Use this template</Button>
                )}
              </div>
            </div>
          )}
        </section>
      </main>
      <MakeYours template={t} open={open} onOpenChange={setOpen} />
    </div>
  )
}
