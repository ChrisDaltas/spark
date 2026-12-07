import type { Metadata } from "next"
import { EmailPreview } from "@/components/email/email-preview"
import { emailMeta } from "@/components/email/emails"

export const metadata: Metadata = { title: "Emails" }

export default function EmailsPage() {
  return <EmailPreview email={emailMeta[0]} />
}
