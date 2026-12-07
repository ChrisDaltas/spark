"use client"

import Link from "next/link"
import { Logo } from "@/components/brand/logo"
import { CreditBar } from "@/components/spark/credit-bar"
import { useDemo } from "@/components/spark/demo-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

/** The app's top bar: logo, two links, the credit bar, and sign-up (or the account) on the right. */
export function AppBar() {
  const { preset } = useDemo()
  const visitor = preset.mode === "anonymous"
  return (
    <header className="sticky top-0 z-40 border-b border-foreground bg-background">
      <div className="flex h-14 items-center gap-3 px-4 sm:gap-6 sm:px-6">
        <Link href="/spark" aria-label="Spark home" className="flex shrink-0 items-center gap-3">
          <Logo />
          <Badge variant="outline" className="hidden sm:inline-flex">Spark</Badge>
        </Link>
        <nav aria-label="App" className="hidden items-center gap-5 md:flex">
          <Link href="/spark" className="text-sm underline-offset-[3px] hover:underline">
            Examples
          </Link>
          <Link href="/pricing" className="text-sm underline-offset-[3px] hover:underline">
            Pricing
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <CreditBar />
          {visitor ? (
            <>
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                <Link href="/signup">Sign in</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/signup?plan=free">Sign up free</Link>
              </Button>
            </>
          ) : (
            <span
              aria-label="Account"
              className="inline-flex size-8 items-center justify-center rounded-full bg-foreground text-xs font-medium text-background"
            >
              AK
            </span>
          )}
        </div>
      </div>
    </header>
  )
}
