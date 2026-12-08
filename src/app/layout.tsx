import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import Script from "next/script";
import { TooltipProvider } from "@/components/ui/tooltip";
import { appearanceScript } from "@/lib/appearance-script";
import "./globals.css";

// Two voices: Instrument Sans for everything, Fraunces for marketing headlines. Fraunces carries the SOFT / WONK / opsz axes the brand relies on.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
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
      className={`${fraunces.variable} ${instrumentSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TooltipProvider>{children}</TooltipProvider>
        <Script id="spark-appearance" strategy="beforeInteractive">
          {appearanceScript}
        </Script>
      </body>
    </html>
  );
}
