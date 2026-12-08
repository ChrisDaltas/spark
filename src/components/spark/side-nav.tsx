"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { Bookmark, Compass, FileText, Menu, MessageSquareText, Plus, Search } from "lucide-react"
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
import { modes, type SparkMode } from "@/lib/spark-modes"

/** A member's recent questions (scripted): the question, and the example it was asked of. */
const recent: { slug: string; q: string }[] = [
  { slug: "bakery-line", q: "Why is the bread coming out dry?" },
  { slug: "deal-room", q: "Does management’s margin guidance match our model?" },
  { slug: "wind-farm", q: "Which turbines showed gearbox vibration before failing?" },
  { slug: "customer-calls", q: "What do customers say about onboarding, and does the survey agree?" },
]

/** Datasets a member saved (scripted). */
const saved = ["bakery-line", "deal-room"]

function NavItem({ href, icon: Icon, children, active, onNavigate }: {
  href: string
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>
  children: React.ReactNode
  active?: boolean
  onNavigate?: () => void
}) {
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
      {Icon && <Icon className="size-4 shrink-0" strokeWidth={1.5} />}
      <span className="flex-1 truncate leading-normal">{children}</span>
    </Link>
  )
}

const modeIcon: Record<SparkMode, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  ask: MessageSquareText,
  search: Search,
  research: FileText,
}

/** The kinds of question, each a link to the home in that mode. Reads ?mode for the current one. */
function ModeLinks({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname()
  const params = useSearchParams()
  const current = path === "/spark" ? (params.get("mode") ?? "ask") : null
  return modes.map((m) => (
    <NavItem
      key={m.id}
      href={m.id === "ask" ? "/spark" : `/spark?mode=${m.id}`}
      icon={modeIcon[m.id]}
      active={current === m.id}
      onNavigate={onNavigate}
    >
      {m.label}
    </NavItem>
  ))
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-0.5">
      <p className="px-3 pb-1.5 type-key">{title}</p>
      {children}
    </div>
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
          <span className="truncate type-ui leading-normal">Maya Ortiz</span>
          <span className="truncate type-label">{getPlan(planId).name} plan</span>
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

/**
 * Everything in the side nav; the same list fills the phone drawer. Like ChatGPT and Claude, the nav
 * is only for asking: a new question, the kinds of question, the community, what you saved, what you
 * asked. Plan, pricing and credits live in the top bar; the account sits at the foot.
 */
function NavContent({ onNavigate }: { onNavigate?: () => void }) {
  const { preset } = useDemo()
  const path = usePathname()
  const visitor = preset.mode === "anonymous"
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center gap-3 border-b border-foreground px-4">
        <Link href="/spark" aria-label="Spark home" onClick={onNavigate} className="flex items-center gap-3">
          <Logo />
          <Badge variant="outline">Spark</Badge>
        </Link>
      </div>
      <div className="px-3 pt-4 pb-3">
        <Button asChild variant="outline" className="w-full justify-start">
          <Link href="/spark" onClick={onNavigate}>
            <Plus strokeWidth={1.5} /> New question
          </Link>
        </Button>
      </div>
      <nav aria-label="Spark" className="grid grid-cols-1 gap-0.5 px-3">
        <React.Suspense fallback={modes.map((m) => <NavItem key={m.id} href="/spark" icon={modeIcon[m.id]}>{m.label}</NavItem>)}>
          <ModeLinks onNavigate={onNavigate} />
        </React.Suspense>
        <NavItem href="/spark/explore" icon={Compass} active={path.startsWith("/spark/explore")} onNavigate={onNavigate}>
          Explore
        </NavItem>
      </nav>

      <div className="mt-6 grid min-h-0 flex-1 grid-cols-1 content-start gap-6 overflow-x-hidden overflow-y-auto px-3 pb-4">
        {visitor ? (
          <Group title="Saved and recent">
            <p className="px-3 type-body-sm text-muted-foreground">
              Examples you save and questions you ask show up here once you have an account.
            </p>
          </Group>
        ) : (
          <>
            <Group title="Saved">
              {saved.map((slug) => (
                <NavItem key={slug} href={`/spark/${slug}`} icon={Bookmark} active={path === `/spark/${slug}`} onNavigate={onNavigate}>
                  {getExample(slug)!.title}
                </NavItem>
              ))}
            </Group>
            <Group title="Recent">
              {recent.map((r) => (
                <NavItem key={r.q} href={`/spark/${r.slug}`} onNavigate={onNavigate}>
                  {r.q}
                </NavItem>
              ))}
            </Group>
          </>
        )}
      </div>

      <div className="grid shrink-0 gap-3 border-t border-foreground px-3 pt-3 pb-4">
        {visitor ? (
          <div className="grid gap-2 px-1">
            <p className="type-body-sm text-muted-foreground">Save examples, keep your questions and bring your own files.</p>
            <Button asChild variant="outline">
              <Link href="/signup?plan=free">Sign up free</Link>
            </Button>
          </div>
        ) : (
          <AccountMenu />
        )}
        <p className="px-1 type-label">Concept · not an official Graphon page</p>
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

/**
 * The top bar over the page: plan and account things, not asking. Pricing, the credit bar and,
 * for a visitor, Sign in and Sign up free on the right. Below 1024 it also carries the menu (the side
 * nav in a drawer) and the logo on the left. Its bottom rule lines up with the side nav's logo row.
 */
export function TopBar() {
  const [open, setOpen] = React.useState(false)
  const { preset } = useDemo()
  const visitor = preset.mode === "anonymous"
  return (
    <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-2 border-b border-foreground bg-background px-3 sm:px-5 lg:static lg:px-6">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger aria-label="Menu" className="inline-flex size-9 cursor-pointer items-center justify-center hover:bg-accent lg:hidden">
          <Menu className="size-5" strokeWidth={1.5} />
        </SheetTrigger>
        <SheetContent side="left" className="w-[280px] p-0 sm:max-w-[280px]">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <NavContent onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
      <Link href="/spark" aria-label="Spark home" className="shrink-0 lg:hidden">
        <Logo className="[&_img]:h-7 sm:[&_img]:h-8" />
      </Link>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <Button asChild variant="ghost" size="sm" className="px-2 sm:px-3">
          <Link href="/pricing">Pricing</Link>
        </Button>
        <CreditBar />
        {visitor && (
          <>
            <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
              <Link href="/signup">Sign in</Link>
            </Button>
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <Link href="/signup?plan=free">Sign up free</Link>
            </Button>
          </>
        )}
      </div>
    </header>
  )
}
