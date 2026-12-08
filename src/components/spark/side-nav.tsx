"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { Braces, Compass, Database, FileText, Folder, Menu, MessageSquareText, PanelLeftClose, PanelLeftOpen, Pin, Plug, Plus, Search, UserPlus } from "lucide-react"
import { cn } from "cn"
import { Logo } from "@/components/brand/logo"
import { CreditBar } from "@/components/spark/credit-bar"
import { useDemo } from "@/components/spark/demo-provider"
import { NAV_MAX, NAV_MIN, NAV_RAIL, useShell } from "@/components/spark/shell"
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
import { ResizeHandle } from "@/components/ui/resize-handle"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { getPlan } from "@/lib/plans"
import { modes, type SparkMode } from "@/lib/spark-modes"
import { pinned, projects, recent } from "@/lib/workspace"

type Icon = React.ComponentType<{ className?: string; strokeWidth?: number }>

/** An icon-only square for the collapsed rail, its name in a tooltip. */
function RailItem({ href, icon: Icon, label, active, onClick }: {
  href?: string
  icon: Icon
  label: string
  active?: boolean
  onClick?: () => void
}) {
  const cls = cn(
    "inline-flex size-10 cursor-pointer items-center justify-center border-l-2 border-transparent hover:bg-accent",
    active && "border-foreground bg-accent"
  )
  const icon = <Icon className="size-4" strokeWidth={1.5} />
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {href ? (
          <Link href={href} aria-label={label} aria-current={active ? "page" : undefined} className={cls}>
            {icon}
          </Link>
        ) : (
          <button type="button" aria-label={label} onClick={onClick} className={cls}>
            {icon}
          </button>
        )}
      </TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}

