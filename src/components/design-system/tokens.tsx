"use client"

// Values read from the page itself, so the reference can't drift from globals.css: each reads
// the token in the scope it sits in (light or dark) after the page has loaded.

const channel = (v: number) => {
  const c = v / 255
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}
const luminance = (rgb: string) => {
  const m = rgb.match(/[\d.]+/g)
  if (!m || m.length < 3) return null
  const [r, g, b] = m.map(Number)
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

type Scope = "light" | "dark"

/** A throwaway element in the wanted scope (tool surface, light or dark), to read values from. */
function probeIn(el: HTMLElement, theme?: Scope) {
  const probe = document.createElement("i")
  if (theme) {
    probe.dataset.surface = "tool"
    probe.dataset.theme = theme
  }
  el.appendChild(probe)
  return probe
}

/** "rgb(8, 198, 202)" or "color(srgb 0.03 0.78 0.79)" as "#08C6CA". */
const toHex = (css: string) => {
  const m = css.match(/[\d.]+/g)
  if (!m || m.length < 3) return css
  const unit = css.startsWith("color(")
  return (
    "#" +
    m
      .slice(0, 3)
      .map((n) => Math.round(Number(n) * (unit ? 255 : 1)).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  )
}

/** The token's color as the browser resolves it, e.g. "#F2F0EB". `theme` reads it in that theme. */
export function TokenValue({ token, theme }: { token: string; theme?: Scope }) {
  return (
    <span
      ref={(el) => {
        if (!el) return
        const probe = probeIn(el, theme)
        probe.style.backgroundColor = `var(${token})`
        const value = toHex(getComputedStyle(probe).backgroundColor)
        probe.remove()
        el.textContent = value
      }}
    />
  )
}

/** WCAG contrast of one token on another, e.g. "8.0:1". */
export function Contrast({ fg, bg, theme }: { fg: string; bg: string; theme?: Scope }) {
  return (
    <span
      className="tabular-nums"
      ref={(el) => {
        if (!el) return
        const probe = probeIn(el, theme)
        probe.style.color = `var(${fg})`
        probe.style.backgroundColor = `var(${bg})`
        const cs = getComputedStyle(probe)
        const a = luminance(cs.color)
        const b = luminance(cs.backgroundColor)
        probe.remove()
        if (a === null || b === null) return
        const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
        el.textContent = `${ratio.toFixed(1)}:1`
      }}
    />
  )
}
