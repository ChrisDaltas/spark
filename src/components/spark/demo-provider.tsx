"use client"

import * as React from "react"
import { SlidersHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { meterStatus, type MeterStatus } from "@/components/ui/meter"
import { demoPresets, getPreset, isPresetId, type CreditPick, type DemoPreset, type DemoPresetId } from "@/lib/demo"
import { getPlan, type BillingInterval, type PlanId } from "@/lib/plans"

/** Something bought in this session (mock: nothing is charged). Shown first in the invoice list. */
export type Purchase = { id: string; description: string; amount: number }

/** Auto top-up: buy `packId` whenever credits run out, up to `cap` dollars a month. */
export type AutoTopUp = { packId: string; cap: number }

type DemoContext = {
  preset: DemoPreset
  setPreset: (id: DemoPresetId) => void
  /** The plan right now: the preset's, or the one bought in this session. */
  planId: PlanId
  interval: BillingInterval
  used: number
  total: number
  added: number
  remaining: number
  status: MeterStatus
  /** Spend one credit (or one free question). Returns false when there is none left. */
  ask: () => boolean
  /** Mock purchases. Nothing is charged: they only move the demo state. */
  topUp: (credits: number, price: number) => void
  upgrade: (plan: PlanId, interval: BillingInterval, charged: number) => void
  purchases: Purchase[]
  /** null = off. Set from Billing, or from the checkbox in Get more credits. */
  autoTopUp: AutoTopUp | null
  setAutoTopUp: (a: AutoTopUp | null) => void
  /** The "Get more credits" dialog, opened from the credit panel, banners and the out-of-credits gate. */
  creditsDialog: { open: boolean; pick?: CreditPick }
  openCredits: (pick?: CreditPick) => void
  closeCredits: () => void
  /** The 50% banner can be closed; 80% and 100% can't. A purchase also closes it. */
  noticeDismissed: boolean
  dismissNotice: () => void
}

const Ctx = React.createContext<DemoContext | null>(null)

export function useDemo() {
  const ctx = React.useContext(Ctx)
  if (!ctx) throw new Error("useDemo must be used inside <DemoProvider>")
  return ctx
}

/** Holds the mock account state for the Spark screens, so the credit bar, the chat and checkout agree. */
export function DemoProvider({ initial = "anonymous", children }: { initial?: DemoPresetId; children: React.ReactNode }) {
  const [presetId, setPresetId] = React.useState<DemoPresetId>(initial)
  const [spent, setSpent] = React.useState(0)
  const [bonus, setBonus] = React.useState(0)
  // An upgrade starts a fresh period on the new plan: usage restarts, and only the unused
  // top-up credits come along (monthly credits are used before top-up credits).
  const [upgradedTo, setUpgradedTo] = React.useState<{
    plan: PlanId
    interval: BillingInterval
    carried: number
    usedBefore: number
  } | null>(null)
  const [creditsDialog, setCreditsDialog] = React.useState<{ open: boolean; pick?: CreditPick }>({ open: false })
  const [noticeDismissed, setNoticeDismissed] = React.useState(false)
  const [purchases, setPurchases] = React.useState<Purchase[]>([])
  const [autoTopUp, setAutoTopUp] = React.useState<AutoTopUp | null>(null)
  const record = (description: string, amount: number) =>
    setPurchases((list) => [{ id: `S-${list.length + 1}`, description, amount }, ...list])

  // Links from the emails carry the account state (?demo=p80) and can open the dialog (?credits=topup).
  React.useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const demo = q.get("demo")
    const credits = q.get("credits")
    // One read of the URL after hydration (the server render can't see it), not a render loop.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (isPresetId(demo)) setPresetId(demo)
    if (credits === "topup" || credits === "monthly" || credits === "yearly") setCreditsDialog({ open: true, pick: credits })
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [])

  const preset = getPreset(presetId)
  const planId = upgradedTo?.plan ?? preset.plan
  const added = (upgradedTo ? upgradedTo.carried : preset.added) + bonus
  const monthly = upgradedTo ? (getPlan(upgradedTo.plan).credits ?? 0) : preset.total - preset.added
  const total = monthly + added
  const used = Math.min(total, preset.used + spent - (upgradedTo?.usedBefore ?? 0))
  const remaining = total - used

  const value: DemoContext = {
    preset,
    setPreset: (id) => {
      setPresetId(id)
      setSpent(0)
      setBonus(0)
      setUpgradedTo(null)
      setCreditsDialog({ open: false })
      setNoticeDismissed(false)
      setPurchases([])
      setAutoTopUp(null)
    },
    planId,
    interval: upgradedTo?.interval ?? "monthly",
    used,
    total,
    added,
    remaining,
    status: meterStatus(used, total),
    ask: () => {
      if (remaining <= 0) return false
      setSpent((n) => n + 1)
      return true
    },
    topUp: (credits, price) => {
      setBonus((n) => n + credits)
      setNoticeDismissed(true)
      record(`Top-up · ${credits.toLocaleString("en-US")} credits`, price)
    },
    upgrade: (plan, interval, charged) => {
      setUpgradedTo({ plan, interval, carried: Math.min(added, remaining), usedBefore: preset.used + spent })
      setBonus(0)
      setNoticeDismissed(true)
      record(`${getPlan(plan).name}, ${interval} · upgrade, less unused days`, charged)
    },
    purchases,
    autoTopUp,
    setAutoTopUp,
    creditsDialog,
    openCredits: (pick) => setCreditsDialog({ open: true, pick }),
    closeCredits: () => setCreditsDialog((d) => ({ ...d, open: false })),
    noticeDismissed,
    dismissNotice: () => setNoticeDismissed(true),
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

/** The presenter's switch between account states. Tucked in the corner on purpose. */
export function DemoMenu() {
  const { preset, setPreset } = useDemo()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="fixed bottom-4 left-16 z-40 inline-flex cursor-pointer items-center gap-2 border border-input bg-background px-2.5 py-1.5 font-mono text-[length:var(--text-label)] tracking-mono text-muted-foreground hover:border-foreground hover:text-foreground">
        <SlidersHorizontal className="size-3" strokeWidth={1.5} />
        Demo: {preset.label}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" side="top" className="min-w-[260px]">
        <DropdownMenuLabel>Show the app as</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={preset.id} onValueChange={(v) => setPreset(v as DemoPresetId)}>
          {demoPresets.map((p) => (
            <DropdownMenuRadioItem key={p.id} value={p.id}>
              {p.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
