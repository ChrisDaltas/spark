"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUp, Plus } from "lucide-react"
import { cn } from "cn"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

/**
 * The prompt box, as in ChatGPT, Claude and Perplexity: a raised, rounded box with the text on top
 * and a toolbar row under it: add files on the left; what it costs and a round send button on the
 * right. The send button stays quiet until there is something to send. The text area grows with
 * what you type (up to about ten lines). Enter sends; Shift+Enter is a new line. Anything that
 * changes as you type (the closest example, a warning) goes in `hint`, under the box.
 */
function Composer({
  id,
  value,
  onValueChange,
  onSubmit,
  label,
  placeholder = "Ask Spark anything",
  disabled,
  rows = 1,
  addHref,
  cost,
  sendLabel = "Send",
  hint,
  inputRef,
  className,
}: {
  id: string
  value: string
  onValueChange: (value: string) => void
  onSubmit: () => void
  /** For screen readers; the box has no visible label. */
  label: string
  placeholder?: string
  disabled?: boolean
  /** Lines shown before you type. */
  rows?: number
  /** Where "Add files" goes. No button without it. */
  addHref?: string
  /** A quiet note beside the send button, e.g. "1 credit". */
  cost?: React.ReactNode
  sendLabel?: string
  /** A live line under the box. */
  hint?: React.ReactNode
  inputRef?: React.Ref<HTMLTextAreaElement>
  className?: string
}) {
  const empty = !value.trim()
  return (
    <div className={cn("grid gap-2", className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!disabled && !empty) onSubmit()
        }}
        className={cn(
          "rounded-xl border border-edge bg-control shadow-float transition-[border-color] focus-within:border-input",
          disabled && "opacity-60"
        )}
      >
        <label htmlFor={id} className="sr-only">
          {label}
        </label>
        <textarea
          id={id}
          ref={inputRef}
          rows={rows}
          value={value}
          disabled={disabled}
          onChange={(e) => onValueChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault()
              if (!disabled && !empty) onSubmit()
            }
          }}
          placeholder={placeholder}
          // field-sizing grows the box with the text but ignores `rows`, so hold the starting height here.
          style={{ minHeight: `calc(${rows}lh + 1.125rem)` }}
          className="block max-h-60 w-full resize-none bg-transparent px-4 pt-3.5 pb-1 type-body outline-none field-sizing-content placeholder:text-subtle-foreground disabled:cursor-not-allowed"
        />
        <div className="flex items-center gap-2 px-2.5 pb-2.5">
          {addHref && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href={addHref}
                  aria-label="Add files"
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-edge text-foreground hover:bg-accent"
                >
                  <Plus className="size-4" />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="top">Add files</TooltipContent>
            </Tooltip>
          )}
          <span className="ml-auto type-label">{cost}</span>
          <button
            type="submit"
            aria-label={sendLabel}
            disabled={disabled || empty}
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-control-primary transition-colors disabled:cursor-default disabled:bg-muted disabled:text-subtle-foreground disabled:shadow-none"
          >
            <ArrowUp className="size-4" />
          </button>
        </div>
      </form>
      {hint && (
        <p className="px-1 text-center type-label" aria-live="polite">
          {hint}
        </p>
      )}
    </div>
  )
}

export { Composer }
