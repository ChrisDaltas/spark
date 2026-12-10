"use client"

// Values read from the page itself, so the reference can't drift from globals.css: each reads
// the token in the scope asked for (surface and theme) after the page has loaded, then names the
// ramp step it lands on.
import { stepOf, type Step } from "@/lib/ramps"

type Theme = "light" | "dark"
type Surface = "tool" | "paper"

const channel = (v: number) => {
  const c = v / 255
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

type Rgba = { r: number; g: number; b: number; a: number }

/** A computed color, whichever way the browser writes it: rgb(), rgba() or color(srgb ...). */
const parse = (css: string): Rgba | null => {
  const m = css.match(/-?\d*\.?\d+(?:e-?\d+)?/g)
  if (!m || m.length < 3) return null
  const scale = css.startsWith("color(") ? 255 : 1
  const [r, g, b] = m.slice(0, 3).map((n) => Math.round(Number(n) * scale))
  return { r, g, b, a: m.length > 3 ? Number(m[3]) : 1 }
}
const luminance = (c: Rgba) => 0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b)
const hexOf = (c: Rgba) => "#" + [c.r, c.g, c.b].map((n) => n.toString(16).padStart(2, "0")).join("").toUpperCase()

/** A throwaway element in the wanted scope, to read values from. No theme: the page's own scope. */
function probeIn(el: HTMLElement, theme?: Theme, surface: Surface = "tool") {
  const probe = document.createElement("i")
  if (theme) {
    probe.dataset.theme = theme
    if (surface === "tool") probe.dataset.surface = "tool"
  }
  el.appendChild(probe)
  return probe
}

export type Resolved = { step: Step | null; hex: string; alpha: number }

/** What a token resolves to in a scope: its hex, its alpha, and the ramp step that hex sits on. */
export function resolve(host: HTMLElement, token: string, theme?: Theme, surface: Surface = "tool"): Resolved | null {
  const probe = probeIn(host, theme, surface)
  probe.style.backgroundColor = `var(${token})`
  const c = parse(getComputedStyle(probe).backgroundColor)
  probe.remove()
  if (!c) return null
  const hex = hexOf(c)
  return { step: c.a === 0 ? null : stepOf(hex), hex, alpha: c.a }
}

/**
 * The ramp step a token points at ("sand-150"), with its hex underneath as a second, quieter line.
 * A color on no ramp reads "off-ramp", so a stray value shows up here the day it is added.
 */
export function TokenStep({ token, theme, surface }: { token: string; theme?: Theme; surface?: Surface }) {
  return (
    <span
      className="grid min-w-0"
      ref={(el) => {
        if (!el) return
        const v = resolve(el, token, theme, surface)
        const name = document.createElement("span")
        name.className = "truncate type-caption text-foreground"
        const value = document.createElement("span")
        value.className = "truncate type-label tabular-nums"
        if (!v || v.alpha === 0) {
          name.textContent = "none"
          value.textContent = "transparent"
        } else {
          name.textContent = v.step ?? "off-ramp"
          value.textContent = v.alpha < 1 ? `${v.hex} at ${Math.round(v.alpha * 100)}%` : v.hex
        }
        el.replaceChildren(name, value)
      }}
    />
  )
}

/** WCAG contrast of one token on another, e.g. "8.0:1". */
export function Contrast({ fg, bg, theme, surface }: { fg: string; bg: string; theme?: Theme; surface?: Surface }) {
  return (
    <span
      className="tabular-nums"
      ref={(el) => {
        if (!el) return
        const probe = probeIn(el, theme, surface)
        probe.style.color = `var(${fg})`
        probe.style.backgroundColor = `var(${bg})`
        const cs = getComputedStyle(probe)
        const a = parse(cs.color)
        const b = parse(cs.backgroundColor)
        probe.remove()
        if (!a || !b) return
        const [la, lb] = [luminance(a), luminance(b)]
        el.textContent = `${((Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)).toFixed(1)}:1`
      }}
    />
  )
}
