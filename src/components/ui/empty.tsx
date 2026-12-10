import { cn } from "cn"

/**
 * An empty or blocked moment: nothing here yet, nothing found, something went wrong, not
 * connected. One icon (ink, 32px; the Spark mark for first-run), a `type-heading-lg` title, one
 * muted line, then at most one primary action and one quiet one. Centred in the space it fills.
 * `size="sm"` is for panes and cards: 24px icon, `type-heading-sm` title.
 */
function Empty({
  icon,
  title,
  description,
  size = "default",
  heading: Heading = "p",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  size?: "default" | "sm"
  /** `h1` when the empty state is the whole page. */
  heading?: "h1" | "h2" | "p"
}) {
  return (
    <div
      data-slot="empty"
      data-size={size}
      className={cn(
        "mx-auto grid w-full max-w-[480px] content-center justify-items-center text-center",
        size === "sm" ? "gap-3 px-4 py-8 [&>svg]:size-6" : "gap-4 px-5 py-16 [&>svg]:size-8",
        className
      )}
      {...props}
    >
      {icon}
      <div className={cn("grid", size === "sm" ? "gap-1" : "gap-2")}>
        <Heading className={size === "sm" ? "type-heading-sm" : "type-heading-lg"}>{title}</Heading>
        {description && <p className="type-body-sm text-muted-foreground">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center justify-center gap-2">{children}</div>}
    </div>
  )
}

export { Empty }
