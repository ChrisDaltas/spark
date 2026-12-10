"use client"

import * as React from "react"
import { cn } from "cn"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

// The site's Monthly / Yearly control: an ink-edged strip, selected segment filled with ink.
function Segmented({
  className,
  value,
  defaultValue,
  onValueChange,
  children,
  "aria-label": ariaLabel,
}: {
  className?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  children: React.ReactNode
  "aria-label"?: string
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? "")
  const current = value ?? internal
  return (
    <ToggleGroupPrimitive.Root
      data-slot="segmented"
      type="single"
      aria-label={ariaLabel}
      value={current}
      // A segmented control always keeps a selection: ignore the "deselect" event.
      onValueChange={(next) => {
        if (!next) return
        setInternal(next)
        onValueChange?.(next)
      }}
      className={cn("inline-flex overflow-hidden rounded-md border border-edge", className)}
    >
      {children}
    </ToggleGroupPrimitive.Root>
  )
}

function SegmentedItem({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="segmented-item"
      className={cn(
        "inline-flex h-[38px] cursor-pointer items-center justify-center gap-2 px-[18px] text-sm font-medium text-foreground hover:bg-accent focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-45 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground",
        className
      )}
      {...props}
    />
  )
}

// Small note inside a segment, e.g. "2 months free".
function SegmentedNote({ className, ...props }: React.ComponentProps<"small">) {
  return (
    <small
      data-slot="segmented-note"
      className={cn(
        "rounded-xs bg-success/15 px-1.5 py-[3px] text-[length:var(--text-label)] leading-none font-medium text-current in-data-[state=on]:bg-success/30",
        className
      )}
      {...props}
    />
  )
}

export { Segmented, SegmentedItem, SegmentedNote }
