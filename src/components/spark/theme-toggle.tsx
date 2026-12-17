"use client"

import { Moon, Sun } from "lucide-react"
import { useDark, useTheme } from "@/components/spark/appearance"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

/**
 * One click between light and dark, for a bar with no account menu (the cover page and the plan).
 * It shows where a click goes: a moon in light, a sun in dark. The choice is the same setting the
 * account menu's Appearance list changes, so it carries into the product.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const [, setTheme] = useTheme()
  const dark = useDark()
  const label = dark ? "Switch to light mode" : "Switch to dark mode"
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon-sm" aria-label={label} className={className} onClick={() => setTheme(dark ? "light" : "dark")}>
          {dark ? <Sun /> : <Moon />}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  )
}
