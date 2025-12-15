"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, User, Package, MapPin, Clock } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface Bid {
  id: string
  supplierId: string
  supplierName: string
  quantity: number
  location: string
  submittedAt: string
  status: "pending" | "approved" | "rejected"
  supplierRating: number
  pastSupplies: number
}

export function BidReviewList() {
  const [bids, setBids] = useState<Bid[]>([
    {
      id: "BID-2025-0451",
      supplierId: "SUP-2025-1234",
      supplierName: "Rajesh Kumar",
      quantity: 50,
      location: "Gujarat Plant - Zone A",
      submittedAt: "2025-01-15 10:30 AM",
      status: "pending",
      supplierRating: 4.5,
      pastSupplies: 24,
    },
    {
      id: "BID-2025-0452",
      supplierId: "SUP-2025-1235",
      supplierName: "Amit Patel",
      quantity: 30,
      location: "Gujarat Plant - Zone A",
      submittedAt: "2025-01-15 10:35 AM",
      status: "pending",
      supplierRating: 4.8,
      pastSupplies: 32,
    },
    {
      id: "BID-2025-0453",
      supplierId: "SUP-2025-1236",
      supplierName: "Priya Sharma",
      quantity: 25,
      location: "Gujarat Plant - Zone A",
      submittedAt: "2025-01-15 10:42 AM",
      status: "pending",
      supplierRating: 4.2,
      pastSupplies: 18,
    },
    {
      id: "BID-2025-0454",
      supplierId: "SUP-2025-1237",
      supplierName: "Sanjay Desai",
      quantity: 40,
      location: "Gujarat Plant - Zone A",
      submittedAt: "2025-01-15 10:48 AM",
      status: "pending",
      supplierRating: 4.6,
      pastSupplies: 28,
    },
  ])

  const [rejectReason, setRejectReason] = useState("")

  const handleApproveBid = (bidId: string) => {
    setBids(bids.map((b) => (b.id === bidId ? { ...b, status: "approved" as const } : b)))
  }

  const handleRejectBid = (bidId: string) => {
    setBids(bids.map((b) => (b.id === bidId ? { ...b, status: "rejected" as const } : b)))
    setRejectReason("")
  }

  const handleBulkApprove = () => {
    setBids(bids.map((b) => (b.status === "pending" ? { ...b, status: "approved" as const } : b)))
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Bid List</h2>
        <Button onClick={handleBulkApprove} className="bg-success text-success-foreground hover:bg-success/90">
          <CheckCircle2 className="w-4 h-4 mr-2" />
          Approve All Pending
        </Button>
      </div>

      {bids.map((bid) => (
        <Card key={bid.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {bid.supplierName}
                  <Badge
                    variant={
                      bid.status === "approved" ? "default" : bid.status === "rejected" ? "destructive" : "secondary"
                    }
                    className={
                      bid.status === "pending"
                        ? "bg-warning text-warning-foreground"
                        : bid.status === "approved"
                          ? "bg-success text-success-foreground"
                          : ""
                    }
                  >
                    {bid.status.charAt(0).toUpperCase() + bid.status.slice(1)}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Bid ID: {bid.id} • Supplier: {bid.supplierId}
                </CardDescription>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">{bid.quantity} MT</div>
                <div className="text-xs text-muted-foreground">Quantity Bid</div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{bid.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span>{bid.submittedAt}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Package className="w-4 h-4 text-muted-foreground" />
                <span>{bid.pastSupplies} past supplies</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-accent-foreground">⭐ {bid.supplierRating} rating</span>
              </div>
            </div>

            {bid.status === "pending" && (
              <div className="flex gap-2">
                <Button
                  onClick={() => handleApproveBid(bid.id)}
                  className="bg-success text-success-foreground hover:bg-success/90"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Approve Bid
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="border-destructive text-destructive hover:bg-destructive/10 bg-transparent"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Reject Bid</DialogTitle>
                      <DialogDescription>Provide a reason for rejecting bid from {bid.supplierName}</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="reason">Rejection Reason</Label>
                        <Textarea
                          id="reason"
                          placeholder="Enter reason for rejection..."
                          value={rejectReason}
                          onChange={(e) => setRejectReason(e.target.value)}
                          rows={4}
                        />
                      </div>
                      <Button
                        onClick={() => handleRejectBid(bid.id)}
                        variant="destructive"
                        className="w-full"
                        disabled={!rejectReason.trim()}
                      >
                        Confirm Rejection
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            )}

            {bid.status === "approved" && (
              <div className="flex items-center gap-2 text-success">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-sm font-medium">Bid approved - Ready for OCS generation</span>
              </div>
            )}

            {bid.status === "rejected" && (
              <div className="flex items-center gap-2 text-destructive">
                <XCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Bid rejected</span>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
