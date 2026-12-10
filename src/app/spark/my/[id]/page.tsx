import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ConnectedWorkspace } from "@/components/spark/connected-workspace"
import { ProjectPage } from "@/components/spark/project/page"
import { getSource, isReady, sources } from "@/lib/workspace"

export const metadata: Metadata = { title: "Your data" }

export function generateStaticParams() {
  return sources.filter(isReady).map((s) => ({ id: s.id }))
}

async function Project({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const source = getSource(id)
  if (!source || !isReady(source)) notFound()
  // A source with numbers of its own is a project: its dashboard is the landing page.
  if (source.dashboard) return <ProjectPage kind="source" id={id} tab="dashboard" />
  return <ConnectedWorkspace id={id} />
}

/** A connected source's own page: its project's dashboard, or (a photo library, a sample-backed app) the place you prompt it. */
export default function ConnectedPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="flex-1" />}>
      <Project params={params} />
    </Suspense>
  )
}
