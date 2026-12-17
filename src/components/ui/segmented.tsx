"use client"

import * as React from "react"
import { cn } from "cn"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

// The Monthly / Yearly control: an edged strip, the selected segment filled with ink. On paper the
// segments fill the strip edge to edge (graphon.ai); in the tool it is the GrowAI kit's raised strip,
// 40 tall, with a 2px inner gap and 6px ink pills (light pills in dark, so the choice stays visible).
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
      className={cn("inline-flex overflow-hidden rounded-md border border-edge bg-control p-(--size-segmented-inset) shadow-control", className)}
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
        "inline-flex h-[calc(var(--spacing)*9.5_-_var(--size-segmented-inset)*2)] cursor-pointer items-center justify-center gap-2 rounded-sm px-4.5 text-sm font-medium text-foreground hover:bg-accent focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring-inset disabled:pointer-events-none disabled:opacity-45 data-[state=on]:bg-primary data-[state=on]:bg-(image:--control-sheen) data-[state=on]:text-primary-foreground data-[state=on]:shadow-control-primary",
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
        "rounded-xs bg-hue-green-soft px-1.5 py-0.75 text-[length:var(--text-label)] leading-none font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Segmented, SegmentedItem, SegmentedNote }
