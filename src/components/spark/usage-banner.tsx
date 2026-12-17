"use client"

import { CircleAlert, TriangleAlert } from "lucide-react"
import { useDemo } from "@/components/spark/demo-provider"
import { Banner, BannerActions, BannerText } from "@/components/ui/banner"
import { Button } from "@/components/ui/button"
import { creditAdvice, projection, RESET_LABEL } from "@/lib/demo"

/**
 * The usage banner under the app bar, for signed-in workspaces only, and only when there is
 * something to do: 80% (warning) and 100% (out of credits). Both stay. The credit bar already
 * shows the percentage, so the banner says what happens next instead of repeating it, and offers
 * one action: the one the advice recommends. No 50% banner: it only repeated the bar. The status
 * color sits on the banner's edge and its icon only; the words stay ink.
 */
export function UsageBanner() {
  const { preset, planId, used, total, status, openCredits } = useDemo()
  if (preset.mode === "anonymous" || total <= 0) return null

  const advice = creditAdvice(planId, used, total, preset.day)
  const recommended = advice.pick === "topup" ? "Top up" : `Upgrade to ${advice.next.name}`

  if (status === "exhausted")
    return (
      <Banner variant="destructive">
        <CircleAlert aria-hidden className="size-4 shrink-0 text-destructive" />
        <BannerText title="You're out of credits.">
          Your files and past answers are safe. New questions are paused until {RESET_LABEL}, or until you add credits.
        </BannerText>
        <BannerActions>
          {/* Ink, not brand: in a conversation the out-of-credits gate carries the view's one brand button. */}
          <Button size="sm" onClick={() => openCredits(advice.pick)}>
            {recommended}
          </Button>
        </BannerActions>
      </Banner>
    )

  if (status === "warning")
    return (
      <Banner variant="warning">
        <TriangleAlert aria-hidden className="size-4 shrink-0 text-warning" />
        <BannerText title="Running low on credits.">
          {projection(used, total, preset.day)} Then new questions pause until {RESET_LABEL}.
        </BannerText>
        <BannerActions>
          {/* Ink: the banner is chrome on every page, and the page body (or a dialog over it) carries
              the view's one orange button. */}
          <Button size="sm" onClick={() => openCredits(advice.pick)}>
            {recommended}
          </Button>
        </BannerActions>
      </Banner>
    )

  return null
}
