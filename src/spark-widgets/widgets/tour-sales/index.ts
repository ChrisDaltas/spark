import type { WidgetEntry } from "@/spark-widgets/catalog/types";
import { entries as a } from "./_entries-a";
import { entries as b } from "./_entries-b";

/* Two builders filled this shelf in parallel, each owning one entries file. */
export const entries: WidgetEntry[] = [...a, ...b];
