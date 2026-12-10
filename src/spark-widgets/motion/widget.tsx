"use client";

import { motion, useReducedMotion } from "motion/react";
import { type ReactNode, useState } from "react";
import { cn } from "cn";
import { IconTile, type Hue } from "@/components/ui/icon-tile";

/**
 * The shell every Spark Widget renders in. Rebuilt for Spark on Dec 10, 2026 from the Panora kit's
 * shell: a Graphon card (card ground, 1px border, the tool's lg corner, 9px) instead of an iOS
 * squircle, no hover glow (Graphon keeps glow for onboarding only), and the header's icon on a
 * hue tile. A live widget (an alarm, a doorbell ringing) gets the featured ring instead of a glow.
 * The props stay the kit's, so its 366 widgets render unchanged.
 */

/** Widget families: small 1×1, medium 2×1, large 2×2, extra-large 4×2, on a 196px cell. */
export type WidgetSize = "small" | "medium" | "large" | "xlarge";

export const SPAN: Record<WidgetSize, string> = {
  small: "col-span-1 row-span-1",
  medium: "col-span-2 row-span-1",
  large: "col-span-2 row-span-2",
  xlarge: "col-span-2 sm:col-span-4 row-span-2",
};

export interface WidgetProps {
  size: WidgetSize;
  /** Position in the grid, used to stagger the entrance. */
  index?: number;
  /** The kit's hover glow. Spark draws no glow; kept so widgets compile unchanged. */
  glow?: unknown;
  /** A live event (an alarm, a ring): the widget takes the featured ring. */
  glowActive?: boolean;
  /** Presses down on tap. Off for widgets whose children are controls. */
  pressable?: boolean;
  onPress?: () => void;
  /** Replaces the surface fill, for full-bleed tinted widgets. */
  surfaceClassName?: string;
  className?: string;
  label?: string;
  /** The kit's running edge light, for live states: the featured ring here too. */
  beam?: unknown;
  children: ReactNode;
}

export function Widget({
  size,
  index = 0,
  glowActive,
  pressable = false,
  onPress,
  surfaceClassName,
  className,
  label,
  beam,
  children,
}: WidgetProps) {
  const reduce = useReducedMotion();
  // The stagger belongs to the entrance alone; a press settles at once.
  const [landed, setLanded] = useState(false);
  const live = Boolean(glowActive || beam);

  return (
    <motion.article
      aria-label={label}
      data-slot="spark-widget"
      className={cn("relative isolate min-h-0 min-w-0", SPAN[size], className)}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { delay: landed ? 0 : 0.04 * index, type: "spring", stiffness: 260, damping: 26 },
      }}
      onAnimationComplete={() => setLanded(true)}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
      whileTap={pressable && !reduce ? { scale: 0.98 } : undefined}
      onClick={onPress}
      style={{ cursor: pressable ? "pointer" : undefined }}
    >
      <div
        className={cn(
          "relative h-full overflow-hidden rounded-lg border bg-card text-card-foreground transition-shadow",
          live && "border-edge shadow-featured",
          surfaceClassName,
        )}
      >
        <div className="relative flex h-full flex-col p-4">{children}</div>
      </div>
    </motion.article>
  );
}

/** The kit tints its header icon with an iOS color; Spark gives it the matching hue's tile. */
const HUE_OF: Record<string, Hue> = {
  red: "red",
  orange: "orange",
  yellow: "yellow",
  green: "green",
  mint: "cyan",
  teal: "cyan",
  blue: "blue",
  indigo: "blue",
  purple: "violet",
  pink: "pink",
};
const hueOf = (tint: string): Hue => HUE_OF[/--ios-([a-z]+)/.exec(tint)?.[1] ?? ""] ?? "cyan";

/** The small title row most widgets open with: an icon on a hue tile, a title and a subtitle. */
export function WidgetHeader({
  icon,
  title,
  subtitle,
  tint = "var(--ios-teal)",
  extra,
}: {
  icon?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  tint?: string;
  extra?: ReactNode;
}) {
  return (
    <div className="flex items-start gap-2">
      {icon ? (
        <IconTile hue={hueOf(tint)} size="sm">
          {icon}
        </IconTile>
      ) : null}
      <div className="min-w-0 flex-1 leading-tight">
        <div className="truncate text-[length:var(--text-caption)] font-semibold text-foreground">{title}</div>
        {subtitle ? (
          <div className="truncate text-[length:var(--text-label)] text-muted-foreground">{subtitle}</div>
        ) : null}
      </div>
      {extra}
    </div>
  );
}
