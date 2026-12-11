import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CoverFooter, CoverNav } from "@/components/cover/cover-nav"
import { ToolSurface } from "@/components/spark/appearance"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { INTRO_NOTICE_DAYS, INTRO_YEARLY_BONUS, introOff, plans, quote, usd, YEARLY_MONTHS_FREE } from "@/lib/plans"

export const metadata: Metadata = {
  title: { absolute: "Pricing rules · Spark concept" },
  description: "How introductory pricing works in the Spark concept: the three rules, every price they produce, how it is shown and what is still open.",
}

// The logic behind introductory pricing, written down for the team. Every number on this page is
// worked out from the three values in src/lib/plans.ts, so the page cannot drift from the product.
const discounted = plans.filter((p) => introOff[p.id] !== undefined)
const offs = discounted.map((p) => introOff[p.id]!)
const list = (xs: (string | number)[]) => `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`

const rules = [
  {
    key: "Rule 1",
    title: "The bigger the plan, the bigger the discount",
    text: `${list(discounted.map((p) => `${p.name} ${introOff[p.id]}%`))}, off the list price.`,
  },
  {
    key: "Rule 2",
    title: `Yearly adds ${INTRO_YEARLY_BONUS} points to each`,
    text: `${list(offs.map((o) => `${o + INTRO_YEARLY_BONUS}%`))}. It replaces "${YEARLY_MONTHS_FREE} months free", which is what yearly saves at list prices (about ${Math.round((YEARLY_MONTHS_FREE / 12) * 100)}%).`,
  },
  {
    key: "Rule 3",
    title: "It can end at any time",
    text: "There is no end date and no countdown. The page says so, in the notice above the plans and in the first question.",
  },
]

const notes = [
  {
    title: "Why the discount grows with the plan",
    text: "A flat discount is worth the most where it is needed least. A rising one makes the next plan up the better deal, which is the move we want people to weigh. At list prices Team is four times Personal. On introductory pricing it is about three and a half.",
  },
  {
    title: "What it leaves alone",
    text: "Free stays free. Enterprise stays a conversation. Top-ups cost the same for everyone, so a top-up never looks cheaper than the plan above it by accident.",
  },
  {
    title: "How it is shown",
    text: 'The list price stays on the card, struck through, with the percent off beside it in a tag. The price you pay is the large number. The yearly toggle says "Extra 20% off". Prices are never colored and nothing counts down.',
  },
  {
    title: "What happens when it ends",
    text: `New sign-ups pay list prices from that day. Someone already subscribed gets an email ${INTRO_NOTICE_DAYS} days before their price changes: the date, the price before and after, and yearly as the way to pay less. It is drawn at /emails/price-change. This is a recommendation, not a policy.`,
  },
  {
    title: "Where it lives in code",
    text: "Three values in src/lib/plans.ts: the percent for each plan, the yearly bonus and the notice period. Every price is worked out from them, and so is this page. One switch beside them turns it off for the app and the emails.",
  },
  {
    title: "Where it shows",
    text: "The pricing page, sign-up, the upgrade dialog, the billing page, invoices and the receipt email. The top-up or upgrade advice uses the same prices, so the point where the next plan pays off comes sooner: about 1,800 credits a month for Team, not 2,150.",
  },
]

const open = [
  "The percentages. 10, 20 and 30 are placeholders.",
  `Does yearly add ${INTRO_YEARLY_BONUS} points, as built, or multiply the discount by 1.2? That reading gives ${list(offs.map((o) => `${Math.round(o * 1.2)}%`))}.`,
  "When it ends, does a subscriber keep their price for a set time?",
  `Is ${quote(discounted[discounted.length - 1], "yearly", true).off}% off a yearly ${discounted[discounted.length - 1].name} plan a price to honor at volume?`,
  "Can Stripe hold a list price and a discount for each plan and interval, so an invoice shows both and ending the offer is one switch?",
]

const sectionTitle = "type-heading-xl"

