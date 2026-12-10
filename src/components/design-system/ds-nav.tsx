"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Menu } from "lucide-react"
import { cn } from "cn"
import { SparkLogo } from "@/components/brand/spark-logo"
import { ToolSurface, useTheme, type Theme } from "@/components/spark/appearance"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { dsNav } from "./nav-data"

/**
 * Spark's design system wears the tool surface, like the product. The one page that documents
 * the marketing look (`/design-system/paper`) stays on paper.
 */
export function DsSurface() {
  const path = usePathname()
  return path.startsWith("/design-system/paper") ? null : <ToolSurface />
}

function Links({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname()
  const [theme, setTheme] = useTheme()
  return (
    <div className="flex min-h-full flex-col">
      <div className="flex h-14 shrink-0 items-center gap-2.5 px-[22px]">
        <Link href="/design-system" onClick={onNavigate} aria-label="Spark design system, overview" className="shrink-0">
          <SparkLogo />
        </Link>
        <span className="type-label leading-none">Design system</span>
      </div>
      <nav aria-label="Design system" className="grid gap-5 px-3 pt-2 pb-6">
        {dsNav.map((group) => (
          <div key={group.title} className="grid gap-0.5">
            <p className="px-2.5 pb-1 type-label">{group.title}</p>
            {group.items.map((item) => {
              const active = path === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-8 items-center rounded-md px-2.5 type-ui font-normal hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
                    active && "bg-accent font-medium"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>
      <div className="mt-auto grid gap-3 border-t px-[22px] py-4">
        <Segmented value={theme} onValueChange={(v) => setTheme(v as Theme)} aria-label="Appearance" className="grid grid-cols-3">
          <SegmentedItem value="light" className="h-[30px] px-0 text-[13px]">Light</SegmentedItem>
          <SegmentedItem value="dark" className="h-[30px] px-0 text-[13px]">Dark</SegmentedItem>
          <SegmentedItem value="system" className="h-[30px] px-0 text-[13px]">Auto</SegmentedItem>
        </Segmented>
        <Link href="/spark" className="flex items-center gap-1.5 type-label underline-offset-[3px] hover:text-foreground hover:underline">
          Open Spark <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </div>
  )
}

/** The design system's own navigation: a fixed column from 900px, a drawer under it. */
export function DsNav() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 overflow-y-auto border-r bg-sidebar md:block">
        <Links />
      </aside>
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background px-4 md:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger aria-label="Open the design system menu" className="-ml-1.5 inline-flex size-9 cursor-pointer items-center justify-center rounded-md hover:bg-accent">
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-[280px] overflow-y-auto bg-sidebar p-0 sm:max-w-[280px]">
            <SheetTitle className="sr-only">Design system</SheetTitle>
            <Links onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <SparkLogo />
        <span className="type-label leading-none">Design system</span>
      </header>
    </>
  )
}
