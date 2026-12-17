import type { Metadata } from "next";
import { Fraunces, Inter, Instrument_Sans } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { appearanceScript } from "@/lib/appearance-script";
import "./globals.css";

// Graphon Labs pages: Instrument Sans for everything, Fraunces for marketing headlines. Fraunces carries the SOFT / WONK / opsz axes the brand relies on.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

// Spark's voice: Inter Display, which is Inter's variable font held at its largest optical size
// (opsz 32). The tool surface sets that axis once on <html>; see font-variation-settings on [data-surface="tool"] in globals.css.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Spark · Graphon concept",
    template: "%s · Spark concept",
  },
  description:
    "Design concept for Graphon's self-serve experience: pricing, credits, usage and upgrade. Not an official Graphon page.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      // Spark sets data-surface and data-theme on <html> before hydration (see spark/appearance.tsx)
      suppressHydrationWarning
      className={`${fraunces.variable} ${instrumentSans.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        {/* Inline in <head>, so Spark's surface and theme are on <html> before the first paint: no
            flash of the paper colors, and no transitions running from them. */}
        <script id="spark-appearance" dangerouslySetInnerHTML={{ __html: appearanceScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
