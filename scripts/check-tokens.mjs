#!/usr/bin/env node
// The color rule, enforced: every color is a named ramp step, tokens point at steps, and feature code
// uses tokens. Runs as part of `npm run lint`. No dependencies; reads files as text.
//   node scripts/check-tokens.mjs [--root <repo>] [--summary]
// Exit 1 on any finding. Rules:
//   hex            hex literal outside the primitives block / ramps.ts
//   off-ramp       hex in an allow-listed file that is not a ramp value (needs ramps.ts)
//   color-fn       rgb( hsl( oklch( oklab( lab( lch( hwb( color( literal
//   arbitrary      Tailwind arbitrary value holding a colour: bg-[#..], shadow-[..rgb(..)], [color-mix(..)]
//   opacity-mod    semantic colour utility with an opacity modifier: bg-accent/60
//   palette        Tailwind default palette utility: text-white, bg-red-500 (generates nothing after --color-*: initial)
//   primitive-ref  feature code reaching a ramp step directly: var(--sand-200), bg-(--white)
//   scope-attr     data-surface without data-theme on the same JSX tag (stale greys inside a dark page)
//   css-literal    colour literal in globals.css outside the primitives block
//   css-mix        color-mix() in globals.css that is not `in srgb, var(--step) N%, transparent`
//   css-theme      --color-x in @theme that is not var(--declared-token)
//   css-scopes     light/dark and tool/tool-dark blocks declare different token sets
//   ramps-sync     src/lib/ramps.ts and the CSS primitives differ
//   named-color    a CSS color keyword used as a value: color: "red", fill="black", bg-[tomato]
//   ramps-import   a file outside the short allow-list importing src/lib/ramps.ts
//   alpha-scale    a see-through color in globals.css at a strength off the scale (5 10 15 20 30 40 50 60 90)
//   opacity-scale  an element opacity other than 0, 45 (disabled), 60 (quiet) or 100
//   filter         brightness / saturate / invert / hue-rotate classes: a filter is an unnamed color
//   shadow         a Tailwind default shadow (shadow-lg, drop-shadow-md, text-shadow-sm): they carry their own black
// And the same idea for sizes:
//   size-literal   a pixel or rem value typed into a class: max-w-[640px], text-[13px], underline-offset-[3px].
//                  Use a named token (max-w-measure, text-[length:var(--text-caption)]) or a spacing step (w-80).
//   type-size      Tailwind's large text sizes (text-lg and up): headings go through the type-* utilities.
import fs from "node:fs"
import path from "node:path"

const args = process.argv.slice(2)
const ROOT = path.resolve(args.includes("--root") ? args[args.indexOf("--root") + 1] : ".")
const SUMMARY = args.includes("--summary")
const CSS = "src/app/globals.css"
const RAMPS = "src/lib/ramps.ts"

