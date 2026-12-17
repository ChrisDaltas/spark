"use client"

import * as React from "react"
import Link from "next/link"
import { Plug, Upload } from "lucide-react"
import { useDemo } from "@/components/spark/demo-provider"
import { FileMixBar } from "@/components/spark/example-card"
import { NeedsAccount, PageSection, PageShell } from "@/components/spark/page-shell"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Meter } from "@/components/ui/meter"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getPlan } from "@/lib/plans"
import { curated, dataSources, projects } from "@/lib/workspace"

const storageGB = { free: 100, personal: 100, team: 1000, business: 5000 } as Record<string, number>

/**
 * Data sources: where a workspace's files live. Each source is a bucket Graphon stores and indexes
 * (docs: Storage API); a project asks across one of them. Uploading is a concept step here.
 */
export function DataSources() {
  const { preset, planId } = useDemo()
  const [notice, setNotice] = React.useState(false)
  const visitor = preset.mode === "anonymous"
  const plan = getPlan(planId)
  const used = dataSources.reduce((n, d) => n + d.size, 0)

  const actions = (
    <>
      <Button asChild variant="outline">
        <Link href="/spark/connections">
          <Plug /> Connect a source
        </Link>
      </Button>
      {visitor ? (
        <Button asChild>
          <Link href="/signup?plan=free">
            <Upload /> Upload files
          </Link>
        </Button>
      ) : (
        <Button onClick={() => setNotice(true)}>
          <Upload /> Upload files
        </Button>
      )}
    </>
  )

  return (
    <PageShell
      title="Data sources"
      lede="Everything you've connected to Spark. Each source is a set of files, indexed so one question can read all of them at once."
      actions={actions}
    >
      {notice && (
        <Alert variant="info">
          <AlertTitle>Uploading is a concept in this demo</AlertTitle>
          <AlertDescription>
            <p>In the product you would drag files or a folder here. Up to 200 MB a file in one go; larger files upload in parts.</p>
          </AlertDescription>
        </Alert>
      )}

      {visitor ? (
        <NeedsAccount title="Bring your own files">
          Sign up free to keep 100 GB of your own video, audio, PDFs and spreadsheets, and get answers across them the way the sample
          datasets do. No card needed.
        </NeedsAccount>
      ) : (
        <>
          <PageSection title="Storage" description={`${plan.name} includes ${storageGB[plan.id] ?? 100} GB. Graphon's datasets don't count.`}>
            <Meter label="Storage" used={Math.round(used)} total={storageGB[plan.id] ?? 100} unit="GB" />
          </PageSection>

          <PageSection title="Your sources" description="A source stays indexed as files change. A project answers from one source.">
            <div className="overflow-hidden rounded-lg border">
              <Table>
                <TableHeader className="bg-muted [&_tr]:border-border">
                  <TableRow>
                    <TableHead className="pl-4">Source</TableHead>
                    <TableHead className="hidden text-right sm:table-cell">Files</TableHead>
                    <TableHead className="text-right">Size</TableHead>
                    <TableHead className="hidden md:table-cell">From</TableHead>
                    <TableHead className="pr-4 text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dataSources.map((d) => {
                    const project = projects.find((p) => p.source === d.id)
                    return (
                      <TableRow key={d.id}>
                        <TableCell className="py-4 pl-4">
                          <div className="grid min-w-30 gap-1.5">
                            {project ? (
                              <Link href={`/spark/${project.slug}`} className="type-body-sm font-medium hover:underline">
                                {d.name}
                              </Link>
                            ) : (
                              <span className="type-body-sm font-medium">{d.name}</span>
                            )}
                            <FileMixBar mix={d.mix} className="max-w-50" />
                            <span className="type-label">Updated {d.updated}</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden text-right type-body-sm tabular-nums sm:table-cell">{d.files}</TableCell>
                        <TableCell className="text-right type-body-sm tabular-nums">{d.size.toFixed(1)} GB</TableCell>
                        <TableCell className="hidden type-body-sm text-muted-foreground md:table-cell">{d.from}</TableCell>
                        <TableCell className="pr-4 text-right">
                          {d.status.state === "indexed" ? (
                            <Badge variant="success">Indexed</Badge>
                          ) : (
                            <Badge variant="warning"><span className="sr-only sm:not-sr-only">Indexing ·</span> {d.status.pct}%</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          </PageSection>
        </>
      )}

      <PageSection title="From Graphon" description="Public data Graphon curates and keeps indexed. Use it like your own; it uses none of your storage.">
        <ul className="divide-y rounded-lg border">
          {curated.map((c) => (
            <li key={c.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-4 py-3">
              <span className="type-body-sm font-medium">{c.name}</span>
              <span className="type-label">
                {c.documents.toLocaleString("en-US")} documents · {c.source} · {c.license}
              </span>
            </li>
          ))}
        </ul>
      </PageSection>
    </PageShell>
  )
}
