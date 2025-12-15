"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const allBids = [
  { id: 1, date: "Dec 15, 2025", quantity: 45, status: "accepted", rate: 2450, amount: "₹1,10,250" },
  { id: 2, date: "Dec 14, 2025", quantity: 50, status: "accepted", rate: 2440, amount: "₹1,22,000" },
  { id: 3, date: "Dec 13, 2025", quantity: 40, status: "partially", rate: 2440, acceptedQty: 30, amount: "₹73,200" },
  { id: 4, date: "Dec 12, 2025", quantity: 55, status: "rejected", rate: 2435 },
  { id: 5, date: "Dec 11, 2025", quantity: 48, status: "accepted", rate: 2430, amount: "₹1,16,640" },
]

export function BidsList() {
  return (
    <Tabs defaultValue="all" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="accepted">Accepted</TabsTrigger>
        <TabsTrigger value="partial">Partial</TabsTrigger>
        <TabsTrigger value="rejected">Rejected</TabsTrigger>
      </TabsList>

      <TabsContent value="all" className="space-y-3 mt-4">
        {allBids.map((bid) => (
          <Card key={bid.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-semibold text-lg">{bid.quantity} MT</div>
                  <div className="text-sm text-muted-foreground">{bid.date}</div>
                </div>
                <Badge
                  variant={
                    bid.status === "accepted" ? "default" : bid.status === "rejected" ? "destructive" : "secondary"
                  }
                  className={bid.status === "accepted" ? "bg-success text-success-foreground" : ""}
                >
                  {bid.status === "accepted" ? "Accepted" : bid.status === "partially" ? "Partial" : "Rejected"}
                </Badge>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rate:</span>
                  <span className="font-medium">₹{bid.rate}/quintal</span>
                </div>
                {bid.status === "partially" && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Accepted Qty:</span>
                    <span className="font-medium">{bid.acceptedQty} MT</span>
                  </div>
                )}
                {bid.amount && (
                  <div className="flex justify-between border-t pt-2">
                    <span className="text-muted-foreground">Amount:</span>
                    <span className="font-semibold text-success">{bid.amount}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </TabsContent>

      <TabsContent value="accepted" className="space-y-3 mt-4">
        {allBids
          .filter((bid) => bid.status === "accepted")
          .map((bid) => (
            <Card key={bid.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="font-semibold text-lg">{bid.quantity} MT</div>
                    <div className="text-sm text-muted-foreground">{bid.date}</div>
                  </div>
                  <Badge className="bg-success text-success-foreground">Accepted</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rate:</span>
                    <span className="font-medium">₹{bid.rate}/quintal</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="text-muted-foreground">Amount:</span>
                    <span className="font-semibold text-success">{bid.amount}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
      </TabsContent>

      <TabsContent value="partial" className="space-y-3 mt-4">
        {allBids
          .filter((bid) => bid.status === "partially")
          .map((bid) => (
            <Card key={bid.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="font-semibold text-lg">{bid.quantity} MT</div>
                    <div className="text-sm text-muted-foreground">{bid.date}</div>
                  </div>
                  <Badge variant="secondary">Partial</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rate:</span>
                    <span className="font-medium">₹{bid.rate}/quintal</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Accepted Qty:</span>
                    <span className="font-medium">{bid.acceptedQty} MT</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="text-muted-foreground">Amount:</span>
                    <span className="font-semibold text-success">{bid.amount}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
      </TabsContent>

      <TabsContent value="rejected" className="space-y-3 mt-4">
        {allBids
          .filter((bid) => bid.status === "rejected")
          .map((bid) => (
            <Card key={bid.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="font-semibold text-lg">{bid.quantity} MT</div>
                    <div className="text-sm text-muted-foreground">{bid.date}</div>
                  </div>
                  <Badge variant="destructive">Rejected</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rate:</span>
                    <span className="font-medium">₹{bid.rate}/quintal</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
      </TabsContent>
    </Tabs>
  )
}
