import type { Metadata } from "next"
import { ApiAccess } from "@/components/spark/api-access"

export const metadata: Metadata = { title: "API" }

export default function ApiPage() {
  return <ApiAccess />
}
