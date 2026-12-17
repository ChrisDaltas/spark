import type { Metadata } from "next"
import { FeedbackForm } from "@/components/spark/feedback-form"

export const metadata: Metadata = { title: "Feedback" }

export default function FeedbackPage() {
  return (
    <main className="mx-auto w-full max-w-140 flex-1 px-5 pt-8 pb-24 sm:px-8 sm:pt-12">
      <div className="rounded-xl border bg-card p-5 sm:p-6">
        <FeedbackForm />
      </div>
    </main>
  )
}
