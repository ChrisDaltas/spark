import type { Metadata } from "next"
import { Billing } from "@/components/spark/billing"

export const metadata: Metadata = { title: "Billing and plan" }

export default function BillingPage() {
  return <Billing />
}
