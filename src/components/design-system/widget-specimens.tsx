"use client"

import { findWidget } from "@/spark-widgets/catalog"
import { SparkWidgets } from "@/spark-widgets/provider"

const SHOWN = ["fitness/activity-rings", "smart-home/thermostat", "weather/sun-arc"]

/** Three real Spark Widgets (two small, one medium) on the widget grid, for the reference. */
export function WidgetSpecimens() {
  const widgets = SHOWN.map((key) => findWidget(key)).filter((w) => w !== undefined)
  return (
    <SparkWidgets fallback={<div className="h-50" />}>
      <div className="widget-shelf">
        <div className="widget-grid">
          {widgets.map((w, i) => (
            <w.entry.Component key={w.key} index={i} />
          ))}
        </div>
      </div>
    </SparkWidgets>
  )
}
