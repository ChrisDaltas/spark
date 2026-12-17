"use client"

import * as React from "react"
import { cn } from "cn"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

// Choice list: a radio group drawn as stacked rows (pick one plan, one pack, one option).
// Row: 1px --border, a stronger edge on hover (ink on paper), ink when chosen. The chosen row can open extra controls below.
// 12px in the tool (a card inside a 16px dialog); anything nested in a row takes 8.

const ChoiceCtx = React.createContext<string | undefined>(undefined)

function ChoiceGroup({
  value,
  defaultValue,
  onValueChange,
  className,
  ...props
}: React.ComponentProps<typeof RadioGroup>) {
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  return (
    <ChoiceCtx.Provider value={current}>
      <RadioGroup
        data-slot="choice-group"
        value={current}
        onValueChange={(v) => {
          setInternal(v)
          onValueChange?.(v)
        }}
        className={cn("gap-2", className)}
        {...props}
      />
    </ChoiceCtx.Provider>
  )
}

function ChoiceItem({
  value,
  title,
  description,
  badge,
  aside,
  children,
  disabled,
  className,
}: {
  value: string
  title: React.ReactNode
  description?: React.ReactNode
  /** A tag beside the title, e.g. "Recommended". */
  badge?: React.ReactNode
  /** Right column, usually the price. */
  aside?: React.ReactNode
  /** Shown under the row only while it is chosen. */
  children?: React.ReactNode
  /** Can't be chosen right now. Say why in the description. */
  disabled?: boolean
  className?: string
}) {
  const id = React.useId()
  const checked = React.useContext(ChoiceCtx) === value
  return (
    <div
      data-slot="choice"
      data-state={checked ? "checked" : "unchecked"}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "rounded-lg border border-border hover:border-edge-hover data-[state=checked]:border-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
        className
      )}
    >
      <label htmlFor={id} className="grid cursor-pointer grid-cols-[16px_1fr_auto] items-start gap-x-3 px-4 py-3.5">
        <RadioGroupItem id={id} value={value} disabled={disabled} className="mt-0.75" />
        <span className="grid gap-1">
          <span className="flex flex-wrap items-center gap-2 type-heading-sm">
            {title}
            {badge}
          </span>
          {description && <span className="type-body-sm text-muted-foreground">{description}</span>}
        </span>
        {aside && <span className="grid justify-items-end gap-1 text-right">{aside}</span>}
      </label>
      {checked && children && <div className="grid gap-4 px-4 pb-4 pl-11">{children}</div>}
    </div>
  )
}

/** Price in the aside: amount on top, small label under it. */
function ChoicePrice({
  amount,
  note,
  was,
  off,
}: {
  amount: React.ReactNode
  note?: React.ReactNode
  /** The list price this one replaces, struck through before it. */
  was?: React.ReactNode
  /** What is off the list price ("20% off"). Follows the note; on phones it takes its own line, so the price column stays narrow. */
  off?: React.ReactNode
}) {
  return (
    <>
      {was ? (
        <span className="flex items-baseline justify-end gap-1.5 type-heading-sm tabular-nums">
          <s className="type-label font-normal">
            <span className="sr-only">List price </span>
            {was}
          </s>
          {amount}
        </span>
      ) : (
        <span className="type-heading-sm tabular-nums">{amount}</span>
      )}
      {(note || off) && (
        <span className="type-label">
          {note}
          {off && (
            <span className="max-sm:block">
              {note && <span className="max-sm:hidden"> · </span>}
              {off}
            </span>
          )}
        </span>
      )}
    </>
  )
}

export { ChoiceGroup, ChoiceItem, ChoicePrice }
