import type { Metadata } from "next"
import { DsNav, DsSurface } from "@/components/design-system/ds-nav"

export const metadata: Metadata = {
  title: { default: "Brand", template: "%s · Spark brand" },
  description: "The Spark brand: the story, the logo, and the brand in use.",
}

// Brand is its own section beside the design system: what Spark means and how it shows up.
// It shares the reference shell and page kit (src/components/design-system) and has its own navigation.
export default function BrandLayout({ children }: LayoutProps<"/brand">) {
  return (
    <>
      <DsSurface />
      <div className="flex min-h-dvh flex-1 flex-col md:flex-row">
        <DsNav section="brand" />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </>
  )
}
