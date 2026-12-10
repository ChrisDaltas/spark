import type { Metadata } from "next"
import { DsNav, DsSurface } from "@/components/design-system/ds-nav"
import { Toaster } from "@/components/ui/sonner"

export const metadata: Metadata = {
  title: { default: "Design system", template: "%s · Spark design system" },
  description: "Spark's design system: brand, colors, typography, components and page templates.",
}

// The design system has its own navigation: brand, foundations, components, page templates.
// Every page under it is built from the same kit (src/components/design-system/kit.tsx).
export default function DesignSystemLayout({ children }: LayoutProps<"/design-system">) {
  return (
    <>
      <DsSurface />
      <div className="flex min-h-dvh flex-1 flex-col md:flex-row">
        <DsNav />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
      <Toaster />
    </>
  )
}
