"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Check } from "lucide-react"
import { useDemo } from "@/components/spark/demo-provider"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { connect } from "@/lib/connected"
import { saveProject, sourceProject } from "@/lib/projects"
import { FREE_QUESTIONS } from "@/lib/demo"
import { getPlan } from "@/lib/plans"
import { Spinner } from "@/components/ui/spinner"
import { connectLabel, type Source } from "@/lib/workspace"

const CONNECT_MS = 1100

/** The device this is open on, as one of a photo library's `from` options, so it starts picked. */
function thisDevice() {
  const ua = typeof navigator === "undefined" ? "" : navigator.userAgent
  if (/iPhone|iPad/.test(ua)) return "iPhone or iPad"
  if (/Android/.test(ua)) return "Android phone"
  if (/Windows/.test(ua)) return "Windows PC"
  if (/Mac/.test(ua)) return "Mac"
  return undefined
}

function Body({ source, onClose, onConnected }: { source: Source; onClose: () => void; onConnected?: () => void }) {
  const router = useRouter()
  const { preset, planId } = useDemo()
  const visitor = preset.mode === "anonymous"
  const plan = getPlan(planId)
  const free = getPlan("free")
  const here = React.useMemo(() => source.from?.find((f) => f === thisDevice()), [source])
  const [from, setFrom] = React.useState(here ?? source.from?.[0])
  const [album, setAlbum] = React.useState("0")
  const [busy, setBusy] = React.useState(false)
  const picked = source.albums?.[Number(album)]
  const includes = visitor
    ? [source.tryLimit, `${FREE_QUESTIONS} free tries to see what it finds`, "No account and no card"]
    : [
        `${plan.storage} for everything you connect`,
        plan.credits ? `${plan.credits.toLocaleString("en-US")} credits a week. A search or a thing you make is 1 credit.` : plan.creditsLabel,
      ]
  const go = () => {
    setBusy(true)
    window.setTimeout(() => {
      connect({ id: source.id, from, album: picked?.name, items: picked?.items })
      // A source with numbers of its own becomes a project: its dashboard is built on the first visit.
      if (source.dashboard) saveProject(sourceProject(source, from))
      onClose()
      if (onConnected) onConnected()
      else router.push(`/spark/my/${source.id}`)
    }, CONNECT_MS)
  }
  return (
    <DialogContent className="sm:max-w-110">
      <DialogHeader>
        <DialogTitle>{connectLabel(source)}</DialogTitle>
        <DialogDescription>{source.what}</DialogDescription>
      </DialogHeader>
      <div className="grid gap-3 rounded-lg border bg-muted p-4">
        <p className="type-body-sm font-medium">{visitor ? "Free to try" : `On your ${plan.name} plan`}</p>
        <ul className="grid gap-2">
          {includes.map((line) => (
            <li key={line} className="flex gap-2 type-body-sm">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              {line}
            </li>
          ))}
        </ul>
      </div>
      {source.from && (
        <div className="grid gap-2">
          <Label htmlFor="source-from">Connect from</Label>
          <Select value={from} onValueChange={setFrom}>
            <SelectTrigger id="source-from" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {source.from.map((f) => (
                <SelectItem key={f} value={f}>
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {here && from === here && <p className="type-label">Picked for the device you&apos;re on.</p>}
        </div>
      )}
      {source.albums && (
        <fieldset className="grid gap-2">
          <legend className="mb-2 type-label">{visitor ? "Pick an album to start with" : "Start with"}</legend>
          <RadioGroup value={album} onValueChange={setAlbum} className="gap-0 divide-y overflow-hidden rounded-lg border">
            {source.albums.map((a, i) => (
              <label key={a.name} className="flex h-11 cursor-pointer items-center gap-3 px-4 hover:bg-accent">
                <RadioGroupItem value={String(i)} />
                <span className="flex-1 type-body-sm">{a.name}</span>
                <span className="type-label tabular-nums">{a.items} items</span>
              </label>
            ))}
          </RadioGroup>
        </fieldset>
      )}
      <p className="type-body-sm text-muted-foreground">
        {visitor
          ? `Want all of it, kept up to date? A free account adds ${free.storage} and ${free.credits} credits a week.`
          : `It shows up in the left menu${source.dashboard ? ` as a project named ${from ?? source.name}` : ` as ${source.name}`}.`}
      </p>
      <DialogFooter className="sm:items-center">
        <p className="type-label sm:mr-auto sm:max-w-37.5">Its own permission step is skipped in this demo.</p>
        <Button asChild variant="outline">
          <Link href={visitor ? "/pricing" : "/spark/billing"}>See plans</Link>
        </Button>
        <Button variant="brand" onClick={go} disabled={busy} aria-live="polite">
          {busy && <Spinner />}
          {busy ? "Connecting…" : "Connect"}
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}

/**
 * Connecting a personal source (decided Dec 9, 2026): free, and no account needed. Says what you
 * can bring in to try it, asks which device or service it comes from (a photo library starts on
 * the device you're using), lets a photo library pick one album, then connects and opens the
 * source's own page (or, with `onConnected`, stays where it was opened). A source with numbers of
 * its own becomes a project. Sign-up is offered once there's something worth keeping, not before.
 */
export function SourceDialog({ source, onClose, onConnected }: { source: Source | null; onClose: () => void; onConnected?: () => void }) {
  return (
    <Dialog open={source !== null} onOpenChange={(o) => !o && onClose()}>
      {source && <Body key={source.id} source={source} onClose={onClose} onConnected={onConnected} />}
    </Dialog>
  )
}
