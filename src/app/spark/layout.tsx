import type { Metadata } from "next"
import { DemoMenu, DemoProvider } from "@/components/spark/demo-provider"
import { GetCreditsDialog } from "@/components/spark/get-credits-dialog"
import { MobileBar, SideNav } from "@/components/spark/side-nav"
import { UsageBanner } from "@/components/spark/usage-banner"

export const metadata: Metadata = {
  title: { default: "Spark", template: "%s · Spark concept" },
  description: "Try Graphon without signing up: open a community example and ask it something.",
}

// The app shell: the side nav on the left (a drawer on phones), then the page. Pages with a
// conversation add their own right-hand pane. Product UI: sans headings only, no display type.
export default function SparkLayout({ children }: LayoutProps<"/spark">) {
  return (
    <DemoProvider>
      <div className="flex min-h-dvh flex-1">
        <SideNav />
        <div className="flex min-w-0 flex-1 flex-col">
          <MobileBar />
          <UsageBanner />
          {children}
        </div>
      </div>
      <GetCreditsDialog />
      <DemoMenu />
    </DemoProvider>
  )
}
