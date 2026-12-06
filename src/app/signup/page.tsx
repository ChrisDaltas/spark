import { Suspense } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { planPricing } from "@/components/plan-card"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { plans, usd, type BillingInterval } from "@/lib/plans"

export const metadata: Metadata = { title: "Sign up (placeholder)" }

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

/** Reads the plan and interval from the URL. Streams in, so the rest of the page can prerender. */
async function Picked({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams
  const plan = plans.find((p) => p.id === sp.plan && p.monthly !== null) ?? plans[0]
  const interval: BillingInterval = sp.billing === "yearly" ? "yearly" : "monthly"
  const pricing = planPricing(plan, interval)
  return (
    <>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="type-heading-lg">{plan.name}</span>
        <span className="type-body-sm text-muted-foreground">
          {usd(pricing.price ?? 0)} {pricing.period}
          {plan.monthly ? `, billed ${interval}` : ""}
        </span>
      </p>
      <p className="mt-2 type-body-sm text-muted-foreground">
        {plan.creditsLabel} · {plan.storage} · {plan.users}
      </p>
    </>
  )
}

// A stand-in, not a designed screen. It exists to show that the plan chosen on /pricing
// arrives at sign-up. No account is created and nothing is collected.
export default function SignupPlaceholder({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="flex flex-1 flex-col">
      <SiteNav />
      <main className="wrap flex-1 pt-16 pb-24">
        <Badge variant="outline">Placeholder · sign-up is not built yet</Badge>
        <h1 className="mt-5 type-display-xl">Your choice came with you.</h1>
        <p className="mt-6 max-w-[620px] type-body-lg opacity-85">
          On graphon.ai today, every pricing button opens the app with no memory of what you picked. In this concept the
          plan and billing interval travel into sign-up and checkout.
        </p>

        <Card variant="plain" className="mt-12 min-h-[132px] max-w-[520px] gap-0 px-6 py-6">
          <p className="key-mono">You picked</p>
          <Suspense fallback={<p className="mt-3 type-body-sm text-muted-foreground">Reading your choice…</p>}>
            <Picked searchParams={searchParams} />
          </Suspense>
        </Card>

        <Button asChild variant="outline" className="mt-8">
          <Link href="/pricing">
            <ArrowLeft strokeWidth={1.5} /> Back to pricing
          </Link>
        </Button>
      </main>
      <SiteFooter />
    </div>
  )
}
