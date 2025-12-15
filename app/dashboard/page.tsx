import { DashboardHeader } from "@/components/dashboard-header"
import { DailyRateCard } from "@/components/daily-rate-card"
import { BiddingSection } from "@/components/bidding-section"
import { RecentBidsCard } from "@/components/recent-bids-card"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <DashboardHeader />
      <div className="container max-w-2xl mx-auto px-4 py-6 space-y-6">
        <DailyRateCard />
        <BiddingSection />
        <RecentBidsCard />
      </div>
    </div>
  )
}
