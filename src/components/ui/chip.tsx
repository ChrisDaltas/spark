"use client"

import * as React from "react"
import { cn } from "cn"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

/**
 * Tag chips: a single-choice filter row (All, Operations, Finance…). Square, like everything else:
 * 1px input edge, ink edge on hover, ink fill when chosen. Scrolls sideways instead of wrapping.
 */
function ChipGroup({
  value,
  defaultValue,
  onValueChange,
  children,
  className,
  "aria-label": ariaLabel,
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  children: React.ReactNode
  className?: string
  "aria-label"?: string
}) {
  // One chip is always chosen: clicking the chosen one again does nothing.
  const [inner, setInner] = React.useState(defaultValue ?? "")
  return (
    <ToggleGroupPrimitive.Root
      data-slot="chip-group"
      type="single"
      aria-label={ariaLabel}
      value={value ?? inner}
      onValueChange={(next) => {
        if (!next) return
        setInner(next)
        onValueChange?.(next)
      }}
      className={cn("-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none]", className)}
    >
      {children}
    </ToggleGroupPrimitive.Root>
  )
}

function Chip({ className, count, children, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Item> & { count?: number }) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="chip"
      className={cn(
        "inline-flex h-8 shrink-0 cursor-pointer rounded-md items-center gap-1.5 border border-input bg-background px-3 type-ui text-[length:var(--text-caption)] whitespace-nowrap",
        "hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
        "data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background",
        "disabled:pointer-events-none disabled:opacity-45",
        className
      )}
      {...props}
    >
      {children}
      {count !== undefined && <span className="text-[length:var(--text-label)] opacity-60">{count}</span>}
    </ToggleGroupPrimitive.Item>
  )
}

export { ChipGroup, Chip }
