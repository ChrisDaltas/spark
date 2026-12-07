import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { EmailPreview } from "@/components/email/email-preview"
import { emailMeta } from "@/components/email/emails"

export const metadata: Metadata = { title: "Emails" }

export function generateStaticParams() {
  return emailMeta.map((e) => ({ id: e.id }))
}

async function Preview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const email = emailMeta.find((e) => e.id === id)
  if (!email) notFound()
  return <EmailPreview email={email} />
}

export default function EmailPage({ params }: PageProps<"/emails/[id]">) {
  return (
    <Suspense fallback={<div className="flex-1" />}>
      <Preview params={params} />
    </Suspense>
  )
}
