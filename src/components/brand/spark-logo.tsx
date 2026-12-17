import { cn } from "cn"

/**
 * Spark's logo, from the supplied artwork (public/brand/spark/*.svg), drawn inline in
 * `currentColor` so it follows the text color in light and dark.
 *
 * Color (Dec 16, 2026): the wordmark and the lockup are ink or white. The mark may also be the brand
 * orange (`text-brand`), which is how the product shows it, and on an orange ground the whole logo
 * is white (the app icon, public/brand/spark/spark-icon.svg). Graphon Labs' aqua (`brand-alt`) is
 * the alternate, for brand material only: the logo in ink on aqua where Spark stands beside Graphon.
 *
 * Graphon Labs is to Spark what Anthropic is to Claude. As in Claude:
 * - the top-left corner carries the wordmark alone (`SparkLogo`);
 * - the mark (`SparkMark`) is the product's voice: beside the home greeting, under the latest
 *   answer, animated while Spark reads, at the top of the collapsed rail, and as the tab icon.
 */

/** The spark mark, 105×115: nine strokes turning around a center. */
const MARK = [
  "M46.9573 37.5078C22.2776 37.5078 1.87407 56.75 0 80.9546H17.9752C17.9752 61.4484 29.9851 44.6346 46.9573 37.5078Z",
  "M72.4036 62.3986C84.7302 41.0184 78.2897 13.7256 58.2557 0L49.2812 15.5469C66.1743 25.2868 74.7264 44.1066 72.43 62.3722L72.4036 62.3986Z",
  "M38.1406 71.9785C50.4673 93.3588 77.3377 101.409 99.2459 90.904L90.2715 75.3571C73.3785 85.097 52.8164 83.1174 38.1406 71.9785Z",
  "M66.8552 42.6022C54.5286 21.222 27.6581 13.1714 5.75 23.6768L14.7244 39.2236C31.6174 29.4837 52.1794 31.4634 66.8552 42.6022Z",
  "M58.0391 77.0757C82.7187 77.0757 103.122 57.8335 104.996 33.6289H87.0211C87.0211 53.1351 75.0113 69.9489 58.0391 77.0757Z",
  "M32.5974 52.209C20.2707 73.5892 26.7112 100.882 46.7453 114.608L55.7197 99.0607C38.8267 89.3209 30.2746 70.501 32.571 52.2354L32.5974 52.209Z",
  "M59.9708 43.9203C53.0289 42.4685 45.5853 43.2076 38.8281 46.4278L45.163 57.4083C48.7 51.2582 53.9527 46.6917 59.9708 43.8938V43.9203Z",
  "M60.3415 70.4486C65.0927 65.1696 68.1545 58.3596 68.7352 50.8633H56.0391C59.576 57.0134 60.9222 63.8498 60.3415 70.4486Z",
  "M37.1905 57.5156C39.4077 64.2728 43.7629 70.3438 49.9394 74.567L56.2743 63.5866C49.1739 63.5866 42.6015 61.343 37.1641 57.5156H37.1905Z",
]

/**
 * The word "Spark" (artwork 344×118). The box is cropped to the baseline (344×88) and the p's
 * descender overflows, so flex centering lines the letters up with the text beside them instead
 * of riding high. Size it by its cap height.
 */