function NavItem({ href, icon: Icon, children, active, onNavigate }: {
  href: string
  icon?: Icon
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

const modeIcon: Record<SparkMode, Icon> = {
  ask: MessageSquareText,
  search: Search,
  research: FileText,
}

/** The kinds of question, each a link to the home in that mode. Reads ?mode for the current one. */
function ModeLinks({ onNavigate, rail }: { onNavigate?: () => void; rail?: boolean }) {
  const path = usePathname()
  const params = useSearchParams()
  const current = path === "/spark" ? (params.get("mode") ?? "ask") : null
  if (rail)
    return modes.map((m) => (
      <RailItem key={m.id} href={m.id === "ask" ? "/spark" : `/spark?mode=${m.id}`} icon={modeIcon[m.id]} label={m.label} active={current === m.id} />
    ))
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
 * is for your work: a new Spark, the kinds of question, the community, where your data comes from
 * (data sources, connections, API), then projects, pinned and recent Sparks. Plan, pricing and credits
 * live in the top bar; the account sits at the foot. Everything under New Spark scrolls as one.
 */
function NavContent({ onNavigate }: { onNavigate?: () => void }) {
  const { preset } = useDemo()
  const { toggleCollapsed } = useShell()
  const path = usePathname()
  const visitor = preset.mode === "anonymous"
  const drawer = !!onNavigate
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center gap-3 border-b border-foreground pr-2 pl-4">
        <Link href="/spark" aria-label="Spark home" onClick={onNavigate} className="flex min-w-0 items-center gap-3">
          <Logo />
          <Badge variant="outline">Spark</Badge>
        </Link>
        {!drawer && (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={toggleCollapsed}
                aria-label="Collapse side nav"
                className="ml-auto inline-flex size-9 shrink-0 cursor-pointer items-center justify-center hover:bg-accent"
              >
                <PanelLeftClose className="size-4" strokeWidth={1.5} />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">Collapse</TooltipContent>
          </Tooltip>
        )}
      </div>
      <div className="px-3 pt-4 pb-3">
        <Button asChild variant="outline" className="w-full justify-start">
          <Link href="/spark" onClick={onNavigate}>
            <Plus strokeWidth={1.5} /> New Spark
          </Link>
        </Button>
      </div>
      <nav aria-label="Spark" className="grid min-h-0 flex-1 grid-cols-1 content-start gap-6 overflow-x-hidden overflow-y-auto px-3 pb-4">
        <div className="grid grid-cols-1 gap-0.5">
          <React.Suspense fallback={modes.map((m) => <NavItem key={m.id} href="/spark" icon={modeIcon[m.id]}>{m.label}</NavItem>)}>
            <ModeLinks onNavigate={onNavigate} />
          </React.Suspense>
          <NavItem href="/spark/explore" icon={Compass} active={path.startsWith("/spark/explore")} onNavigate={onNavigate}>
            Explore
          </NavItem>
        </div>

        <Group title="Workspace">
          <NavItem href="/spark/data" icon={Database} active={path.startsWith("/spark/data")} onNavigate={onNavigate}>
            Data sources
          </NavItem>
          <NavItem href="/spark/connections" icon={Plug} active={path.startsWith("/spark/connections")} onNavigate={onNavigate}>
            Connections
          </NavItem>
          <NavItem href="/spark/api" icon={Braces} active={path.startsWith("/spark/api")} onNavigate={onNavigate}>
            API
          </NavItem>
        </Group>

        {visitor ? (
          <Group title="Projects and chats">
            <p className="px-3 type-body-sm text-muted-foreground">
              Your projects, pinned Sparks and recent Sparks show up here once you have an account.
            </p>
          </Group>
        ) : (
          <>
            <Group title="Projects">
              {projects.map((p) => (
                <NavItem key={p.id} href={`/spark/${p.slug}`} icon={Folder} active={path === `/spark/${p.slug}`} onNavigate={onNavigate}>
                  {p.name}
                </NavItem>
              ))}
            </Group>
            <Group title="Pinned">
              {pinned.map((c) => (
                <NavItem key={c.q} href={`/spark/${c.slug}`} icon={Pin} onNavigate={onNavigate}>
                  {c.q}
                </NavItem>
              ))}
            </Group>
            <Group title="Recent">
              {recent.map((c) => (
                <NavItem key={c.q} href={`/spark/${c.slug}`} onNavigate={onNavigate}>
                  {c.q}
                </NavItem>
              ))}
            </Group>
          </>
        )}
      </nav>

      <div className="grid shrink-0 gap-3 border-t border-foreground px-3 pt-3 pb-4">
        {visitor ? (
          <div className="grid gap-2 px-1">
            <p className="type-body-sm text-muted-foreground">Save examples, keep your Sparks and bring your own files.</p>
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

/** The collapsed nav: an icon rail with the same destinations, names in tooltips. */
function NavRail() {
  const { preset, planId } = useDemo()
  const { toggleCollapsed } = useShell()
  const path = usePathname()
  const visitor = preset.mode === "anonymous"
  return (
    <div className="flex h-full flex-col items-center">
      <div className="flex h-14 w-full shrink-0 items-center justify-center border-b border-foreground">
        <RailItem icon={PanelLeftOpen} label="Open side nav" onClick={toggleCollapsed} />
      </div>
      <div className="grid justify-items-center gap-1 overflow-y-auto pt-4 pb-4">
        <Tooltip>
          <TooltipTrigger asChild>
            <Link href="/spark" aria-label="New Spark" className="mb-3 inline-flex size-10 items-center justify-center border border-foreground hover:bg-accent">
              <Plus className="size-4" strokeWidth={1.5} />
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">New Spark</TooltipContent>
        </Tooltip>
        <React.Suspense fallback={null}>
          <ModeLinks rail />
        </React.Suspense>
        <RailItem href="/spark/explore" icon={Compass} label="Explore" active={path.startsWith("/spark/explore")} />
        <span aria-hidden className="my-2 h-px w-6 bg-border" />
        <RailItem href="/spark/data" icon={Database} label="Data sources" active={path.startsWith("/spark/data")} />
        <RailItem href="/spark/connections" icon={Plug} label="Connections" active={path.startsWith("/spark/connections")} />
        <RailItem href="/spark/api" icon={Braces} label="API" active={path.startsWith("/spark/api")} />
      </div>
      <div className="mt-auto flex w-full shrink-0 justify-center border-t border-foreground py-3">
        {visitor ? (
          <RailItem href="/signup?plan=free" icon={UserPlus} label="Sign up free" />
        ) : (
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="/spark/billing"
                aria-label={`Maya Ortiz, ${getPlan(planId).name} plan`}
                className="inline-flex size-8 items-center justify-center rounded-full bg-foreground text-xs font-medium text-background"
              >
                MO
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">Maya Ortiz · {getPlan(planId).name} plan</TooltipContent>
          </Tooltip>
        )}
      </div>
    </div>
  )
}

/**
 * Wide screens: the nav on the left, full height. Collapse it to a 56px rail, or drag its edge
 * between 200 and 520 (drag it most of the way in and it collapses; double-click the edge to reset).
 * It pushes the page until the conversation reaches its minimum, then goes over it; see ShellProvider.
 */
export function SideNav() {
  const s = useShell()
  return (
    <div
      data-shell-nav
      className={cn("sticky top-0 z-50 hidden h-dvh shrink-0 lg:block", !s.dragging && "transition-[width] duration-200 ease-out")}
      style={{ width: s.flowWidth }}
    >
      <aside
        aria-label="Side nav"
        className={cn(
          "absolute inset-y-0 left-0 border-r border-foreground bg-background",
          !s.dragging && "transition-[width,box-shadow] duration-200 ease-out",
          s.shownWidth > s.flowWidth && "shadow-float"
        )}
        style={{ width: s.shownWidth }}
      >
        <div className="h-full overflow-hidden">{s.collapsed ? <NavRail /> : <NavContent />}</div>
        <ResizeHandle
          edge="right"
          value={s.collapsed ? NAV_RAIL : s.navWidth}
          min={NAV_MIN}
          max={NAV_MAX}
          label="Resize side nav"
          onResize={s.resizeNav}
          onDragChange={s.setDragging}
          onReset={s.resetNav}
        />
      </aside>
    </div>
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
