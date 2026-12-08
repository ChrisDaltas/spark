import { redirect } from "next/navigation"

// Explore was folded into Home: the sample data lives on /spark. Kept so old links still land.
export default function ExplorePage() {
  redirect("/spark")
}
