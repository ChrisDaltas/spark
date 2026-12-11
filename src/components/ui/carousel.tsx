"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"

// A row that scrolls sideways: a few things in view, the next one cut by the edge so it is clear
// there is more. It scrolls by touch, trackpad and arrow keys by itself; the two buttons move it a
// page at a time and go quiet at either end. No autoplay, no dots, no loop.

type Ctx = {
  track: React.RefObject<HTMLUListElement | null>
  atStart: boolean
  atEnd: boolean
  measure: () => void
  label: string
}
const CarouselContext = React.createContext<Ctx | null>(null)

function useCarousel() {
  const ctx = React.useContext(CarouselContext)
  if (!ctx) throw new Error("Carousel parts must sit inside <Carousel>")
  return ctx
}

/** Holds one track and its controls. `label` names the row for a screen reader ("Brand"). */
function Carousel({ label, className, ...props }: React.ComponentProps<"div"> & { label: string }) {
  const track = React.useRef<HTMLUListElement>(null)
  const [ends, setEnds] = React.useState({ atStart: true, atEnd: false })
  const measure = React.useCallback(() => {
    const el = track.current
    if (!el) return
    const atStart = el.scrollLeft <= 1
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1
    setEnds((e) => (e.atStart === atStart && e.atEnd === atEnd ? e : { atStart, atEnd }))
  }, [])
  return (
    <CarouselContext value={{ track, measure, label, ...ends }}>
      <div data-slot="carousel" className={cn("grid min-w-0 gap-5", className)} {...props} />
    </CarouselContext>
  )
}

/** Previous and next. They sit in the row's header, on the right. */
function CarouselControls({ className, ...props }: React.ComponentProps<"div">) {
  const { track, atStart, atEnd, label } = useCarousel()
  const page = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" })
  }
  return (
    <div data-slot="carousel-controls" className={cn("flex shrink-0 items-center gap-2", className)} {...props}>
      <Button type="button" size="icon-sm" variant="outline" aria-label={`${label}: previous`} disabled={atStart} onClick={() => page(-1)}>
        <ArrowLeft />
      </Button>
      <Button type="button" size="icon-sm" variant="outline" aria-label={`${label}: next`} disabled={atEnd} onClick={() => page(1)}>
        <ArrowRight />
      </Button>
    </div>
  )
}

/** The scrolling row. On a phone it runs to both screen edges; items snap to its left edge. */
function CarouselTrack({ className, ...props }: React.ComponentProps<"ul">) {
  const { track, measure, label } = useCarousel()
  React.useEffect(() => {
    const el = track.current
    if (!el) return
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [track, measure])
  return (
    <ul
      ref={track}
      data-slot="carousel-track"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onScroll={measure}
      className={cn(
        "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-1 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden",
        className
      )}
      {...props}
    />
  )
}

/** One thing in the row. Give it a width (`w-112`); it never shrinks. */
function CarouselItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="carousel-item" className={cn("min-w-0 shrink-0 snap-start", className)} {...props} />
}

export { Carousel, CarouselControls, CarouselItem, CarouselTrack }
