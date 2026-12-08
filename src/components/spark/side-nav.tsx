"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Compass, CreditCard, House, Menu, MessageSquare, Plus, Tag } from "lucide-react"
import { cn } from "cn"
import { Logo } from "@/components/brand/logo"
import { CreditBar } from "@/components/spark/credit-bar"
import { useDemo } from "@/components/spark/demo-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { getPlan } from "@/lib/plans"
import { getExample } from "@/lib/spark-examples"

/** Conversations a signed-in workspace has open (scripted). */
const recent = ["bakery-line", "deal-room", "wind-farm", "customer-calls"]

function NavItem({ href, icon: Icon, children, count, onNavigate }: {
  href: string
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
  children: React.ReactNode
  count?: number
  onNavigate?: () => void
}) {
  const path = usePathname()
  const active = href === "/spark" ? path === "/spark" : path.startsWith(href.split("?")[0])
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex h-9 items-center gap-3 border-l-2 border-transparent px-3 type-ui hover:bg-accent",
        active && "border-foreground bg-accent"
      )}
    >
      <Icon className="size-4 shrink-0" strokeWidth={1.5} />
      <span className="flex-1 truncate">{children}</span>
      {count !== undefined && <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">{count}</span>}
    </Link>
  )
}

function AccountMenu() {
  const { planId } = useDemo()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex w-full cursor-pointer items-center gap-3 px-3 py-2 text-left hover:bg-accent">
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground text-xs font-medium text-background">
          MO
        </span>
        <span className="grid min-w-0 flex-1">
          <span className="truncate type-ui">Maya Ortiz</span>
          <span className="truncate label-mono">{getPlan(planId).name} plan</span>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" side="top" className="min-w-[220px]">
        <DropdownMenuLabel>maya@example.com</DropdownMenuLabel>
        <DropdownMenuItem asChild>
          <Link href="/spark/billing">Billing and plan</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/spark/feedback">Give feedback</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/emails/inbox">See the emails</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Everything in the side nav; the same list fills the phone drawer. */
function NavContent({ onNavigate }: { onNavigate?: () => void }) {
  const { preset } = useDemo()
  const visitor = preset.mode === "anonymous"
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center gap-3 px-4">
        <Link href="/spark" aria-label="Spark home" onClick={onNavigate} className="flex items-center gap-3">
          <Logo />
          <Badge variant="outline">Spark</Badge>
        </Link>
      </div>
      <div className="px-3 pt-2 pb-4">
        <Button asChild variant="outline" className="w-full justify-start">
          <Link href="/spark" onClick={onNavigate}>
            <Plus strokeWidth={1.5} /> New question
          </Link>
        </Button>
      </div>
      <nav aria-label="Spark" className="grid gap-0.5 px-3">
        <NavItem href="/spark" icon={House} onNavigate={onNavigate}>Home</NavItem>
        <NavItem href="/spark/explore" icon={Compass} onNavigate={onNavigate}>Explore</NavItem>
        <NavItem href="/pricing" icon={Tag} onNavigate={onNavigate}>Pricing</NavItem>
        {!visitor && <NavItem href="/spark/billing" icon={CreditCard} onNavigate={onNavigate}>Billing</NavItem>}
      </nav>

      <div className="mt-6 min-h-0 flex-1 overflow-y-auto px-3">
        <p className="px-3 pb-2 key-mono">Recent</p>
        {visitor ? (
          <p className="px-3 type-body-sm text-muted-foreground">
            Your questions show up here once you have an account.
          </p>
        ) : (
          <ul className="grid gap-0.5">
            {recent.map((slug) => {
              const e = getExample(slug)!
              return (
                <li key={slug}>
                  <NavItem href={`/spark/${slug}`} icon={MessageSquare} onNavigate={onNavigate}>
                    {e.title}
                  </NavItem>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <div className="grid shrink-0 gap-3 border-t border-foreground px-3 pt-3 pb-4">
        <CreditBar layout="block" />
        {visitor ? (
          <div className="grid gap-2 px-1">
            <Button asChild>
              <Link href="/signup?plan=free">Sign up free</Link>
            </Button>
            <p className="label-mono">
              No card needed ·{" "}
              <Link href="/signup" className="underline underline-offset-[3px] hover:text-foreground">
                Sign in
              </Link>
            </p>
          </div>
        ) : (
          <AccountMenu />
        )}
        <p className="px-1 label-mono">Concept · not an official Graphon page</p>
      </div>
    </div>
  )
}

/** Wide screens: the nav sits on the left, full height. */
export function SideNav() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 border-r border-foreground bg-background lg:block">
      <NavContent />
    </aside>
  )
}

/** Narrow screens: a top bar with the menu (the same nav, in a drawer) and the credit bar. */
export function MobileBar() {
  const [open, setOpen] = React.useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-foreground bg-background lg:hidden">
      <div className="flex h-14 items-center gap-2 px-3 sm:px-5">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger aria-label="Menu" className="inline-flex size-9 cursor-pointer items-center justify-center hover:bg-accent">
            <Menu className="size-5" strokeWidth={1.5} />
          </SheetTrigger>
          <SheetContent side="left" className="w-[280px] p-0 sm:max-w-[280px]">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <NavContent onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <Link href="/spark" aria-label="Spark home" className="shrink-0">
          <Logo />
        </Link>
        <div className="ml-auto">
          <CreditBar />
        </div>
      </div>
    </header>
  )
}
