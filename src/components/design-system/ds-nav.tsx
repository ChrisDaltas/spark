"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight, Menu } from "lucide-react"
import { cn } from "cn"
import { SparkLogo } from "@/components/brand/spark-logo"
import { ToolSurface, useTheme, type Theme } from "@/components/spark/appearance"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { sections, type SectionId } from "./nav-data"

/**
 * Spark's design system and brand sections wear the tool surface, like the product. The one page
 * that documents the marketing look (`/design-system/paper`) stays on paper.
 */
export function DsSurface() {
  const path = usePathname()
  return path.startsWith("/design-system/paper") ? null : <ToolSurface />
}

function Links({ section, onNavigate }: { section: SectionId; onNavigate?: () => void }) {
  const path = usePathname()
  const here = sections[section]
  const [theme, setTheme] = useTheme()
  return (
    <div className="flex min-h-full flex-col">
      <div className="flex h-14 shrink-0 items-center gap-2.5 px-5.5">
        <Link href={here.home} onClick={onNavigate} aria-label={`Spark ${here.name.toLowerCase()}, first page`} className="shrink-0">
          <SparkLogo />
        </Link>
        <span className="type-label leading-none">{here.name}</span>
      </div>
      <nav aria-label={here.name} className="grid gap-5 px-3 pt-2 pb-6">
        {here.nav.map((group) => (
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
      <div className="mt-auto grid gap-3 border-t px-5.5 py-4">
        <Segmented value={theme} onValueChange={(v) => setTheme(v as Theme)} aria-label="Appearance" className="grid grid-cols-3">
          <SegmentedItem value="light" className="h-7.5 px-0 text-[length:var(--text-caption)]">Light</SegmentedItem>
          <SegmentedItem value="dark" className="h-7.5 px-0 text-[length:var(--text-caption)]">Dark</SegmentedItem>
          <SegmentedItem value="system" className="h-7.5 px-0 text-[length:var(--text-caption)]">Auto</SegmentedItem>
        </Segmented>
        <div className="grid gap-2">
          {[
            { href: "/", label: "Cover page", icon: ArrowLeft, lead: true },
            { href: here.other.href, label: here.other.label, icon: ArrowRight },
            { href: "/spark", label: "Open Spark", icon: ArrowUpRight },
          ].map(({ href, label, icon: Icon, lead }) => (
            <Link key={href} href={href} onClick={onNavigate} className="flex items-center gap-1.5 type-label hover:text-foreground hover:underline">
              {lead && <Icon className="size-3.5 translate-y-px" />}
              {label}
              {!lead && <Icon className="size-3.5 translate-y-px" />}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

/** The navigation for a reference section (design system or brand): a fixed column from 900px, a drawer under it. */
export function DsNav({ section = "design-system" }: { section?: SectionId }) {
  const here = sections[section]
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 overflow-y-auto border-r bg-sidebar md:block">
        <Links section={section} />
      </aside>
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background px-4 md:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger aria-label={`Open the ${here.name.toLowerCase()} menu`} className="-ml-1.5 inline-flex size-9 cursor-pointer items-center justify-center rounded-md hover:bg-accent">
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-70 overflow-y-auto bg-sidebar p-0 sm:max-w-70">
            <SheetTitle className="sr-only">{here.name}</SheetTitle>
            <Links section={section} onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <SparkLogo />
        <span className="type-label leading-none">{here.name}</span>
      </header>
    </>
  )
}
