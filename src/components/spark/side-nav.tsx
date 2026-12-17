"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Blocks, ChevronDown, Folder, History, LayoutDashboard, LayoutGrid, Menu, PanelLeftClose, PanelLeftOpen, Pin, Plus, UserPlus, UserRound, X } from "lucide-react"
import { cn } from "cn"
import { SparkLogo, SparkMark } from "@/components/brand/spark-logo"
import { useTheme, type Theme } from "@/components/spark/appearance"
import { CreditBar } from "@/components/spark/credit-bar"
import { useDemo } from "@/components/spark/demo-provider"
import { ProjectMark } from "@/components/spark/project/glyph"
import { NAV_RAIL, NAV_WIDTH, useShell } from "@/components/spark/shell"
import { Avatar } from "@/components/ui/avatar"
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
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { getPlan } from "@/lib/plans"
import { useConnected } from "@/lib/connected"
import { boardsOf, projectFor, projectHref, useProjects, type Project } from "@/lib/projects"
import { pinned, projects, recent } from "@/lib/workspace"

type Icon = React.ComponentType<{ className?: string; strokeWidth?: number }>

/**
 * Your projects (decided Dec 10, 2026): one per connected source, in the order they were
 * connected, then the dashboards that combine them. Each wears the name and icon you gave it.
 */
function useMyProjects(): Project[] {
  const connected = useConnected()
  const store = useProjects()
  return React.useMemo(() => [...(connected ?? []).flatMap((c) => projectFor(store, c) ?? []), ...boardsOf(store)], [connected, store])
}

/** A project's page and its tabs all light its row. */
const within = (path: string, href: string) => path === href || path.startsWith(`${href}/`)