// ---- allow-list -------------------------------------------------------------------------------
// Files where a hex literal may be written. Every hex in them must still be a ramp value (off-ramp).
const HEX_OK = [
  RAMPS,
  /^src\/app\/(.+\/)?icon\.svg$/, // favicons: an SVG file cannot read a CSS variable
  /^src\/app\/favicon\.ico$/,
]
// Files skipped entirely (not ours, or binary).
const SKIP = [
  /\.(ico|jpg|jpeg|png|mp4|woff2?)$/,
  // Spark Widgets: 366 bought widgets (the Panora kit) kept as their authors wrote them, with fixed
  // pixel sizes for a 196px cell. They are restyled from outside: every color, corner and font they
  // read is bridged to Graphon tokens in globals.css ("SPARK WIDGETS"). The shell they render in
  // (src/spark-widgets/motion/widget.tsx) and Spark's own dashboard code are checked as usual.
  /^src\/spark-widgets\/(widgets|kit|lib|catalog)\//,
  /^src\/spark-widgets\/motion\/(animated-number|glow-effect)\.tsx$/,
  /^src\/spark-widgets\/spark-widgets\.css$/,
]
// Prose that records history ("Pen (#2A3FB8) was ..."): hex allowed and not held to the ramps. Classes are still checked.
const PROSE_OK = [/^src\/app\/notes\//]
// Feature files allowed to name a ramp step (they draw the ramps).
const PRIMITIVE_OK = [CSS, RAMPS, /^src\/app\/design-system\/color\//, /^src\/components\/design-system\/ramps?\.tsx$/]
// Tokens tool may set without a dark twin (theme-independent on the tool surface).
const TOOL_ONLY = /^--(radius|round|size-[\w-]+|table-cell-wrap|control-press|control-primary-edge|sidebar|tone-\w+|chart-\d|info|font-ui|type-[\w-]+)$/
// Set once on a bare `:root { }` (not per theme): the system font. The tool block overrides it.
const ROOT_ONLY = /^--(font-ui|type-[\w-]+)$/
// Logo and type specimens: a size here is the thing being shown, not UI.
const SPECIMEN_OK = [/^src\/app\/brand\//, /^src\/components\/brand\//, /^src\/app\/design-system\/typography\//]
// The mail-client stage is someone else's software, in the system font: it may use Tailwind's own text sizes.
const STAGE_OK = [/^src\/components\/email\/inbox\.tsx$/]
// One line can opt out, with a reason: `// tokens-ok: print spec` or `{/* tokens-ok: ... */}`.
const PRAGMA = /tokens-ok:\s*\S/
// Who may read the ramps as data: the emails, the color reference, and the print spec on the brand page.
const RAMPS_IMPORT_OK = [
  "src/lib/email-tokens.ts",
  "src/components/design-system/tokens.tsx",
  "src/components/design-system/ramps.tsx",
  "src/app/design-system/color/page.tsx",
  "src/app/brand/in-use/page.tsx",
]
const ALPHA_SCALE = new Set([5, 10, 15, 20, 30, 40, 50, 60, 90])
// graphon.ai's paint texture keeps its own stripe strengths.
const ALPHA_FREE = /^--brand-paint$/
const OPACITY_SCALE = new Set(["0", "45", "60", "100"])
const SHADOWS = new Set(["featured", "float", "canvas", "control", "control-primary", "composer", "stage", "stage-row", "stage-raised", "none"])
const NAMED =
  "aliceblue|antiquewhite|aqua|aquamarine|azure|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood|cadetblue|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod|darkgr[ae]y|darkgreen|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon|darkseagreen|darkslateblue|darkslategr[ae]y|darkturquoise|darkviolet|deeppink|deepskyblue|dimgr[ae]y|dodgerblue|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gr[ae]y|green|greenyellow|honeydew|hotpink|indianred|indigo|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgr[ae]y|lightgreen|lightpink|lightsalmon|lightseagreen|lightskyblue|lightslategr[ae]y|lightsteelblue|lightyellow|lime|limegreen|linen|magenta|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|seagreen|seashell|sienna|silver|skyblue|slateblue|slategr[ae]y|snow|springgreen|steelblue|tan|teal|thistle|tomato|turquoise|violet|wheat|white|whitesmoke|yellow|yellowgreen"

const RAMP_NAMES = "sand|black|red|orange|yellow|green|cyan|blue|violet|pink|chalk|paint|mail|gray|pen"
const PALETTE =
  "white|black|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|[1-9]00|950)"
const COLOR_UTIL =
  "bg|text|border(?:-[trblxyse])?|ring|ring-offset|inset-ring|outline|fill|stroke|from|via|to|decoration|shadow|inset-shadow|drop-shadow|text-shadow|divide|caret|accent|placeholder"
const HEX = /(?<![&\w/])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![0-9a-zA-Z_-])/g
// Not \b: an arbitrary value writes spaces as "_" ("0_1px_2px_rgb(60_64_67/0.3)") and "_" is a word character.
const COLOR_FN = /(?<![a-zA-Z-])(?:(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\((?=[\s_]*(?:[\d.+-]|\$\{|var\(|from[\s_]|calc\())|color\((?=[\s_]*(?:srgb|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|from)\b))/g

const hit = (list, file) => list.some((p) => (typeof p === "string" ? p === file : p.test(file)))
const findings = []
const report = (rule, file, line, text) => findings.push({ rule, file, line, text: text.trim().slice(0, 140) })

// ---- globals.css: a small block parser ----------------------------------------------------------
const stripCssComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
function topLevelBlocks(css) {
  const out = []
  let depth = 0, start = 0, open = -1
  for (let i = 0; i < css.length; i++) {
    const c = css[i]
    if (c === "{") { if (depth++ === 0) open = i }
    else if (c === "}") { if (--depth === 0) { out.push({ prelude: css.slice(start, open).trim().replace(/\s+/g, " "), body: css.slice(open + 1, i), at: open }); start = i + 1 } }
    else if (c === ";" && depth === 0) start = i + 1
  }
  return out
}
function declarations(body) {
  const out = new Map()
  let depth = 0, cur = ""
  for (const c of body + ";") {
    if (c === "(" || c === "{") depth++
    if (c === ")" || c === "}") depth--
    if (c === ";" && depth === 0) { const m = cur.match(/^\s*(--[\w-]+)\s*:\s*([\s\S]+)$/); if (m) out.set(m[1], m[2].trim().replace(/\s+/g, " ")); cur = "" } else cur += c
  }
  return out
}
const lineOf = (text, index) => text.slice(0, index).split("\n").length
// The custom property a line of globals.css belongs to (a value can run over several lines).
function currentDecl(css, lineIndex) {
  const lines = css.split("\n")
  for (let i = lineIndex; i >= 0; i--) {
    const m = lines[i].match(/^\s*(--[\w-]+)\s*:/)
    if (m) return m[1]
    if (i < lineIndex && /;\s*$/.test(lines[i])) break
  }
  return ""
}

let ramp = null // Map "sand-100" -> "#F2F0EB"
let themeColors = new Set() // utility colour names from @theme: "muted-foreground", ...

function checkCss() {
  const raw = fs.readFileSync(path.join(ROOT, CSS), "utf8")
  const css = stripCssComments(raw)
  const blocks = topLevelBlocks(css)
  // The primitives block is the one `:root { }` whose every declaration is a ramp step holding a hex.
  const isPrimitive = (b) => b.prelude === ":root" && [...declarations(b.body)].every(([k, v]) => new RegExp(`^--(${RAMP_NAMES})(-[\\w-]+)?$`).test(k) && /^#[0-9a-fA-F]{6}$/.test(v))
  const prim = blocks.find(isPrimitive)
  if (prim) ramp = new Map([...declarations(prim.body)].map(([k, v]) => [k.slice(2), v.toUpperCase()]))
  else report("css-literal", CSS, 1, "no primitives block found: a `:root { }` holding only --<ramp>-<step>: #hex")

  const declared = new Set()
  const byPrelude = new Map()
  for (const b of blocks) {
    if (b.prelude.startsWith("@theme")) {
      for (const [k, v] of declarations(b.body)) {
        if (!k.startsWith("--color-") || k === "--color-*") continue
        themeColors.add(k.slice(8))
        if (!/^var\(--[\w-]+\)$/.test(v)) report("css-theme", CSS, lineOf(css, b.at), `${k}: ${v}`)
        else byPrelude.set("@theme:" + k, v.slice(4, -1))
      }
      continue
    }
    if (b.prelude.startsWith("@")) continue
    const d = declarations(b.body)
    byPrelude.set(b.prelude, d)
    for (const k of d.keys()) declared.add(k)
  }
  for (const [k, target] of byPrelude) if (k.startsWith("@theme:") && !declared.has(target)) report("css-theme", CSS, 1, `${k.slice(7)} points at ${target}, which no scope declares`)

  // Literals and color-mix shape, everywhere outside the primitives block.
  const outside = prim ? css.slice(0, prim.at) + css.slice(prim.at, prim.at + prim.body.length + 2).replace(/[^\n]/g, " ") + css.slice(prim.at + prim.body.length + 2) : css
  outside.split("\n").forEach((line, i) => {
    if (HEX.test(line) || COLOR_FN.test(line)) report("css-literal", CSS, i + 1, line)
    HEX.lastIndex = COLOR_FN.lastIndex = 0
    for (const m of line.matchAll(/color-mix\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g))
{
        const ok = m[1].trim().match(/^in srgb, var\(--([\w-]+)\) \d+(\.\d+)?%, transparent$/)
        if (!ok || (ramp && !ramp.has(ok[1]))) report("css-mix", CSS, i + 1, m[0])
        else if (!ALPHA_SCALE.has(Number(m[1].match(/ (\d+(?:\.\d+)?)%/)[1])) && !ALPHA_FREE.test(currentDecl(css, i))) report("alpha-scale", CSS, i + 1, m[0])
      }
  })

  // Scope sets: light == dark, tool-dark within tool, and tool-only tokens are on the short allow-list.
  const find = (re) => [...byPrelude].find(([k]) => re.test(k))?.[1]
  const L = find(/^:root, ?\[data-theme="light"\]$/), D = find(/\[data-theme="dark"\]$/) && find(/^(\.dark, ?)?\[data-theme="dark"\]$/)
  const T = find(/^\[data-surface="tool"\]$/), TD = find(/^\[data-surface="tool"\]\[data-theme="dark"\]$/)
  if (L && D) {
    for (const k of L.keys()) if (!D.has(k)) report("css-scopes", CSS, 1, `${k} is set for light but not for dark`)
    for (const k of D.keys()) if (!L.has(k)) report("css-scopes", CSS, 1, `${k} is set for dark but not for light`)
  }
  const A = find(/^:root, ?\[data-theme\], ?\[data-surface\]$/)
  if (!A) report("css-scopes", CSS, 1, "no alias block: `:root, [data-theme], [data-surface] { }`")
  else {
    const order = [...byPrelude.keys()].filter((k) => !k.startsWith("@theme:"))
    if (T && order.indexOf(':root, [data-theme], [data-surface]') > order.indexOf('[data-surface="tool"]')) report("css-scopes", CSS, 1, "the alias block must come before the tool block")
    if (T && L) for (const k of T.keys()) if (!A.has(k) && !L.has(k) && !ROOT_ONLY.test(k)) report("css-scopes", CSS, 1, `${k} is set for tool but has no paper value`)
    if (L) for (const k of A.keys()) if (L.has(k)) report("css-scopes", CSS, 1, `${k} is in both the alias block and the light block`)
  }
  if (T && TD) {
    for (const k of TD.keys()) if (!T.has(k)) report("css-scopes", CSS, 1, `${k} is set for tool dark but not for tool`)
    for (const k of T.keys()) if (!TD.has(k) && !TOOL_ONLY.test(k)) report("css-scopes", CSS, 1, `${k} is set for tool but has no dark value`)
  }
}

function checkRamps() {
  const file = path.join(ROOT, RAMPS)
  if (!fs.existsSync(file)) return report("ramps-sync", RAMPS, 1, "file not found")
  // Read as text: `"sand-100": "#F2F0EB",` or `black: "#000000",` inside `export const ramps = { ... } as const`.
  const text = fs.readFileSync(file, "utf8")
  const body = text.match(/export const ramps = \{([\s\S]*?)\n\} as const/)
  if (!body) return report("ramps-sync", RAMPS, 1, "no `export const ramps = { ... } as const` found")
  const ts = new Map([...body[1].matchAll(/^\s*"?([\w-]+)"?:\s*"(#[0-9a-fA-F]{6})",?\s*$/gm)].map((m) => [m[1], m[2].toUpperCase()]))
  if (!ramp) return
  for (const [k, v] of ramp) if (ts.get(k) !== v) report("ramps-sync", RAMPS, 1, `${k}: css ${v}, ts ${ts.get(k) ?? "missing"}`)
  for (const k of ts.keys()) if (!ramp.has(k)) report("ramps-sync", CSS, 1, `--${k} is in ramps.ts but not in the primitives block`)
}

// ---- src: literals and classes ------------------------------------------------------------------
// Drop comments but keep line numbers. `//` only counts at line start or after whitespace, so URLs survive.
const stripJsComments = (s) =>
  s.replace(/\/\*[\s\S]*?\*\//g, (m) => (PRAGMA.test(m) ? m : m.replace(/[^\n]/g, " "))).replace(/(^|\s)\/\/(?!\s*tokens-ok:).*$/gm, (m, a) => a)

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p, out)
    else out.push(path.relative(ROOT, p))
  }
  return out
}

function checkSrc() {
  const tokenAlt = [...themeColors].sort((a, b) => b.length - a.length).join("|") || "background"
  const variants = "(?:[\\w\\-\\[\\]=\"'().&*>~+@/%]+:)*" // hover:  md:  data-[state=open]:  [&_svg]:  dark:aria-invalid:
  const lead = "(?<![\\w-])" + variants + "!?-?"
  const OPACITY = new RegExp(`${lead}(?:${COLOR_UTIL})-(?:${tokenAlt}|\\(--[\\w-]+\\)|\\[var\\(--[\\w-]+\\)\\])\\/(?:\\d+|\\[[^\\]]+\\]|\\(--[\\w-]+\\))`, "g")
  const NAMED_VALUE = new RegExp(`(?:\\b(?:color|background|backgroundColor|borderColor|fill|stroke|stopColor|floodColor|outlineColor|caretColor|accentColor|boxShadow|textShadow)\\s*[:=]\\s*\\{?\\s*[\"'\`][^\"'\`]*?\\b(?:${NAMED})\\b|(?:${COLOR_UTIL})-\\[(?:${NAMED})\\])`, "g")
  const OPACITY_UTIL = new RegExp(`${lead}opacity-(\\d+|\\[[^\\]]+\\])(?![\\w-])`, "g")
  const FILTER = new RegExp(`${lead}(?:backdrop-)?(?:(?:brightness|saturate|hue-rotate|contrast)-[\\w.\\[\\]%]+|(?:grayscale|sepia|invert)(?:-[\\w.\\[\\]%]+)?(?=[\\s"'\`]))(?![\\w-:])`, "g")
  const SHADOW = new RegExp(`${lead}(?:inset-shadow|drop-shadow|text-shadow|shadow)-([a-z0-9-]+)(?![\\w-])`, "g")
  const PALETTE_RE = new RegExp(`${lead}(?:${COLOR_UTIL})-(?:${PALETTE})(?:\\/[\\w.\\[\\]%-]+)?(?![\\w-])`, "g")
  const ARBITRARY = /[\w-]*\[[^\]\s"'`]*\]/g
  const PRIMITIVE = ramp ? new RegExp(`(?:var\\(|\\(|\\[|:)\\s*--(?:${[...ramp.keys()].sort((a, b) => b.length - a.length).join("|")})(?![\\w-])`, "g") : /(?!)/g

  const SIZE_LITERAL = /(?<![\w-])(?:[\w\-\[\]="'().&*>~+@/%]+:)*!?-?[a-z][a-z-]*-\[-?[\d.]+(?:px|rem)\](?![\w-])/g
  const TYPE_SIZE = /(?<![\w-])(?:[\w\-\[\]="'().&*>~+@/%]+:)*!?text-(?:lg|xl|[2-9]xl)(?![\w-])/g
  for (const file of walk(path.join(ROOT, "src"))) {
    if (file === CSS || hit(SKIP, file)) continue
    if (!/\.(tsx?|mjs|jsx?|css|svg|mdx?)$/.test(file)) continue
    const text = fs.readFileSync(path.join(ROOT, file), "utf8")
    const lines = (/\.(tsx?|mjs|jsx?)$/.test(file) ? stripJsComments(text) : text).split("\n")
    lines.forEach((line, i) => {
      if (PRAGMA.test(line)) return
      const n = i + 1
      line = line.replace(/\b(?:href|xlinkHref|to)=(["'])#[\w-]+\1/g, "").replace(/url\(#[\w-]+\)/g, "") // anchors, SVG references
      const arbitrary = line.match(ARBITRARY) ?? []
      const rest = arbitrary.reduce((s, a) => s.replace(a, " "), line)
      for (const a of arbitrary) {
        if (HEX.test(a) || COLOR_FN.test(a) || /color-mix\(/.test(a)) report("arbitrary", file, n, a)
        HEX.lastIndex = COLOR_FN.lastIndex = 0
      }
      for (const m of rest.matchAll(HEX)) {
        if (hit(PROSE_OK, file)) continue
        if (!hit(HEX_OK, file)) report("hex", file, n, `${m[0]}  ·  ${line}`)
        else if (ramp && file !== RAMPS && ![...ramp.values()].includes(m[0].toUpperCase())) report("off-ramp", file, n, m[0])
      }
      if (file !== RAMPS) for (const m of rest.matchAll(COLOR_FN)) report("color-fn", file, n, `${m[0]}  ·  ${line}`)
      for (const m of line.matchAll(OPACITY)) report("opacity-mod", file, n, m[0])
      for (const m of line.matchAll(PALETTE_RE)) report("palette", file, n, m[0])
      if (!hit(PRIMITIVE_OK, file)) for (const m of line.matchAll(PRIMITIVE)) report("primitive-ref", file, n, m[0])
      if (!hit(PROSE_OK, file)) {
        for (const m of line.matchAll(NAMED_VALUE)) report("named-color", file, n, m[0])
        if (/color-mix\(/.test(rest)) report("color-fn", file, n, `color-mix(  ·  ${line}`)
        for (const m of line.matchAll(OPACITY_UTIL)) if (!OPACITY_SCALE.has(m[1])) report("opacity-scale", file, n, m[0])
        if (/class(Name)?=|\bcn\(|\bcva\(/.test(line)) for (const m of line.matchAll(FILTER)) report("filter", file, n, m[0])
        for (const m of line.matchAll(SHADOW)) if (!SHADOWS.has(m[1]) && !themeColors.has(m[1])) report("shadow", file, n, m[0])
      }
      // The names imported are what count, not the word "ramps" in the path: a component from the
      // ramps file (RampStrips) is fine anywhere; the ramp data is not.
      if (/from\s+["'](?:@\/lib\/ramps|.*\/ramps)["']/.test(line) && /\bramps\b|\bstepOf\b|\brampGroups\b|\bfencedGroups\b|\bhueNames\b/.test(line.replace(/from\s+["'][^"']*["']/, "")) && !hit(RAMPS_IMPORT_OK, file)) report("ramps-import", file, n, line)
      if (!hit(SPECIMEN_OK, file) && !hit(PROSE_OK, file)) {
        for (const m of line.matchAll(SIZE_LITERAL)) report("size-literal", file, n, m[0])
        for (const m of line.matchAll(/(?<![\w-])underline-offset-[\w.\[\]]+/g)) report("size-literal", file, n, m[0])
        if (!hit(STAGE_OK, file)) for (const m of line.matchAll(TYPE_SIZE)) report("type-size", file, n, m[0])
      }
    })
    // data-surface needs data-theme on the same tag.
    if (/\.tsx$/.test(file))
      for (const m of text.matchAll(/<[A-Za-z][\w.]*\b[^<>]*?\bdata-surface=(?:[^<>]|=>)*?>/g))
        if (!/\bdata-theme=/.test(m[0]) || /data-theme=\{[^}]*undefined[^}]*\}/.test(m[0])) report("scope-attr", file, lineOf(text, m.index), m[0].replace(/\s+/g, " "))
  }
}

checkCss()
checkRamps()
checkSrc()

const byRule = {}
for (const f of findings) (byRule[f.rule] ??= []).push(f)
for (const [rule, list] of Object.entries(byRule)) {
  console.log(`\n${rule} · ${list.length}`)
  if (SUMMARY) {
    const per = {}
    for (const f of list) per[f.file] = (per[f.file] ?? 0) + 1
    for (const [file, n] of Object.entries(per).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${file}`)
  } else for (const f of list) console.log(`  ${f.file}:${f.line}  ${f.text}`)
}
console.log(findings.length ? `\n${findings.length} token findings` : "tokens: ok")
process.exit(findings.length ? 1 : 0)
