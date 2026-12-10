import type { Metadata } from "next"
import { PricingPage } from "@/components/pricing/pricing-page"

export const metadata: Metadata = {
  title: "Pricing",
  description: "Graphon plans, credits and top-ups on introductory pricing. Start free, then pay as your workspace grows.",
}

// The pricing page on introductory pricing (proposed). /pricing/list is the same page at list prices.
export default function Page() {
  return <PricingPage intro />
}
