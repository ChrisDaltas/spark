import { cn } from "cn"

/** Graphon Labs lockup, pulled from graphon.ai. Swaps to the white lockup in dark mode. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/graphon-lockup-black.svg" alt="Graphon Labs" className="block h-8 w-auto dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/graphon-lockup-white.svg" alt="" aria-hidden className="hidden h-8 w-auto dark:block" />
    </span>
  )
}
