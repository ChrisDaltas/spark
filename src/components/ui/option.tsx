"use client"

import * as React from "react"
import { cn } from "cn"
import { CheckIcon } from "lucide-react"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

/**
 * Options: "choose all that apply" answers, for onboarding questions. Two looks, one behavior:
 * OptionChip (icon + short label, wraps) and OptionCard (check box + title + one line).
 * Multi-select. Chosen must be unmistakable in light and dark: a chip fills solid ink (like the
 * filter chips), a card gets a 2px ink edge and a filled check box.
 */
function OptionGroup({
  value,
  defaultValue,
  onValueChange,
  className,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
}: {
  value?: string[]
  /** Starting choices, when the parent doesn't hold the value. */
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  className?: string
  children: React.ReactNode
  "aria-label"?: string
  "aria-labelledby"?: string
}) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="option-group"
      type="multiple"
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      className={className}
    >
      {children}
    </ToggleGroupPrimitive.Root>
  )
}

const base =
  "cursor-pointer border border-border bg-control text-foreground shadow-control transition-[border-color,background-color] hover:border-edge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:pointer-events-none disabled:opacity-45 data-[state=on]:shadow-none"

function OptionChip({
  icon: Icon,
  className,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> & { icon?: React.ComponentType<{ className?: string; strokeWidth?: number }> }) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="option-chip"
      className={cn(
        base,
        "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground",
        className
      )}
      {...props}
    >
      {Icon && <Icon className="size-4 shrink-0" />}
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

function OptionCard({
  title,
  description,
  className,
  ...props
}: Omit<React.ComponentProps<typeof ToggleGroupPrimitive.Item>, "title" | "children"> & {
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="option-card"
      className={cn(
        base,
        "group/option grid grid-cols-[16px_1fr] items-start gap-x-3 rounded-lg px-4 py-3.5 text-left data-[state=on]:border-foreground data-[state=on]:ring-1 data-[state=on]:ring-foreground",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className="mt-[3px] grid size-4 place-content-center rounded-xs border border-input bg-background text-primary-foreground group-data-[state=on]/option:border-primary group-data-[state=on]/option:bg-primary"
      >
        <CheckIcon className="size-3.5 opacity-0 group-data-[state=on]/option:opacity-100" strokeWidth={2} />
      </span>
      <span className="grid gap-0.5">
        <span className="type-heading-sm">{title}</span>
        {description && <span className="type-body-sm text-muted-foreground">{description}</span>}
      </span>
    </ToggleGroupPrimitive.Item>
  )
}

export { OptionGroup, OptionChip, OptionCard }
