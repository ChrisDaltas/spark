import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ConnectedWorkspace } from "@/components/spark/connected-workspace"
import { getSource, sources } from "@/lib/workspace"

export const metadata: Metadata = { title: "Your data" }

export function generateStaticParams() {
  return sources.filter((s) => s.sample).map((s) => ({ id: s.id }))
}

async function Workspace({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!getSource(id)?.sample) notFound()
  return <ConnectedWorkspace id={id} />
}

/** A connected source's own page: where you prompt your photo library, your health data, your rides. */
export default function ConnectedPage({ params }: PageProps<"/spark/my/[id]">) {
  return (
    <Suspense fallback={<div className="flex-1" />}>
      <Workspace params={params} />
    </Suspense>
  )
}
