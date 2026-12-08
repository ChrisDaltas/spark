"use client"

import * as React from "react"
import { Check, ChevronDown, FileText, MessageSquareText, Search } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getMode, modes, type SparkMode } from "@/lib/spark-modes"

export const modeIcon: Record<SparkMode, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  ask: MessageSquareText,
  search: Search,
  research: FileText,
}

/**
 * The kind of question, picked in the composer's footer (Mistral, Copilot, Devin, Grok): a small
 * "Ask ▾" button, and a menu with each kind's icon, name, one line on what it gives back and its cost.
 * It's a setting on the question, not a place to go, so it isn't in the side nav.
 */
export function ModePicker({ value, onChange }: { value: SparkMode; onChange: (mode: SparkMode) => void }) {
  const current = getMode(value)
  const CurrentIcon = modeIcon[current.id]
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Kind of question: ${current.label}`}
        className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 border border-border px-2.5 type-ui hover:bg-accent data-[state=open]:bg-accent"
      >
        <CurrentIcon className="size-4" strokeWidth={1.5} />
        {current.label}
        <ChevronDown className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" side="top" className="w-[300px]">
        {modes.map((m) => {
          const Icon = modeIcon[m.id]
          const selected = m.id === value
          return (
            <DropdownMenuItem key={m.id} onSelect={() => onChange(m.id)} className="items-start gap-3 px-3 py-2.5">
              <Icon className="mt-0.5 size-4" strokeWidth={1.5} />
              <span className="grid min-w-0 flex-1 gap-0.5">
                <span className="type-ui">{m.label}</span>
                <span className="type-body-sm text-muted-foreground">{m.blurb}</span>
                <span className="type-label">{m.cost}</span>
              </span>
              {selected && <Check className="mt-0.5 size-4 text-foreground" strokeWidth={1.5} />}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** For /design-system: the picker on its own, holding its own choice. */
export function ModePickerDemo() {
  const [mode, setMode] = React.useState<SparkMode>("ask")
  return <ModePicker value={mode} onChange={setMode} />
}
