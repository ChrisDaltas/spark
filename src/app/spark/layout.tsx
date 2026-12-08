import type { Metadata } from "next"
import { DemoMenu, DemoProvider } from "@/components/spark/demo-provider"
import { GetCreditsDialog } from "@/components/spark/get-credits-dialog"
import { MobileBar, SideNav } from "@/components/spark/side-nav"
import { UsageBanner } from "@/components/spark/usage-banner"

export const metadata: Metadata = {
  title: { default: "Spark", template: "%s · Spark concept" },
  description: "Try Graphon without signing up: open a community example and ask it something.",
}

// The app shell: the side nav on the left (a drawer on phones), then the page. From 1024 up the
// page column is exactly one screen tall: the usage banner on top, the page below it scrolling on
// its own. Pages with a conversation split that into two columns that each scroll (the
// conversation, and the right pane), so the pane always fits under the banner.
// Product UI: sans headings only, no display type.
export default function SparkLayout({ children }: LayoutProps<"/spark">) {
  return (
    <DemoProvider>
      <div className="flex min-h-dvh flex-1">
        <SideNav />
        <div className="flex min-w-0 flex-1 flex-col lg:h-dvh">
          <MobileBar />
          <UsageBanner />
          <div className="flex flex-1 flex-col lg:min-h-0 lg:overflow-y-auto">{children}</div>
        </div>
      </div>
      <GetCreditsDialog />
      <DemoMenu />
    </DemoProvider>
  )
}
