import type { Metadata } from "next"
import { WidgetLibrary } from "@/components/spark/widget-library"

export const metadata: Metadata = { title: "Widgets" }

export default function WidgetsPage() {
  return <WidgetLibrary />
}
