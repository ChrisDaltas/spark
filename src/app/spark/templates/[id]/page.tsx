import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { TemplatePage } from "@/components/spark/template/template-page"
import { getTemplate, templates } from "@/lib/templates"

type Props = { params: Promise<{ id: string }> }

export const metadata: Metadata = { title: "Template" }

export function generateStaticParams() {
  return templates.map((t) => ({ id: t.id }))
}

async function Template({ params }: Props) {
  const { id } = await params
  const template = getTemplate(id)
  if (!template) notFound()
  return <TemplatePage template={template} />
}

/** A template: a finished dashboard on sample data, and the way to make it yours. */
export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<div className="flex-1" />}>
      <Template params={params} />
    </Suspense>
  )
}
