import { AdminHeader } from "@/components/admin-header"
import { BidReviewList } from "@/components/bid-review-list"
import { BidFilters } from "@/components/bid-filters"
import { BidSummaryStats } from "@/components/bid-summary-stats"

export default function BidsPage() {
  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      <div className="container max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Bid Management</h1>
          <p className="text-muted-foreground">Review and approve supplier bids</p>
        </div>

        <BidSummaryStats />
        <BidFilters />
        <BidReviewList />
      </div>
    </div>
  )
}
