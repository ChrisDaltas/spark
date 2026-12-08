"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Braces, ChevronDown, Database, Folder, History, Menu, PanelLeftClose, PanelLeftOpen, Pin, Plug, Plus, UserPlus } from "lucide-react"
import { cn } from "cn"
import { SparkLogo, SparkMark } from "@/components/brand/spark-logo"
import { useTheme, type Theme } from "@/components/spark/appearance"
import { CreditBar } from "@/components/spark/credit-bar"
import { useDemo } from "@/components/spark/demo-provider"
import { NAV_MAX, NAV_MIN, NAV_RAIL, useShell } from "@/components/spark/shell"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ResizeHandle } from "@/components/ui/resize-handle"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { getPlan } from "@/lib/plans"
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
    "inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground",
    active && "bg-accent text-foreground"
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
        "flex h-8 items-center gap-2.5 rounded-md px-2.5 text-[13px] font-medium hover:bg-accent",
        active && "bg-accent"
      )}
    >
      {Icon && <Icon className="size-4 shrink-0" strokeWidth={1.5} />}
      <span className="flex-1 truncate leading-normal">{children}</span>
    </Link>
  )
}

// Which nav groups are folded, kept on the device so the nav stays the way you left it.
const FOLD_EVENT = "spark-store"
const foldKey = (title: string) => `spark.nav.fold.${title.toLowerCase().replace(/\W+/g, "-")}`

function subscribeFold(onChange: () => void) {
  window.addEventListener("storage", onChange)
  window.addEventListener(FOLD_EVENT, onChange)
  return () => {
    window.removeEventListener("storage", onChange)
    window.removeEventListener(FOLD_EVENT, onChange)
  }
}

function useFolded(title: string): [boolean, () => void] {
  const key = foldKey(title)
  const folded = React.useSyncExternalStore(
    subscribeFold,
    () => localStorage.getItem(key) === "1",
    () => false
  )
  const toggle = React.useCallback(() => {
    localStorage.setItem(key, folded ? "0" : "1")
    window.dispatchEvent(new Event(FOLD_EVENT))
  }, [key, folded])
  return [folded, toggle]
}

/** A titled group in the nav. The title is a button with a small arrow that folds the group away. */
function Group({ title, children }: { title: string; children: React.ReactNode }) {
  const [folded, toggle] = useFolded(title)
  const id = React.useId()
  return (
    <div className="grid grid-cols-1 gap-0.5">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={!folded}
        aria-controls={id}
        className="group/fold flex h-7 cursor-pointer items-center gap-1 rounded-md px-2.5 text-left type-key hover:text-foreground"
      >
        <span className="flex-1">{title}</span>
        <ChevronDown
          aria-hidden
          className={cn("size-3.5 shrink-0 opacity-60 transition-transform group-hover/fold:opacity-100", folded && "-rotate-90")}
          strokeWidth={1.5}
        />
      </button>
      <div id={id} hidden={folded} className="grid grid-cols-1 gap-0.5">
        {children}
      </div>
    </div>
  )
}

