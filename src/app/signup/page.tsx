import { Suspense } from "react"
import type { Metadata } from "next"
import { ToolSurface } from "@/components/spark/appearance"
import { SignupFlow } from "@/components/spark/signup-flow"
import type { BillingInterval, PlanId } from "@/lib/plans"

export const metadata: Metadata = { title: "Sign up for Spark" }

const PLAN_IDS: PlanId[] = ["free", "personal", "team", "business"]

type SearchParams = PageProps<"/signup">["searchParams"]

/** Reads the plan, interval and offer picked on /pricing. Streams in, so the shell can prerender. */
async function Flow({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams
  const plan = PLAN_IDS.find((id) => id === sp.plan)
  const billing: BillingInterval = sp.billing === "yearly" ? "yearly" : "monthly"
  const signIn = sp.mode === "signin"
  // /pricing on introductory pricing sends `offer=intro`, so the price picked there is the price shown here.
  const intro = sp.offer === "intro"
  return <SignupFlow key={signIn ? "in" : "up"} initialPlan={plan} initialBilling={billing} signIn={signIn} intro={intro} />
}

// Sign-up wears Spark's tool surface (and the person's Light / Dark setting): it's the first
// screen of the product, not a marketing page.
export default function SignupPage({ searchParams }: PageProps<"/signup">) {
  return (
    <>
      <ToolSurface />
      <Suspense fallback={<div className="glow min-h-dvh bg-background" />}>
        <Flow searchParams={searchParams} />
      </Suspense>
    </>
  )
}