const WORD = [
  "M32.76 87.84C21.84 87.84 8.76 85.32 0.48 81.84V59.52C0.48 58.2 2.52 58.32 2.64 59.52C6 73.68 20.04 85.44 33.36 85.44C43.92 85.44 52.2 78.24 52.2 69.36C52.2 46.92 0 52.56 0 23.76C0 9.48 12.84 0 31.8 0C41.4 0 54.96 2.4 62.88 5.64V27.84C62.88 29.28 60.84 29.04 60.84 27.84C57.36 13.44 44.88 2.4 31.8 2.4C22.56 2.4 15.84 8.04 15.84 15.6C15.84 37.32 70.8 31.44 70.8 61.2C70.8 77.04 55.08 87.84 32.76 87.84Z",
  "M107.364 23.88C126.684 23.88 141.324 37.92 141.324 56.52C141.324 75.24 126.444 87.84 105.324 87.84C100.884 87.84 96.9244 87.24 93.6844 86.16V103.56C94.0444 109.2 96.0844 113.04 99.6844 114.72C100.404 114.84 100.884 115.44 100.884 116.04C100.884 116.64 100.404 117.12 99.6844 117.12H70.4044C69.6844 117.12 69.2044 116.64 69.2044 116.04C69.2044 115.44 69.6844 114.84 70.2844 114.72C73.8844 113.04 76.0444 109.08 76.2844 103.56V45C76.2844 36.36 70.4044 32.76 66.5644 31.92C65.1244 31.56 65.1244 30.24 66.5644 29.76L91.6444 21.24C92.8444 20.88 93.6844 21.96 93.6844 23.16V26.52C97.7644 24.84 102.324 23.88 107.364 23.88ZM93.6844 29.28V78.96C96.3244 82.92 100.524 85.32 105.564 85.32C116.364 85.32 123.924 73.92 123.924 58.08C123.924 40.32 114.324 27.6 101.604 27.6C98.8444 27.6 96.2044 28.2 93.6844 29.28Z",
  "M204.549 80.28C206.229 80.28 208.629 78.36 210.309 75.48C211.149 74.28 212.949 75.12 212.589 76.2C210.789 82.92 203.949 88.08 196.149 88.08C188.709 88.08 183.429 83.52 183.429 76.44C180.429 84.36 171.789 88.08 163.029 88.08C151.989 88.08 141.309 82.08 141.309 71.04C141.309 63.12 146.349 55.8 156.669 51C163.989 47.52 179.829 42.48 183.189 33.96C183.189 27 180.069 23.52 173.829 23.52C164.949 23.52 159.189 30.36 158.349 41.88C156.429 43.08 154.629 43.56 152.709 43.56C147.549 43.56 143.949 40.2 143.949 35.28C143.949 26.64 154.869 21 171.309 21C190.749 21 200.469 28.92 200.589 45.12V66.48C200.589 68.88 200.349 80.28 204.549 80.28ZM183.189 68.88V38.16C176.349 50.4 158.589 54.48 158.589 69.24C158.589 77.04 163.509 82.92 169.989 82.92C176.829 82.92 183.189 76.2 183.189 68.88Z",
  "M258.277 21C264.877 21 269.677 25.68 269.677 31.92C269.677 37.2 266.197 41.4 260.917 42.36C256.477 37.32 252.517 35.04 248.437 35.04C243.997 35.04 239.677 38.28 236.077 43.32V73.56C236.437 79.2 238.477 83.04 242.077 84.72C242.797 84.84 243.277 85.44 243.277 86.04C243.277 86.64 242.797 87.12 242.077 87.12H212.797C212.077 87.12 211.597 86.64 211.597 86.04C211.597 85.44 212.077 84.84 212.677 84.72C216.277 83.04 218.437 79.08 218.677 73.56V44.76C218.677 38.52 214.957 33 210.157 31.92C207.517 31.32 207.517 30 208.957 29.52L234.037 21C235.117 20.64 236.077 21.6 236.077 22.92V39.6C240.637 32.04 248.437 21 258.277 21Z",
  "M311.757 36.48L334.797 78.48C336.837 82.2 340.077 84.72 342.597 84.72C343.317 84.84 343.797 85.44 343.797 86.04C343.797 86.64 343.317 87.12 342.597 87.12H309.837C309.117 87.12 308.637 86.64 308.637 86.04C308.637 85.44 309.117 84.84 309.717 84.72C313.557 83.04 314.637 78 312.117 73.56L298.917 49.8L292.917 56.28V73.56C293.277 79.2 295.317 83.04 298.917 84.72C299.637 84.84 300.117 85.44 300.117 86.04C300.117 86.64 299.637 87.12 298.917 87.12H269.637C268.917 87.12 268.437 86.64 268.437 86.04C268.437 85.44 268.917 84.84 269.517 84.72C273.117 83.04 275.277 79.08 275.517 73.56V24C275.517 17.76 271.797 12.24 266.997 11.16C264.357 10.56 264.357 9.24 265.797 8.75999L290.877 0.239997C291.957 -0.120006 292.917 0.839996 292.917 2.16V52.68L317.997 25.68C317.997 24.36 317.157 23.28 315.957 22.8C315.237 22.56 314.757 22.08 314.757 21.36C314.757 20.76 315.237 20.4 315.957 20.4H333.717C334.437 20.4 334.917 20.76 334.917 21.36C334.917 22.08 334.437 22.56 333.837 22.8C325.197 25.68 319.797 29.04 311.757 36.48Z",
]

/** The mark alone. `thinking` turns it slowly while Spark reads files; it always turns. */
export function SparkMark({ thinking = false, className }: { thinking?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 105 115"
      aria-hidden
      data-slot="spark-mark"
      className={cn("size-5 shrink-0", thinking && "spark-thinking", className)}
      fill="currentColor"
    >
      {MARK.map((d) => (
        <path key={d} d={d} fillRule="evenodd" />
      ))}
    </svg>
  )
}

/** The wordmark: "Spark" alone, sized by cap height (15px in the app bar). */
export function SparkWordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 344 88"
      role="img"
      aria-label="Spark"
      className={cn("h-3.75 w-auto shrink-0 overflow-visible", className)}
      fill="currentColor"
    >
      {WORD.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

/**
 * The logo for the app's top-left corner: the wordmark. `by` adds "by Graphon Labs" for places
 * that introduce the product (sign-up, a launch page); the app itself shows the wordmark alone.
 */
export function SparkLogo({ by = false, className }: { by?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2.5 text-foreground", className)}>
      <SparkWordmark />
      {by && <span className="truncate type-label leading-none">by Graphon Labs</span>}
    </span>
  )
}

/**
 * The lockup: the mark and the wordmark together, for places outside the product (merchandise,
 * business cards, social, the sign-up page). Sized by the wordmark's cap height through
 * `font-size`: the mark is 1.71 caps tall and sits 0.45 of a cap away, as in the artwork
 * (public/brand/spark/spark-lockup.svg). Inside the app, use the wordmark or the mark alone.
 * `markClassName` colors the mark alone (`text-brand`); the word always keeps the text color.
 */
export function SparkLockup({ className, markClassName, style }: { className?: string; markClassName?: string; style?: React.CSSProperties }) {
  return (
    <span role="img" aria-label="Spark" className={cn("inline-flex shrink-0 items-center gap-[0.45em] text-[24px] leading-none text-foreground", className)} style={style}>
      <SparkMark className={cn("h-[1.71em] w-[1.56em]", markClassName)} />
      <svg viewBox="0 0 344 88" aria-hidden className="h-[1em] w-auto shrink-0 overflow-visible" fill="currentColor">
        {WORD.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  )
}
