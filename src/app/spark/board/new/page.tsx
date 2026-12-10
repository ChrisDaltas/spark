import type { Metadata } from "next"
import { NewBoard } from "@/components/spark/project/new-board"

export const metadata: Metadata = { title: "New dashboard" }

/** Make one dashboard from several connected sources, by saying what you want to see. */
export default function NewBoardPage() {
  return <NewBoard />
}
