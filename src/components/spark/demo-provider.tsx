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
import { demoPresets, getPreset, type DemoPreset, type DemoPresetId } from "@/lib/demo"

type DemoContext = {
  preset: DemoPreset
  setPreset: (id: DemoPresetId) => void
  used: number
  total: number
  added: number
  remaining: number
  status: MeterStatus
  /** Spend one credit (or one free question). Returns false when there is none left. */
  ask: () => boolean
}

const Ctx = React.createContext<DemoContext | null>(null)

export function useDemo() {
  const ctx = React.useContext(Ctx)
  if (!ctx) throw new Error("useDemo must be used inside <DemoProvider>")
  return ctx
}

/** Holds the mock account state for the Spark screens, so the credit bar and the chat agree. */
export function DemoProvider({ initial = "anonymous", children }: { initial?: DemoPresetId; children: React.ReactNode }) {
  const [presetId, setPresetId] = React.useState<DemoPresetId>(initial)
  const [spent, setSpent] = React.useState(0)
  const preset = getPreset(presetId)
  const used = Math.min(preset.total, preset.used + spent)
  const remaining = preset.total - used

  const value: DemoContext = {
    preset,
    setPreset: (id) => {
      setPresetId(id)
      setSpent(0)
    },
    used,
    total: preset.total,
    added: preset.added,
    remaining,
    status: meterStatus(used, preset.total),
    ask: () => {
      if (remaining <= 0) return false
      setSpent((n) => n + 1)
      return true
    },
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
