"use client"

import * as React from "react"
import { cn } from "cn"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

/**
 * Tag chips: a single-choice filter row (All, Operations, Finance…), the GrowAI kit's filter pills.
 * A 1px edge on the field fill, a stronger edge on hover, a solid ink fill with a light label when
 * chosen (inverted in dark, so it never sinks into the page). Square on paper (input edge, ink
 * hover); 8px, quiet edge and a hairline lift in the tool. Scrolls sideways instead of wrapping.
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
      className={cn("-m-1 flex gap-1.5 overflow-x-auto p-1 [scrollbar-width:none]", className)}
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
        "group/chip inline-flex h-8 shrink-0 cursor-pointer rounded-md items-center gap-1.5 border border-chip-edge bg-field-fill px-3 type-ui text-[length:var(--text-caption)] whitespace-nowrap shadow-control",
        "hover:border-edge-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:bg-(image:--control-sheen) data-[state=on]:text-background data-[state=on]:shadow-control-primary",
        "disabled:pointer-events-none disabled:opacity-45",
        className
      )}
      {...props}
    >
      {children}
      {count !== undefined && (
        <span className="text-[length:var(--text-label)] text-chip-count group-data-[state=on]/chip:text-inherit group-data-[state=on]/chip:opacity-60">
          {count}
        </span>
      )}
    </ToggleGroupPrimitive.Item>
  )
}

export { ChipGroup, Chip }