function AccountMenu() {
  const { planId } = useDemo()
  const [theme, setTheme] = useTheme()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex w-full cursor-pointer items-center gap-3 rounded-md px-2.5 py-2 text-left hover:bg-accent">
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
        <DropdownMenuLabel className="type-key">Appearance</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={theme} onValueChange={(v) => setTheme(v as Theme)}>
          <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">Match system</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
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
 * is for your work: New Spark (home, where the sample data lives), projects, pinned and recent Sparks, then where your
 * data comes from (data sources, connections, API). Plan, pricing and credits
 * live in the top bar; the account sits at the foot. Everything under New Spark scrolls as one.
 */
function NavContent({ onNavigate }: { onNavigate?: () => void }) {
  const { preset } = useDemo()
  const { toggleCollapsed } = useShell()
  const path = usePathname()
  const visitor = preset.mode === "anonymous"
  // Just signed up: no projects, pins or history yet.
  const fresh = preset.id.startsWith("new-")
  const drawer = !!onNavigate
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center gap-3 border-b pr-2 pl-4">
        <Link href="/spark" aria-label="Spark, home" onClick={onNavigate} className="flex min-w-0 items-center">
          <SparkLogo />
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
      <nav aria-label="Spark" className="grid min-h-0 flex-1 grid-cols-1 content-start gap-4 overflow-x-hidden overflow-y-auto px-3 pt-4 pb-4">
        {/* As in Claude: "New Spark" is home. It's where you start something new, and the sample data lives there. */}
        <Link
          href="/spark"
          onClick={onNavigate}
          aria-current={path === "/spark" ? "page" : undefined}
          className={cn(
            "group/new flex h-9 items-center gap-2.5 rounded-md px-1.5 text-sm font-medium hover:bg-accent",
            path === "/spark" && "bg-accent"
          )}
        >
          <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-control-primary transition-transform group-hover/new:scale-105">
            <Plus className="size-3.5" strokeWidth={2} />
          </span>
          New Spark
        </Link>

        {visitor || fresh ? (
          <Group title="Projects and chats">
            <p className="px-3 type-body-sm text-muted-foreground">
              {visitor
                ? "Your projects, pinned Sparks and recent Sparks show up here once you have an account."
                : "Your projects, pinned Sparks and recent Sparks show up here as you work."}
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
      </nav>

      <div className="grid shrink-0 gap-3 border-t px-3 pt-3 pb-4">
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
        <p className="px-1 type-label">Spark by Graphon Labs · concept, not an official page</p>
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
      <div className="flex h-14 w-full shrink-0 items-center justify-center border-b">
        {/* As in Claude and ChatGPT: the mark sits at the top of the rail and turns into the open button on hover. */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label="Open side nav"
              onClick={toggleCollapsed}
              className="group/open inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-foreground hover:bg-accent"
            >
              <SparkMark className="size-5 group-hover/open:hidden group-focus-visible/open:hidden" />
              <PanelLeftOpen className="hidden size-4 group-hover/open:block group-focus-visible/open:block" strokeWidth={1.5} />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Open side nav</TooltipContent>
        </Tooltip>
      </div>
      <div className="grid justify-items-center gap-1 overflow-y-auto pt-4 pb-4">
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              href="/spark"
              aria-label="New Spark"
              aria-current={path === "/spark" ? "page" : undefined}
              className={cn("group/new mb-3 inline-flex size-9 items-center justify-center rounded-md hover:bg-accent", path === "/spark" && "bg-accent")}
            >
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-control-primary transition-transform group-hover/new:scale-105">
                <Plus className="size-3.5" strokeWidth={2} />
              </span>
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">New Spark</TooltipContent>
        </Tooltip>
        {!visitor && <RailItem icon={History} label="Projects and recent Sparks" onClick={toggleCollapsed} />}
        <span aria-hidden className="my-2 h-px w-6 bg-border" />
        <RailItem href="/spark/data" icon={Database} label="Data sources" active={path.startsWith("/spark/data")} />
        <RailItem href="/spark/connections" icon={Plug} label="Connections" active={path.startsWith("/spark/connections")} />
        <RailItem href="/spark/api" icon={Braces} label="API" active={path.startsWith("/spark/api")} />
      </div>
      <div className="mt-auto flex w-full shrink-0 justify-center border-t py-3">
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
          "absolute inset-y-0 left-0 border-r bg-sidebar",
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
    <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-3 sm:px-5 lg:static lg:px-6">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger aria-label="Menu" className="inline-flex size-9 cursor-pointer items-center justify-center hover:bg-accent lg:hidden">
          <Menu className="size-5" strokeWidth={1.5} />
        </SheetTrigger>
        <SheetContent side="left" className="w-[280px] p-0 sm:max-w-[280px]">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <NavContent onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
      <Link href="/spark" aria-label="Spark, home" className="shrink-0 lg:hidden">
        <SparkLogo />
      </Link>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <Button asChild variant="outline" size="sm" className="h-9 px-2.5 sm:px-3">
          <Link href="/pricing">Pricing</Link>
        </Button>
        <CreditBar />
        {visitor && (
          <>
            <Button asChild variant="outline" size="sm" className="hidden h-9 md:inline-flex">
              <Link href="/signup?mode=signin">Sign in</Link>
            </Button>
            <Button asChild size="sm" className="hidden h-9 sm:inline-flex">
              <Link href="/signup?plan=free">Sign up free</Link>
            </Button>
          </>
        )}
      </div>
    </header>
  )
}
