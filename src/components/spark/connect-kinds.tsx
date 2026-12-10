"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { Activity, Clapperboard, FileText, Images, Library, Sheet, Upload } from "lucide-react"
import { useDemo } from "@/components/spark/demo-provider"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { connectKinds, type ConnectKind } from "@/lib/workspace"

export const connectIcons: Record<ConnectKind["id"], React.ComponentType<{ className?: string }>> = {
  photos: Images,
  videos: Clapperboard,
  health: Activity,
  sheets: Sheet,
  docs: FileText,
  assets: Library,
}

/**
 * A row of buttons over the home's prompt box, one per kind of data: photo library, video library,
 * health and fitness (watch, workout and golf-shot exports), spreadsheets, documents, asset library. Each opens where that kind usually lives, plus Upload.
 * A member goes on to Connections; a visitor to sign-up, since connecting needs an account.
 */
export function ConnectKinds({ className }: { className?: string }) {
  const { preset } = useDemo()
  const visitor = preset.mode === "anonymous"
  const href = visitor ? "/signup?plan=free" : "/spark/connections"
  return (
    // On phones the row scrolls sideways, edge to edge, instead of wrapping into three rows.
    <div role="group" aria-label="Connect your data" className={cn("-mx-5 -my-1 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:my-0 sm:py-0 sm:flex-wrap sm:overflow-visible sm:px-0", className)}>
      {connectKinds.map((k) => {
        const Icon = connectIcons[k.id]
        return (
          <DropdownMenu key={k.id}>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" aria-label={k.title} className="shrink-0 data-[state=open]:bg-accent">
                <Icon />
                {k.label}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-[240px]">
              <DropdownMenuLabel className="type-key">{k.title}</DropdownMenuLabel>
              {k.sources.map((s) => (
                <DropdownMenuItem key={s} asChild>
                  <Link href={href}>{s}</Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href={visitor ? href : "/spark/data"}>
                  <Upload />
                  {k.upload}
                </Link>
              </DropdownMenuItem>
              <p className="px-2 pt-1 pb-1.5 type-label">{visitor ? "Free account needed to connect." : "Connectors are a concept."}</p>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      })}
    </div>
  )
}
