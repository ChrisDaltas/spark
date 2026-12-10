import { cn } from "cn"

/**
 * A placeholder for content that is on its way: a `--muted` block that pulses (still under
 * reduced motion). Give it the size of what it stands for (`h-4 w-40` for a line, `size-8
 * rounded-full` for an avatar) so nothing jumps when the content lands.
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("animate-pulse rounded-sm bg-muted motion-reduce:animate-none", className)}
      {...props}
    />
  )
}

export { Skeleton }
