import Link from "next/link"
import { cn } from "cn"
import { Logo } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"

const SITE = "https://graphon.ai"

// Same items, same order as graphon.ai. Pages this concept doesn't rebuild open the live site.
const links = [
  { label: "Industries", href: `${SITE}/industries` },
  { label: "Benchmarks", href: `${SITE}/#benchmarks` },
  { label: "Pricing", href: "/pricing" },
  { label: "Research", href: `${SITE}/blog` },
  { label: "Docs", href: "https://docs.graphon.ai/" },
  { label: "Company", href: `${SITE}/about` },
]

/**
 * Marketing nav, as on graphon.ai, with one change for self-serve: the filled button is
 * "Try Spark" (straight into the product, no sign-up) and "Book a demo" becomes the outline.
 */
export function SiteNav({ current }: { current?: string }) {
  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-sm">
      <div className="wrap flex h-[60px] items-center gap-8">
        <Link href="/" aria-label="Graphon home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {links.map((l) => {
            const internal = l.href.startsWith("/")
            const isCurrent = l.href === current
            const cls = cn(
              "text-sm underline-offset-[3px] hover:underline",
              isCurrent && "underline decoration-foreground"
            )
            return internal ? (
              <Link key={l.label} href={l.href} aria-current={isCurrent ? "page" : undefined} className={cls}>
                {l.label}
              </Link>
            ) : (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={cls}>
                {l.label}
              </a>
            )
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <a href={`${SITE}/trial-request`} target="_blank" rel="noreferrer">
              Book a demo
            </a>
          </Button>
          <Button asChild size="sm">
            <Link href="/spark">Try Spark</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
