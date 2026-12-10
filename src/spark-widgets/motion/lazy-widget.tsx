"use client";

import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react";
import { cn } from "cn";
import type { WidgetEntry } from "@/spark-widgets/catalog/types";
import { SPAN } from "@/spark-widgets/motion/widget";

/** Mount a widget this far before it scrolls into view… */
const MOUNT_MARGIN = "400px 0px";
/** …and unmount it once it is this far away, so one on the edge doesn't flicker. */
const KEEP_MARGIN = "1400px 0px";

function useIntersecting(ref: RefObject<Element | null>, rootMargin: string) {
  const [hit, setHit] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setHit(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return hit;
}

/**
 * A widget that only lives while it is near the viewport. Off screen it is a quiet placeholder of
 * the same size, so the grid never shifts and none of its timers or charts run. `children` sits
 * under the widget (its name in a gallery).
 */
export function LazyWidget({
  entry,
  index,
  className,
  children,
}: {
  entry: WidgetEntry;
  index: number;
  className?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useIntersecting(ref, MOUNT_MARGIN);
  const keep = useIntersecting(ref, KEEP_MARGIN);
  // Mounts once near, and stays mounted until it is far away (state adjusted while rendering).
  const [mounted, setMounted] = useState(false);
  const want = near || (mounted && keep);
  if (want !== mounted) setMounted(want);

  return (
    <div
      ref={ref}
      className={cn("relative grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]", SPAN[entry.size], className)}
      data-widget={entry.id}
    >
      {mounted ? <entry.Component index={index % 6} /> : <div aria-hidden className="rounded-lg border bg-muted" />}
      {children}
    </div>
  );
}
