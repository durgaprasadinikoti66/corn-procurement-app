import { DashboardHeader } from "@/components/dashboard-header"
import { BidsList } from "@/components/bids-list"

export default function BidsPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <DashboardHeader />
      <div className="container max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">My Bids</h1>
        <BidsList />
      </div>
    </div>
  )
}
