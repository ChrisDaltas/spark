import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { LiveFrame } from "@/components/design-system/templates"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselControls, CarouselItem, CarouselTrack } from "@/components/ui/carousel"

// One part of the project as a row of snapshots that scrolls sideways. Each snapshot is the real
// page, drawn small and live, and opens that page; the button in the row's header opens the whole part.
// Both open in a new tab, so the cover page stays open to come back to.

export type Shot = {
  /** Where the snapshot goes when pressed. */
  href: string
  title: string
  what: string
  /** A picture instead of a live page (the brand kit). */
  img?: string
  /** The page to draw, when it differs from `href` (an email's own HTML). */
  src?: string
}

export type Work = {
  id: string
  title: string
  note: string
  open: { href: string; label: string }
  /** Screens are drawn at 1440 by 900; letters (emails) at 640 by 860. */
  shape?: "screen" | "letter"
  shots: Shot[]
}

const size = {
  screen: { width: 1440, height: 900, item: "w-[84%] sm:w-112", img: "aspect-[16/10]" },
  letter: { width: 640, height: 860, item: "w-[62%] sm:w-64", img: "aspect-[32/43]" },
}

export function WorkRow({ work, className }: { work: Work; className?: string }) {
  const s = size[work.shape ?? "screen"]
  return (
    <section id={work.id} aria-labelledby={`${work.id}-title`} className={cn("scroll-mt-14 border-t", className)}>
      <Carousel label={work.title} className="wrap pt-8 pb-12">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div className="grid gap-1">
            <h2 id={`${work.id}-title`} className="type-heading-lg">
              {work.title}
            </h2>
            <p className="max-w-measure type-body-sm text-muted-foreground">{work.note}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild size="sm" variant="outline">
              <Link href={work.open.href} target="_blank">
                {work.open.label} <ArrowRight className="translate-y-px" />
              </Link>
            </Button>
            <CarouselControls />
          </div>
        </div>
        <CarouselTrack>
          {work.shots.map((shot) => (
            <CarouselItem key={shot.href + shot.title} className={s.item}>
              <Link
                href={shot.href}
                target="_blank"
                className="group grid h-full content-start gap-3 rounded-lg border bg-card p-3 hover:border-edge focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {shot.img ? (
                  <span className={cn("relative block overflow-hidden rounded-md border bg-muted", s.img)}>
                    <Image src={shot.img} alt="" fill sizes="420px" className="object-cover" />
                  </span>
                ) : (
                  <LiveFrame src={shot.src ?? shot.href} width={s.width} height={s.height} title={`${shot.title}, live preview`} className="rounded-md" />
                )}
                <span className="grid gap-0.5 px-1 pb-1">
                  <span className="flex items-center justify-between gap-3 type-heading-sm">
                    {shot.title}
                    <ArrowRight className="size-4 shrink-0 translate-y-px text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </span>
                  <span className="type-body-sm text-muted-foreground">{shot.what}</span>
                </span>
              </Link>
            </CarouselItem>
          ))}
        </CarouselTrack>
      </Carousel>
    </section>
  )
}
