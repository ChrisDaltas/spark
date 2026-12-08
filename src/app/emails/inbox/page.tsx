import type { Metadata } from "next"
import Link from "next/link"
import { Logo } from "@/components/brand/logo"
import { emailMeta } from "@/components/email/emails"
import { Inbox, type SparkMeta } from "@/components/email/inbox"

export const metadata: Metadata = { title: "In the inbox" }

export default function InboxPage() {
  const meta: SparkMeta = Object.fromEntries(emailMeta.map((e) => [e.id, { subject: e.subject, preheader: e.preheader }]))
  return (
    <div className="flex min-h-screen flex-1 flex-col">
      <header className="sticky top-0 z-40 border-b border-foreground bg-background">
        <div className="flex h-14 items-center gap-4 px-4 sm:px-6">
          <Link href="/" aria-label="Concept index" className="shrink-0">
            <Logo />
          </Link>
          <span className="type-label hidden sm:inline">Spark emails · concept</span>
          <nav className="ml-auto flex items-center gap-5">
            <Link href="/emails" className="text-sm underline-offset-[3px] hover:underline">
              Each email
            </Link>
            <Link href="/notes" className="text-sm underline-offset-[3px] hover:underline">
              Notes
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-[1440px] flex-1 gap-6 px-3 pt-8 pb-16 sm:px-8">
        <div className="grid gap-2 px-2 sm:px-0">
          <h1 className="type-heading-xl">In a customer&apos;s inbox</h1>
          <p className="max-w-[640px] type-body-sm text-muted-foreground">
            The Spark emails as sent, among ordinary mail, in a Gmail-style inbox. Maya runs out of credits on Dec 22 and tops up; Sam
            is on her team. Open any message to read it.
          </p>
        </div>
        <Inbox meta={meta} />
      </main>
    </div>
  )
}