export default function PricingRulesPage() {
  return (
    <>
      <ToolSurface />
      <div className="flex min-h-dvh flex-1 flex-col">
        <CoverNav />
        <main className="flex-1">
          <section aria-labelledby="rules-title" className="wrap grid gap-8 pt-16 pb-14 lg:pt-24">
            <div className="grid gap-4">
              <p className="flex flex-wrap items-center gap-3 type-label">
                Pricing · The rules <Badge variant="outline">Proposed · discounts TBD</Badge>
              </p>
              <h1 id="rules-title" className="max-w-230 type-statement text-balance">
                Introductory pricing: the bigger the plan, the bigger the discount.
              </h1>
              <p className="max-w-measure type-body-lg text-muted-foreground">
                While it runs, every paid self-serve plan costs less than its list price. The pricing page is built both ways, so the two can be compared side by side.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button asChild size="lg">
                <Link href="/pricing">
                  Pricing, with it on <ArrowRight className="translate-y-px" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/pricing/list">Pricing, at list prices</Link>
              </Button>
            </div>
          </section>

          <section aria-labelledby="three-title" className="border-t bg-card">
            <div className="wrap grid gap-8 py-14">
              <h2 id="three-title" className={sectionTitle}>
                Three rules
              </h2>
              <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-3">
                {rules.map((r) => (
                  <li key={r.key} className="grid content-start gap-2 border-t border-foreground pt-3">
                    <p className="type-key">{r.key}</p>
                    <h3 className="type-heading-md">{r.title}</h3>
                    <p className="type-body-sm text-muted-foreground">{r.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section aria-labelledby="prices-title" className="border-t">
            <div className="wrap grid gap-8 py-14">
              <div className="grid gap-2">
                <h2 id="prices-title" className={sectionTitle}>
                  Every price the rules produce
                </h2>
                <p className="max-w-measure type-body-sm text-muted-foreground">
                  Monthly is what is charged each month. Yearly is what is charged once a year, with the same amount as a monthly figure beside it.
                </p>
              </div>
              <div className="overflow-x-auto">
                <Table className="min-w-180">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Plan</TableHead>
                      <TableHead>List, monthly</TableHead>
                      <TableHead>Introductory, monthly</TableHead>
                      <TableHead>List, yearly</TableHead>
                      <TableHead>Introductory, yearly</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {plans.map((p) => {
                      if (p.monthly === null || p.monthly === 0)
                        return (
                          <TableRow key={p.id}>
                            <TableCell className="font-medium">{p.name}</TableCell>
                            <TableCell colSpan={4} className="text-muted-foreground">
                              {p.monthly === null ? "Contact sales. No discount." : "$0. Stays free."}
                            </TableCell>
                          </TableRow>
                        )
                      const m = quote(p, "monthly", true)
                      const y = quote(p, "yearly", true)
                      const listYear = quote(p, "yearly")
                      return (
                        <TableRow key={p.id}>
                          <TableCell className="font-medium">{p.name}</TableCell>
                          <TableCell className="tabular-nums">{usd(m.list)}</TableCell>
                          <TableCell className="tabular-nums">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="font-medium">{usd(m.charged)}</span>
                              <Badge variant="offer">{m.off}% off</Badge>
                            </span>
                          </TableCell>
                          <TableCell className="tabular-nums">
                            {usd(listYear.charged)} <span className="text-muted-foreground">· {usd(listYear.perMonth)} / mo</span>
                          </TableCell>
                          <TableCell className="tabular-nums">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="font-medium">{usd(y.charged)}</span>
                              <Badge variant="offer">{y.off}% off</Badge>
                              <span className="text-muted-foreground">{usd(y.perMonth)} / mo</span>
                            </span>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>
          </section>

          <section aria-labelledby="notes-title" className="border-t bg-card">
            <div className="wrap grid gap-8 py-14">
              <h2 id="notes-title" className={sectionTitle}>
                The thinking
              </h2>
              <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {notes.map((n) => (
                  <div key={n.title} className="grid content-start gap-2 border-t pt-3">
                    <dt className="type-heading-sm">{n.title}</dt>
                    <dd className="type-body-sm text-muted-foreground">{n.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section aria-labelledby="open-title" className="border-t">
            <div className="wrap grid gap-6 py-14">
              <div className="grid gap-2">
                <h2 id="open-title" className={sectionTitle}>
                  Still open
                </h2>
                <p className="max-w-measure type-body-sm text-muted-foreground">
                  Decisions for the founders and questions for engineering. References for how the discount is drawn are in the{" "}
                  <Link href="/notes" className="text-foreground underline hover:decoration-2">
                    notes
                  </Link>
                  .
                </p>
              </div>
              <ol className="grid max-w-measure gap-3">
                {open.map((q, i) => (
                  <li key={q} className="grid grid-cols-[1.5rem_minmax(0,1fr)] type-body-sm">
                    <span className="text-muted-foreground tabular-nums">{i + 1}</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </main>
        <CoverFooter />
      </div>
    </>
  )
}
