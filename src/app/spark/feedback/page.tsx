import type { Metadata } from "next"
import { FeedbackForm } from "@/components/spark/feedback-form"

export const metadata: Metadata = { title: "Feedback" }

export default function FeedbackPage() {
  return (
    <main className="mx-auto w-full max-w-[560px] flex-1 px-5 pt-12 pb-24 sm:px-8">
      <FeedbackForm />
    </main>
  )
}
