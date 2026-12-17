import type { Metadata } from "next";
import { ToolSurface } from "@/components/spark/appearance";
import { DemoMenu, DemoProvider } from "@/components/spark/demo-provider";
import { GetCreditsDialog } from "@/components/spark/get-credits-dialog";
import { ShellProvider } from "@/components/spark/shell";
import { SideNav, TopBar } from "@/components/spark/side-nav";
import { UsageBanner } from "@/components/spark/usage-banner";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: { default: "Spark", template: "%s · Spark concept" },
  description:
    "Try Spark without signing up: pick a sample dataset and see what it can do.",
};

// The app shell: the side nav on the left (New Spark, projects, pinned, recent Sparks, workspace;
// collapsible to a rail and resizable from 1100, always the rail from 640, a drawer on phones), then the page column: the top bar (pricing, credits, sign-up), the usage
// banner, the page. From 1100 up the page column is exactly one screen tall: bars on top, the page below
// scrolling on its own. Pages with a conversation split that into two columns that each scroll (the
// conversation, and the right pane), so the pane always fits under the banner.
// Product UI: sans headings only, no display type. Spark is a tool, so it wears the tool surface
// (the shell around a white canvas, Inter Display, orange brand) and the person's Light / Dark / System setting; see appearance.tsx.
export default function SparkLayout({ children }: LayoutProps<"/spark">) {
  return (
    <DemoProvider>
      <ToolSurface />
      <ShellProvider>
        <div className="flex min-h-dvh flex-1">
          <SideNav />
          {/* From 1100 up the page is a canvas: a white card inset 12px in the shell (the GrowAI kit's frame). */}
          <div
            data-shell-page
            className="flex min-w-0 flex-1 flex-col lg:h-dvh lg:py-3 lg:pr-3"
          >
            <div className="flex flex-1 flex-col bg-card lg:min-h-0 lg:overflow-hidden lg:rounded-xl lg:border lg:shadow-canvas">
              <TopBar />
              <UsageBanner />
              <div className="flex flex-1 flex-col lg:min-h-0 lg:overflow-y-auto">
                {children}
              </div>
            </div>
          </div>
        </div>
      </ShellProvider>
      <GetCreditsDialog />
      <Toaster />
      <DemoMenu />
    </DemoProvider>
  );
}
