import type { Metadata } from "next"
import { PricingPage } from "@/components/pricing/pricing-page"

export const metadata: Metadata = {
  title: "Pricing at list prices",
  description: "Graphon plans, credits and top-ups at list prices. Start free, then pay as your workspace grows.",
}

// The pricing page with no offer running: Graphon's published prices, two months free on yearly.
export default function Page() {
  return <PricingPage />
}
