import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ExampleWorkspace } from "@/components/spark/example-workspace"
import { examples, getExample } from "@/lib/spark-examples"

export const metadata: Metadata = { title: "Example" }

export function generateStaticParams() {
  return examples.map((e) => ({ slug: e.slug }))
}

async function Workspace({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { slug } = await params
  const example = getExample(slug)
  if (!example) notFound()
  // ?make=n opens straight on one of the sample's things to make, skipping the menu.
  const { make } = await searchParams
  const n = typeof make === "string" ? Number(make) : NaN
  return <ExampleWorkspace example={example} make={Number.isInteger(n) && example.makes?.[n] ? n : undefined} />
}

export default function ExamplePage({ params, searchParams }: PageProps<"/spark/[slug]">) {
  return (
    <Suspense fallback={<div className="flex-1" />}>
      <Workspace params={params} searchParams={searchParams} />
    </Suspense>
  )
}
