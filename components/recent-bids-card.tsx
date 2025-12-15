import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const recentBids = [
  { id: 1, date: "Dec 15, 2025", quantity: 45, status: "accepted", amount: "₹1,10,250" },
  { id: 2, date: "Dec 14, 2025", quantity: 50, status: "accepted", amount: "₹1,22,000" },
  { id: 3, date: "Dec 13, 2025", quantity: 40, status: "partially", amount: "₹73,200" },
]

export function RecentBidsCard() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Recent Bids</CardTitle>
            <CardDescription>Your latest bidding activity</CardDescription>
          </div>
          <Link href="/bids">
            <Button variant="ghost" size="sm">
              View All
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {recentBids.map((bid) => (
          <div
            key={bid.id}
            className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
          >
            <div className="space-y-1">
              <div className="text-sm font-medium">{bid.quantity} MT</div>
              <div className="text-xs text-muted-foreground">{bid.date}</div>
            </div>
            <div className="text-right space-y-1">
              <div className="text-sm font-semibold">{bid.amount}</div>
              <Badge
                variant={bid.status === "accepted" ? "default" : "secondary"}
                className={bid.status === "accepted" ? "bg-success text-success-foreground" : ""}
              >
                {bid.status === "accepted" ? "Accepted" : "Partial"}
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
