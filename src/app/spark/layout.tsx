import type { Metadata } from "next"
import { AppBar } from "@/components/spark/app-bar"
import { DemoMenu, DemoProvider } from "@/components/spark/demo-provider"
import { GetCreditsDialog } from "@/components/spark/get-credits-dialog"
import { UsageBanner } from "@/components/spark/usage-banner"

export const metadata: Metadata = {
  title: { default: "Spark", template: "%s · Spark concept" },
  description: "Try Graphon without signing up: open a community example and ask it something.",
}

// The app shell. Product UI: sans headings only, no display type in here.
export default function SparkLayout({ children }: LayoutProps<"/spark">) {
  return (
    <DemoProvider>
      <div className="flex min-h-screen flex-1 flex-col">
        <AppBar />
        <UsageBanner />
        {children}
      </div>
      <GetCreditsDialog />
      <DemoMenu />
    </DemoProvider>
  )
}
