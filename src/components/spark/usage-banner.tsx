"use client"

import { useDemo } from "@/components/spark/demo-provider"
import { Banner, BannerActions, BannerText } from "@/components/ui/banner"
import { Button } from "@/components/ui/button"
import { creditAdvice, projection, RESET_LABEL } from "@/lib/demo"

const fmt = (n: number) => n.toLocaleString("en-US")

/**
 * The usage banner under the app bar, for signed-in workspaces only.
 * 50%: info, can be closed. 80%: warning, stays. 100%: out of credits, stays.
 * Each one says what happens next and offers one action: the one the advice recommends.
 */
export function UsageBanner() {
  const { preset, planId, used, total, status, openCredits, noticeDismissed, dismissNotice } = useDemo()
  if (preset.mode === "anonymous" || total <= 0) return null

  const share = used / total
  const pct = Math.round(share * 100)
  const advice = creditAdvice(planId, used, total, preset.day)
  const recommended = advice.pick === "topup" ? "Top up" : `Upgrade to ${advice.next.name}`

  if (status === "exhausted")
    return (
      <Banner variant="destructive">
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
        <BannerText title={`${pct}% of your credits used.`}>
          {projection(used, total, preset.day)} Then new questions pause until {RESET_LABEL}.
        </BannerText>
        <BannerActions>
          <Button variant="brand" size="sm" onClick={() => openCredits(advice.pick)}>
            {recommended}
          </Button>
        </BannerActions>
      </Banner>
    )

  if (share >= 0.5 && !noticeDismissed)
    return (
      <Banner variant="info" onDismiss={dismissNotice}>
        <BannerText title={`${pct}% of your credits used.`}>
          {fmt(used)} of {fmt(total)}. {projection(used, total, preset.day)}
        </BannerText>
        <BannerActions>
          <Button variant="link" size="sm" className="px-0" onClick={() => openCredits(advice.pick)}>
            Get more credits
          </Button>
        </BannerActions>
      </Banner>
    )

  return null
}
