import { Check, ChevronDown } from "lucide-react"
import { cn } from "cn"

/**
 * A picture of the Select with its list open. The real list locks the page while it is open, so
 * the reference draws it from the same classes as select.tsx (SelectContent, SelectItem). If you
 * change one, change the other.
 */
export function SelectListOpen({ className }: { className?: string }) {
  const items = [
    { label: "Free · 100 credits", state: "rest" },
    { label: "Personal · 500 credits", state: "checked" },
    { label: "Team · 25,000 credits", state: "highlight" },
    { label: "Business · 100,000 credits", state: "rest" },
    { label: "Enterprise · talk to us", state: "disabled" },
  ]
  return (
    <div aria-hidden className={cn("grid w-65 gap-1", className)}>
      <div className="flex h-10 items-center justify-between gap-2 rounded-md border border-foreground bg-background px-3 text-[length:var(--text-field)] outline-1 outline-foreground">
        Personal · 500 credits
        <ChevronDown className="size-4 opacity-45" />
      </div>
      <div className="rounded-md border border-edge bg-popover p-1 text-popover-foreground shadow-float">
        <p className="px-2 py-1.5 type-label">Plan</p>
        {items.map((item) => (
          <div
            key={item.label}
            className={cn(
              "relative flex w-full items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm",
              item.state === "highlight" && "bg-accent text-accent-foreground",
              item.state === "disabled" && "opacity-45"
            )}
          >
            {item.label}
            {item.state === "checked" && (
              <span className="absolute right-2 flex size-3.5 items-center justify-center">
                <Check className="size-4" />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
