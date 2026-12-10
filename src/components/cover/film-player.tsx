"use client"

import * as React from "react"
import Image from "next/image"
import { Play } from "lucide-react"
import { cn } from "cn"
import { FILMS, endSlug, films } from "@/lib/films"

const all = [...films, endSlug]

/**
 * The films, watchable in place: one screen and a short playlist under it. The screen shows a
 * still with a play button until it is pressed; picking another film starts it straight away.
 */
export function FilmPlayer() {
  const [id, setId] = React.useState(all[0].id)
  const [started, setStarted] = React.useState(false)
  const video = React.useRef<HTMLVideoElement>(null)
  const film = all.find((f) => f.id === id) ?? all[0]

  return (
    <div className="grid min-w-0 gap-3">
      <div className="relative overflow-hidden rounded-lg border bg-muted">
        <video
          key={film.id}
          ref={video}
          src={`${FILMS}/${film.id}.mp4`}
          poster={`${FILMS}/${film.id}.jpg`}
          controls={started}
          autoPlay={started}
          playsInline
          preload="none"
          aria-label={`${film.title}, a Spark film, ${film.length}`}
          className="block aspect-video w-full object-cover"
        />
        {!started && (
          <button
            type="button"
            aria-label={`Play ${film.title}, ${film.length}`}
            onClick={() => {
              setStarted(true)
              void video.current?.play()
            }}
            className="group absolute inset-0 grid cursor-pointer place-items-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground"
          >
            <span className="grid size-16 place-items-center rounded-full border bg-background text-foreground shadow-float transition-transform group-hover:scale-105 motion-reduce:transition-none">
              <Play className="size-6 translate-x-0.5 fill-current" />
            </span>
          </button>
        )}
      </div>
      <ul aria-label="Films" className="grid divide-y overflow-hidden rounded-lg border bg-card">
        {all.map((f) => {
          const active = f.id === id
          return (
            <li key={f.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setId(f.id)
                  setStarted(true)
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-3 px-3 py-2.5 text-left hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground",
                  active && "bg-accent"
                )}
              >
                <span className="relative block aspect-video w-16 shrink-0 overflow-hidden rounded-sm border bg-muted">
                  <Image src={`${FILMS}/${f.id}.jpg`} alt="" fill sizes="64px" className="object-cover" />
                </span>
                <span className="grid min-w-0 flex-1 gap-0.5">
                  <span className="truncate type-ui leading-normal font-semibold">{f.title}</span>
                  <span className="truncate type-caption text-muted-foreground">{f.line}</span>
                </span>
                <span className="shrink-0 type-label tabular-nums">{active && started ? "Playing" : f.length}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
