import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ExampleWorkspace } from "@/components/spark/example-workspace"
import { examples, getExample } from "@/lib/spark-examples"

export const metadata: Metadata = { title: "Example" }

export function generateStaticParams() {
  return examples.map((e) => ({ slug: e.slug }))
}

async function Workspace({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const example = getExample(slug)
  if (!example) notFound()
  return <ExampleWorkspace example={example} />
}

export default function ExamplePage({ params }: PageProps<"/spark/[slug]">) {
  return (
    <Suspense fallback={<div className="flex-1" />}>
      <Workspace params={params} />
    </Suspense>
  )
}
