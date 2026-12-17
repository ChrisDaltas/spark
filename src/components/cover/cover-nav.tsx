import Link from "next/link"
import { SparkLockup } from "@/components/brand/spark-logo"
import { Button } from "@/components/ui/button"
import { concept } from "@/lib/concept"

const links = [
  { href: "/spark", label: "Product demo" },
  { href: "/brand", label: "Brand" },
  { href: "/design-system", label: "Design system" },
  { href: "/prd", label: "PRD" },
]

/** The bar across the cover page and the PRD: the lockup, who it is for, and the four ways in. */
export function CoverNav({ current }: { current?: string }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-veil backdrop-blur-sm">
      <div className="wrap flex h-14 items-center gap-3">
        <Link href="/" aria-label="Spark concept, home" className="flex shrink-0 items-center">
          <SparkLockup className="text-[length:var(--text-cta)]" markClassName="text-brand" />
        </Link>
        <span className="hidden truncate type-label leading-none sm:inline">A concept for {concept.madeFor}</span>
        <nav aria-label="Concept" className="ml-auto flex items-center gap-1">
          {links.map((l) => (
            <Button key={l.href} asChild size="sm" variant={l.href === current ? "secondary" : "ghost"} className={l.href === "/spark" ? undefined : "hidden sm:inline-flex"}>
              <Link href={l.href} aria-current={l.href === current ? "page" : undefined}>
                {l.label}
              </Link>
            </Button>
          ))}
        </nav>
      </div>
    </header>
  )
}

/** The closing line on both pages: who made it, for whom, when, and that it is a concept. */
export function CoverFooter() {
  return (
    <footer className="border-t">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6">
        <span className="type-body-sm">
          Made for {concept.madeFor} by {concept.author} · {concept.date}
        </span>
        <span className="type-label">A concept. Not an official Graphon product.</span>
      </div>
    </footer>
  )
}
