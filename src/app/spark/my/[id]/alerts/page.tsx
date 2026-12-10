import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProjectPage } from "@/components/spark/project/page"
import { getSource, sources } from "@/lib/workspace"

export const metadata: Metadata = { title: "Alerts" }

export function generateStaticParams() {
  return sources.filter((s) => s.dashboard).map((s) => ({ id: s.id }))
}

async function Project({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!getSource(id)?.dashboard) notFound()
  return <ProjectPage kind="source" id={id} tab="alerts" />
}

/** A source project's Alerts tab. */
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="flex-1" />}>
      <Project params={params} />
    </Suspense>
  )
}