/** An icon-only square for the collapsed rail, its name in a tooltip. */
function RailItem({ href, icon: Icon, glyph, label, active, onClick }: {
  href?: string
  icon?: Icon
  /** In place of `icon`: a project's own mark. */
  glyph?: React.ReactNode
  label: string
  active?: boolean
  onClick?: () => void
}) {
  const cls = cn(
    "inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
    // The kit's active "Menu Item": a raised canvas tile, so the current page reads on the gray shell.
    active && "bg-card text-foreground shadow-control ring-1 ring-border hover:bg-card"
  )
  const icon = glyph ?? (Icon ? <Icon className="size-4" /> : null)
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

function NavItem({ href, icon: Icon, glyph, children, active, onNavigate }: {
  href: string
  icon?: Icon
  /** In place of `icon`: a project's own mark. */
  glyph?: React.ReactNode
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
        // As the kit's sidebar item: 36 tall, 8/12 padding, a 16px icon, muted until hovered or current.
        "flex h-9 items-center gap-2 rounded-md px-3 type-ui text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
        // Current page: a raised canvas tile (the kit's active "Menu Item"), not a gray that barely leaves the shell.
        active && "bg-card text-foreground shadow-control ring-1 ring-border hover:bg-card"
      )}
    >
      {glyph ?? (Icon && <Icon className="size-4 shrink-0" />)}
      <span className="flex-1 truncate leading-5">{children}</span>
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

/** What an empty group says. */
function Empty({ children }: { children: React.ReactNode }) {
  return <p className="px-3 py-1 type-body-sm text-muted-foreground">{children}</p>
}

/** A titled group in the nav. The title is a button with a small arrow that folds the group away. */
function Group({ title, children }: { title: string; children: React.ReactNode }) {
  const [folded, toggle] = useFolded(title)
  const id = React.useId()
  return (
    <div className="grid grid-cols-1 gap-1">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={!folded}
        aria-controls={id}
        className="group/fold flex h-7 cursor-pointer items-center gap-1 rounded-md px-3 text-left type-key hover:text-foreground"
      >
        <span className="flex-1">{title}</span>
        {/* Full strength, like the title: at 60% it was too faint to find. */}
        <ChevronDown
          aria-hidden
          className={cn("size-4 shrink-0 transition-transform group-hover/fold:text-foreground", folded && "-rotate-90")}
        />
      </button>
      <div id={id} hidden={folded} className="grid grid-cols-1 gap-0.5">
        {children}
      </div>
    </div>
  )
}

/**
 * The account menu, at the foot of the nav and of the rail (`rail`: the avatar alone, opening to the
 * right). A visitor has one too, under the sign-up card: Appearance must be reachable before there
 * is an account, so the card never stands in the menu's place.
 */
function AccountMenu({ rail = false }: { rail?: boolean }) {
  const { preset, planId } = useDemo()
  const [theme, setTheme] = useTheme()
  const visitor = preset.mode === "anonymous"
  const name = visitor ? "Visitor" : "Maya Ortiz"
  const sub = visitor ? "No account yet" : `${getPlan(planId).name} plan`
  const avatar = visitor ? (
    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-edge bg-control text-muted-foreground">
      <UserRound className="size-4" />
    </span>
  ) : (
    <Avatar name={name} />
  )
  return (
    <DropdownMenu>
      {rail ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger
              aria-label={`${name}, ${sub}. Open the account menu.`}
              className="inline-flex cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {avatar}
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent side="right">
            {name} · {sub}
          </TooltipContent>
        </Tooltip>
      ) : (
        <DropdownMenuTrigger className="flex w-full cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-left transition-colors hover:bg-accent data-[state=open]:bg-accent">
          {avatar}
          <span className="grid min-w-0 flex-1">
            <span className="truncate type-ui leading-normal">{name}</span>
            <span className="truncate type-label">{sub}</span>
          </span>
        </DropdownMenuTrigger>
      )}
      <DropdownMenuContent align={rail ? "end" : "start"} side={rail ? "right" : "top"} className="min-w-55">
        {visitor ? (
          <>
            <DropdownMenuLabel>Not signed in</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link href="/signup?plan=free">Sign up free</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/signup?mode=signin">Sign in</Link>
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuLabel>maya@example.com</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link href="/spark/billing">Billing and plan</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/spark/feedback">Give feedback</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {/* Developer pages left the nav (Dec 9, 2026); they stay one menu away from any page. */}
            <DropdownMenuLabel className="type-key">Developer</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link href="/spark/data">Data sources</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/spark/connections">Connections</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/spark/api">API</Link>
            </DropdownMenuItem>
          </>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="type-key">Appearance</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={theme} onValueChange={(v) => setTheme(v as Theme)}>
          <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">Match system</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        {!visitor && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/emails/inbox">See the emails</Link>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * Everything in the side nav; the same list fills the phone drawer. Like ChatGPT and Claude, the nav
 * is for your work: New Spark (home), sample data, your projects (one per connected source, plus the
 * dashboards that combine them), pinned and recent Sparks. Developer pages (data sources, connections, API) are on the home panel's Developer tab and
 * in the account menu, not here. Plan, pricing and credits
 * live in the top bar; the account sits at the foot. Everything under New Spark scrolls as one.
 */
function NavContent({ onNavigate }: { onNavigate?: () => void }) {
  const { preset } = useDemo()
  const { toggleCollapsed } = useShell()
  const path = usePathname()
  const visitor = preset.mode === "anonymous"
  // Just signed up: no projects, pins or history yet.
  const fresh = preset.id.startsWith("new-")
  const mine = useMyProjects()
  const drawer = !!onNavigate
  return (
    <div className="flex h-full flex-col">
      {/* From 1024 the logo row sits level with the top bar inside the canvas (inset 12, 60 tall), on the
          shell with no rule; in the phone drawer it is the drawer's own 60px header. */}
      <div className="flex h-15 shrink-0 items-center gap-3 border-b pr-3 pl-5 lg:mt-3 lg:border-b-0">
        <Link href="/spark" aria-label="Spark, home" onClick={onNavigate} className="flex min-w-0 items-center">
          <SparkLogo />
        </Link>
        {/* In the drawer, Close takes the collapse button's place, centred in the same row. */}
        {drawer ? (
          <SheetClose
            aria-label="Close menu"
            className="ml-auto inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="size-4" />
          </SheetClose>
        ) : (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={toggleCollapsed}
                aria-label="Collapse side nav"
                className="ml-auto inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <PanelLeftClose className="size-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">Collapse</TooltipContent>
          </Tooltip>
        )}
      </div>
      <nav aria-label="Spark" className="grid min-h-0 flex-1 grid-cols-1 content-start gap-5 overflow-x-hidden overflow-y-auto px-3 pt-3 pb-4 [scrollbar-width:thin]">
        {/* As in Claude: "New Spark" is home. It's where you start something new, and the sample data lives there.
            Like Claude's "New chat" it's an action, so it never wears the selected fill. Its round ink
            button sits in the same 16px icon column as the items under it. */}
        <div className="grid gap-0.5">
          <Link
            href="/spark"
            onClick={onNavigate}
            aria-current={path === "/spark" ? "page" : undefined}
            className="group/new flex h-9 items-center gap-1 rounded-md px-2 type-ui transition-colors hover:bg-accent"
          >
            <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-control-primary transition-transform group-hover/new:scale-105">
              <Plus className="size-3.5" strokeWidth={2} />
            </span>
            New Spark
          </Link>
          {/* The full gallery; the home shows a few as suggestions under the prompt box. */}
          <NavItem href="/spark/explore" icon={LayoutGrid} active={path === "/spark/explore"} onNavigate={onNavigate}>
            Sample data
          </NavItem>
          <NavItem href="/spark/widgets" icon={Blocks} active={path === "/spark/widgets"} onNavigate={onNavigate}>
            Widgets
          </NavItem>
        </div>

        {/* A project per connected source, then the dashboards that combine them. A member's folders of Sparks follow. */}
        <Group title="Projects">
          {mine.length === 0 && (visitor || fresh) && <Empty>Connect your health data or a watch and it becomes a project here, with a dashboard.</Empty>}
          {mine.map((p) => (
            <NavItem key={p.id} href={projectHref(p)} glyph={<ProjectMark project={p} />} active={within(path, projectHref(p))} onNavigate={onNavigate}>
              {p.name}
            </NavItem>
          ))}
          {!visitor &&
            !fresh &&
            projects.map((p) => (
              <NavItem key={p.id} href={`/spark/${p.slug}`} icon={Folder} active={path === `/spark/${p.slug}`} onNavigate={onNavigate}>
                {p.name}
              </NavItem>
            ))}
          <NavItem href="/spark/board/new" icon={LayoutDashboard} active={path === "/spark/board/new"} onNavigate={onNavigate}>
            New dashboard
          </NavItem>
        </Group>
        {!visitor && !fresh && (
          <Group title="Pinned">
            {pinned.map((c) => (
              <NavItem key={c.q} href={`/spark/${c.slug}`} icon={Pin} onNavigate={onNavigate}>
                {c.q}
              </NavItem>
            ))}
          </Group>
        )}
        <Group title="Recent">
          {visitor || fresh ? (
            <Empty>{visitor ? "Your Sparks show up here once you have an account." : "Your Sparks show up here as you ask."}</Empty>
          ) : (
            recent.map((c) => (
              <NavItem key={c.q} href={`/spark/${c.slug}`} onNavigate={onNavigate}>
                {c.q}
              </NavItem>
            ))
          )}
        </Group>
      </nav>

      <div className="grid shrink-0 gap-3 px-3 pt-2 pb-3">
        {visitor && (
          // The kit's upgrade card: a soft bordered card on the shell. Its button is ink: the top
          // bar's Sign up free is a visitor's one orange button, on every page. It sits over the
          // account menu, never in its place.
          <div className="grid gap-3 rounded-lg border bg-card p-3">
            <p className="type-body-sm text-muted-foreground">Keep your Sparks and connect all of your data.</p>
            <Button asChild>
              <Link href="/signup?plan=free">Sign up free</Link>
            </Button>
          </div>
        )}
        <AccountMenu />
      </div>
    </div>
  )
}

/**
 * A rail button that opens its list to the right, like Perplexity's Library: the name on hover, the
 * items on click. Keeps Projects and Recent reachable without opening the whole nav.
 */
function RailMenu({ icon: Icon, label, empty, items }: {
  icon: Icon
  label: string
  empty: string
  items: { href: string; label: string; icon?: Icon }[]
}) {
  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger
            aria-label={label}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground data-[state=open]:bg-accent data-[state=open]:text-foreground"
          >
            <Icon className="size-4" />
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent side="right">{label}</TooltipContent>
      </Tooltip>
      <DropdownMenuContent side="right" align="start" sideOffset={8} className="w-70">
        <DropdownMenuLabel className="type-key">{label}</DropdownMenuLabel>
        {items.length === 0 ? (
          <p className="px-2 pt-0.5 pb-2 type-body-sm text-muted-foreground">{empty}</p>
        ) : (
          items.map((it) => (
            <DropdownMenuItem key={it.href + it.label} asChild>
              <Link href={it.href}>
                {it.icon && <it.icon className="size-4 shrink-0" />}
                <span className="truncate">{it.label}</span>
              </Link>
            </DropdownMenuItem>
          ))
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * The nav as an icon rail, with the same destinations and their names on hover. It's what you get
 * when you collapse the nav, and all you get from 640 to 1099, where there isn't room for the full
 * nav (there the top button opens the full nav over the page instead of pushing it).
 */
function NavRail({ narrow }: { narrow?: boolean }) {
  const { preset } = useDemo()
  const { toggleCollapsed, setDrawerOpen } = useShell()
  const path = usePathname()
  const visitor = preset.mode === "anonymous"
  const fresh = preset.id.startsWith("new-")
  const mine = useMyProjects()
  const open = narrow ? () => setDrawerOpen(true) : toggleCollapsed
  const signedUp = !visitor && !fresh
  return (
    <div className="flex h-full flex-col items-center">
      {/* Level with the top bar: under 1024 it is the page's own 60px bar (with its rule), from 1024 the
          canvas's, inset 12px in the shell. */}
      <div className="flex h-15 w-full shrink-0 items-center justify-center border-b lg:mt-3 lg:border-b-0">
        {/* As in Claude and ChatGPT: the mark sits at the top of the rail and turns into the open button on hover. */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label="Open side nav"
              onClick={open}
              className="group/open inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent"
            >
              <SparkMark className="size-5 text-brand group-hover/open:hidden group-focus-visible/open:hidden" />
              <PanelLeftOpen className="hidden size-4 group-hover/open:block group-focus-visible/open:block" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Open side nav</TooltipContent>
        </Tooltip>
      </div>
      <div className="grid justify-items-center gap-0.5 overflow-y-auto pt-3 pb-4">
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              href="/spark"
              aria-label="New Spark"
              aria-current={path === "/spark" ? "page" : undefined}
              className="group/new mb-3 inline-flex size-9 items-center justify-center rounded-md transition-colors hover:bg-accent"
            >
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-control-primary transition-transform group-hover/new:scale-105">
                <Plus className="size-3.5" strokeWidth={2} />
              </span>
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">New Spark</TooltipContent>
        </Tooltip>
        <RailItem href="/spark/explore" icon={LayoutGrid} label="Sample data" active={path === "/spark/explore"} />
        <RailItem href="/spark/widgets" icon={Blocks} label="Widgets" active={path === "/spark/widgets"} />
        {mine.map((p) => (
          <RailItem key={p.id} href={projectHref(p)} glyph={<ProjectMark project={p} />} label={p.name} active={within(path, projectHref(p))} />
        ))}
        <RailItem href="/spark/board/new" icon={LayoutDashboard} label="New dashboard" active={path === "/spark/board/new"} />
        <RailMenu
          icon={Folder}
          label="Projects"
          empty={visitor ? "Projects keep related Sparks and files together, once you have an account." : "Projects keep related Sparks and files together."}
          items={signedUp ? projects.map((p) => ({ href: `/spark/${p.slug}`, label: p.name, icon: Folder })) : []}
        />
        <RailMenu
          icon={History}
          label="Recent Sparks"
          empty={visitor ? "Your Sparks show up here once you have an account." : "Your Sparks show up here as you ask."}
          items={
            signedUp
              ? [
                  ...pinned.map((c) => ({ href: `/spark/${c.slug}`, label: c.q, icon: Pin })),
                  ...recent.map((c) => ({ href: `/spark/${c.slug}`, label: c.q })),
                ]
              : []
          }
        />
      </div>
      <div className="mt-auto flex w-full shrink-0 flex-col items-center gap-3 pt-2 pb-3">
        {visitor && (
          // The open nav's sign-up card, folded to its ink button (the top bar carries the orange one).
          <Tooltip>
            <TooltipTrigger asChild>
              <Button asChild size="icon" className="size-9">
                <Link href="/signup?plan=free" aria-label="Sign up free">
                  <UserPlus />
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Sign up free</TooltipContent>
          </Tooltip>
        )}
        <AccountMenu rail />
      </div>
    </div>
  )
}

/**
 * From 640 to 1099 the nav is always the 56px rail (its top button opens the full nav as a drawer).
 * From 1100 up it's the full nav, on the left, full height. Collapse it to the rail, or drag its edge
 * between 200 and 520 (drag it most of the way in and it collapses; double-click the edge to reset).
 * It pushes the page until the conversation reaches its minimum, then goes over it; see ShellProvider.
 */
export function SideNav() {
  const { collapsed } = useShell()
  return (
    <aside
      data-shell-nav
      aria-label="Side nav"
      className="sticky top-0 z-50 hidden h-dvh shrink-0 overflow-hidden border-r bg-sidebar transition-[width] lg:border-r-0 duration-200 ease-out max-lg:w-14! sm:block"
      style={{ width: collapsed ? NAV_RAIL : NAV_WIDTH }}
    >
      {/* CSS picks the rail below 1100, so the first paint is right before the width is known. */}
      <div className="h-full lg:hidden">
        <NavRail narrow />
      </div>
      <div className="hidden h-full lg:block" style={{ width: collapsed ? NAV_RAIL : NAV_WIDTH }}>
        {collapsed ? <NavRail /> : <NavContent />}
      </div>
    </aside>
  )
}

/**
 * The top bar over the page: plan and account things, not asking. Pricing, the credit bar and,
 * for a visitor, Sign in and Sign up free on the right. On phones (under 640) it also carries the menu
 * (the side nav in a drawer) and the logo on the left; wider than that the rail is always there. Its bottom rule lines up with the side nav's logo row.
 */
export function TopBar() {
  const { drawerOpen: open, setDrawerOpen: setOpen } = useShell()
  const { preset } = useDemo()
  const visitor = preset.mode === "anonymous"
  return (
    <header className="sticky top-0 z-40 flex h-15 shrink-0 items-center gap-2 border-b bg-card px-3 sm:px-5 lg:static lg:px-6">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger aria-label="Menu" className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-edge bg-control shadow-control transition-colors hover:bg-accent sm:hidden">
          <Menu className="size-5" />
        </SheetTrigger>
        <SheetContent side="left" hideClose className="w-70 bg-sidebar p-0 sm:max-w-70">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <NavContent onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
      <Link href="/spark" aria-label="Spark, home" className="shrink-0 sm:hidden">
        <SparkLogo />
      </Link>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        {/* The kit's header buttons: 36 tall with a 14px label. */}
        <Button asChild variant="outline" className="h-9 px-3">
          <Link href="/pricing">Pricing</Link>
        </Button>
        <CreditBar />
        {visitor && (
          <>
            <Button asChild variant="outline" className="hidden h-9 px-3 md:inline-flex">
              <Link href="/signup?mode=signin">Sign in</Link>
            </Button>
            <Button asChild variant="brand" className="hidden h-9 px-3 sm:inline-flex">
              <Link href="/signup?plan=free">Sign up free</Link>
            </Button>
          </>
        )}
      </div>
    </header>
  )
}
