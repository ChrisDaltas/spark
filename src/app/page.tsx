import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Logo } from "@/components/brand/logo"

// Placeholder index while the challenge prompt is pending. Routes fill in as they are built.
const routes = [
  { href: "/design-system", name: "Design system", note: "Tokens and components every screen is built from", ready: true },
  { href: "/spark", name: "Spark · try without signing up", note: "Side nav for asking (Ask, Search, Research, saved, recent), a top bar with pricing and credits, community examples that narrow as you type, and cited answers with a Sources pane", ready: true },
  { href: "/spark/explore", name: "Explore", note: "Every community example, filtered by field", ready: true },
  { href: "/pricing", name: "Pricing", note: "Plans, credits, top-ups and what happens when you run out", ready: true },
  { href: "/spark/billing?demo=heavy", name: "Billing and plan", note: "Plan with usage-based advice, usage history, auto top-up, payment and invoices", ready: true },
  { href: "/spark/data?demo=p80", name: "Data sources", note: "Storage, your sources and their indexing, Graphon's curated datasets", ready: true },
  { href: "/spark/connections?demo=p80", name: "Connections", note: "Where files come in from; app and web connectors marked Concept", ready: true },
  { href: "/spark/api?demo=p80", name: "API", note: "Masked keys, the plugin, MCP server and CLI, endpoints, one credit pool", ready: true },
  { href: "/emails", name: "Emails", note: "Every 20% of usage, receipts, team admin and member, each with community examples", ready: true },
  { href: "/emails/inbox", name: "Emails in an inbox", note: "The same emails among ordinary mail, in a Gmail-style inbox on desktop and phone", ready: true },
  { href: "/notes", name: "Notes", note: "Rationale, references, questions for engineering, build log", ready: true },
]

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="wrap flex h-[60px] items-center">
        <Logo />
      </header>
      <main className="wrap flex-1 pt-16 pb-24">
        <p className="type-label mb-5">Spark · self-serve concept · Dec 2026</p>
        <h1 className="max-w-[900px] type-display-2xl">Spark.</h1>
        <p className="mt-6 max-w-[560px] type-body-lg opacity-85">
          A working concept for Graphon&apos;s self-serve experience: try it, pay for it, and never wonder what happens when the
          credits run out.
        </p>
        <ul className="mt-16 border-t border-foreground">
          {routes.map((r) => {
            const row = (
              <>
                <span className="type-heading-md">{r.name}</span>
                <span className="text-sm text-muted-foreground">{r.note}</span>
                <span className="type-label flex items-center gap-2 justify-self-end">
                  {r.ready ? (
                    <>
                      {r.href} <ArrowRight className="size-3.5" />
                    </>
                  ) : (
                    "next"
                  )}
                </span>
              </>
            )
            const cls = "grid items-baseline gap-x-8 gap-y-1 border-b py-5 md:grid-cols-[320px_1fr_auto]"
            return (
              <li key={r.href}>
                {r.ready ? (
                  <Link href={r.href} className={`${cls} hover:bg-accent/60`}>
                    {row}
                  </Link>
                ) : (
                  <div className={`${cls} opacity-55`}>{row}</div>
                )}
              </li>
            )
          })}
        </ul>
      </main>
      <footer className="border-t border-foreground">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-[13px]">
          <span>graphon · persistent intelligence</span>
          <span className="text-muted-foreground">Concept by Chris Daltas. Not an official Graphon page.</span>
        </div>
      </footer>
    </div>
  )
}
