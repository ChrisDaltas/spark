"use client"

import * as React from "react"
import { Segmented, SegmentedItem } from "@/components/ui/segmented"

const widths = { desktop: 680, phone: 375 } as const

/** The email in an iframe, so none of the app's CSS leaks in. Grows to the email's height. */
export function EmailViewer({ id, subject }: { id: string; subject: string }) {
  // Narrow screens start on the phone width until someone picks one.
  const narrow = React.useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(max-width: 719px)")
      mq.addEventListener("change", onChange)
      return () => mq.removeEventListener("change", onChange)
    },
    () => window.matchMedia("(max-width: 719px)").matches,
    () => false
  )
  const [chosen, setWidth] = React.useState<keyof typeof widths | null>(null)
  const width = chosen ?? (narrow ? "phone" : "desktop")
  const [height, setHeight] = React.useState(1600)
  const ref = React.useRef<HTMLIFrameElement>(null)

  const fit = React.useCallback(() => {
    const doc = ref.current?.contentDocument
    if (doc?.body) setHeight(doc.body.scrollHeight) // body, not <html>: <html> never reports less than the frame
  }, [])

  // The iframe can finish loading before React attaches onLoad, so also measure after mount,
  // and keep measuring while web fonts settle.
  React.useEffect(() => {
    const frame = ref.current
    if (!frame) return
    let observer: ResizeObserver | undefined
    const watch = () => {
      const body = frame.contentDocument?.body
      if (!body) return
      fit()
      observer?.disconnect()
      observer = new ResizeObserver(fit)
      observer.observe(body)
    }
    if (frame.contentDocument?.readyState === "complete") watch()
    frame.addEventListener("load", watch)
    return () => {
      frame.removeEventListener("load", watch)
      observer?.disconnect()
    }
  }, [fit, id, width])

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented aria-label="Preview width" value={width} onValueChange={(v) => setWidth(v as keyof typeof widths)}>
          <SegmentedItem value="desktop">Desktop</SegmentedItem>
          <SegmentedItem value="phone">Phone</SegmentedItem>
        </Segmented>
        <span className="label-mono">{widths[width]}px wide</span>
      </div>
      <div className="overflow-x-auto border border-input bg-muted py-6">
        <iframe
          ref={ref}
          key={`${id}-${width}`}
          src={`/emails/${id}/html`}
          title={subject}
          className="mx-auto block border-0 bg-background"
          style={{ width: widths[width], height }}
        />
      </div>
    </div>
  )
}
