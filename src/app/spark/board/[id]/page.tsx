import { Suspense } from "react"
import type { Metadata } from "next"
import { ProjectPage } from "@/components/spark/project/page"

// A dashboard's id is made in the browser, so there is no list of pages to prerender: the page
// renders per request, and the side nav (which reads the URL) is allowed to wait for it.
export const instant = false

export const metadata: Metadata = { title: "Dashboard" }

async function Board({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ProjectPage kind="board" id={id} tab="dashboard" />
}

/** A combined dashboard's Dashboard page. Dashboards are kept in the browser in the concept, so the page is read there. */
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="flex-1" />}>
      <Board params={params} />
    </Suspense>
  )
}
