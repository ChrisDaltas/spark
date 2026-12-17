import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "cn"
import { SparkLockup } from "@/components/brand/spark-logo"
import { ToolSurface } from "@/components/spark/appearance"
import { ThemeToggle } from "@/components/spark/theme-toggle"
import { EmailViewer } from "@/components/email/email-viewer"
import { emailMeta, FROM, type EmailGroup, type EmailMeta } from "@/components/email/emails"
import { Button } from "@/components/ui/button"

const groups: EmailGroup[] = ["Usage, every 20%", "Receipts", "Billing", "Team"]

const rules = [
  "Opens with “thanks for trying Spark by Graphon” (“using” once they pay).",
  "Shows credits used and left at the top, as numbers and a bar.",
  "One button to go try something (or, from 80%, to top up), plus at most one text link.",
  "Three community examples, each with what it cost to make, and one line that puts the reader's balance next to those costs.",
  "A feedback line: reply, or one click to a short form.",
  "Says why you got it and what you can turn off. 80%, 100%, receipts and price changes can't be turned off.",
  "A billing notice is the exception: no meter and no examples. The date, the price before and after, what stays the same, and one way to pay less.",
]

// Who gets which email. Members of a team are only emailed when they are stopped.
const audience: [string, string, string, string][] = [
  ["20, 40, 60% used", "Owner (can turn off)", "Admins (can turn off)", "No"],
  ["80% used", "Owner", "Admins, with usage by member", "No"],
  ["100% · out of credits", "Owner", "Admins", "Only if they try to ask, once"],
  ["Receipts", "Owner", "All admins", "No"],
  ["Price change, 30 days ahead", "Owner", "All admins", "No"],
]

/** The email previews: a list on the left, the email as sent on the right, the rules underneath. */
export function EmailPreview({ email }: { email: EmailMeta }) {
  return (
    <div className="flex min-h-screen flex-1 flex-col">
      {/* The emails are Spark's, so the pages that show them wear Spark's look too (Dec 17, 2026). */}
      <ToolSurface />
      <header className="sticky top-0 z-40 border-b bg-background">
        <div className="flex h-14 items-center gap-4 px-4 sm:px-6">
          <Link href="/" aria-label="Concept index" className="flex shrink-0 items-center">
            <SparkLockup className="text-[length:var(--text-cta)]" markClassName="text-brand" />
          </Link>
          <span className="type-label">Spark emails · concept</span>
          <nav className="ml-auto flex items-center gap-5">
            <Link href="/emails/inbox" className="text-sm hover:underline">
              In an inbox
            </Link>
            <Link href="/notes" className="text-sm hover:underline">
              Notes
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <div className="grid flex-1 grid-cols-[minmax(0,1fr)] lg:grid-cols-[300px_minmax(0,1fr)]">
        <nav aria-label="Emails" className="order-2 border-t lg:order-1 lg:border-t-0 lg:border-r">
          <div className="lg:sticky lg:top-14 lg:max-h-[calc(100vh-3.5rem)] lg:overflow-y-auto">
            {groups.map((g) => (
              <div key={g} className="border-b px-5 pt-4 pb-3">
                <h2 className="type-key">{g}</h2>
                <ul className="mt-2">
                  {emailMeta
                    .filter((e) => e.group === g)
                    .map((e) => (
                      <li key={e.id}>
                        <Link
                          href={`/emails/${e.id}`}
                          aria-current={e.id === email.id ? "page" : undefined}
                          className={cn(
                            "-mx-2 grid gap-0.5 border-l-2 border-transparent px-2 py-2 hover:bg-accent",
                            e.id === email.id && "border-foreground bg-accent"
                          )}
                        >
                          <span className="type-body-sm font-medium">{e.name}</span>
                          <span className="truncate type-label">{e.subject}</span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
            <div className="px-5 pt-4 pb-6">
              <h2 className="type-key">Every email</h2>
              <ol className="mt-2 grid gap-2">
                {rules.map((r, i) => (
                  <li key={r} className="grid grid-cols-[20px_1fr] type-body-sm text-muted-foreground">
                    <span className="type-label">{i + 1}</span>
                    {r}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </nav>

        <main className="order-1 min-w-0 px-4 pt-6 pb-16 sm:px-8 lg:order-2">
          <div className="mx-auto grid max-w-doc grid-cols-[minmax(0,1fr)] gap-6">
            <dl className="grid grid-cols-[72px_1fr] gap-x-4 gap-y-1.5 border-t pt-4">
              <dt className="type-label pt-0.5">From</dt>
              <dd className="type-body-sm">{FROM}</dd>
              <dt className="type-label pt-0.5">To</dt>
              <dd className="type-body-sm">{email.to}</dd>
              <dt className="type-label pt-1.5">Subject</dt>
              <dd className="type-heading-md">{email.subject}</dd>
              <dt className="type-label pt-0.5">Preview</dt>
              <dd className="type-body-sm text-muted-foreground">{email.preheader}</dd>
              <dt className="type-label pt-0.5">Sent</dt>
              <dd className="type-body-sm text-muted-foreground">{email.when}</dd>
            </dl>
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href={email.app}>
                  Open the app in this state <ArrowUpRight strokeWidth={1.5} className="translate-y-px" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="sm">
                <a href={`/emails/${email.id}/html`} target="_blank" rel="noreferrer">
                  Raw HTML <ArrowUpRight strokeWidth={1.5} className="translate-y-px" />
                </a>
              </Button>
            </div>
            <EmailViewer id={email.id} subject={email.subject} />

            <section aria-labelledby="who" className="mt-6">
              <h2 id="who" className="type-heading-lg">Who gets what</h2>
              <p className="mt-2 max-w-150 type-body-sm text-muted-foreground">
                On a team, admins hear about usage and members are only emailed when they are stopped, with a line saying the
                admins already know.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-140 text-left">
                  <thead>
                    <tr className="border-b">
                      {["Email", "Personal", "Team admins", "Team members"].map((h) => (
                        <th key={h} className="py-2 pr-4 type-key">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {audience.map((row) => (
                      <tr key={row[0]} className="border-b">
                        {row.map((c, i) => (
                          <td key={i} className={cn("py-2.5 pr-4 type-body-sm", i === 0 ? "font-medium" : "text-muted-foreground")}>
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
