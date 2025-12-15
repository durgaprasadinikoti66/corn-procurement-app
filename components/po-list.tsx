"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Eye, User, MapPin, Calendar, DollarSign } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import Image from "next/image"

interface PO {
  id: string
  supplierId: string
  supplierName: string
  quantity: number
  rate: number
  totalValue: number
  location: string
  issueDate: string
  deliveryDate: string
  status: "active" | "completed" | "cancelled"
}

export function POList() {
  const pos: PO[] = [
    {
      id: "PO-2025-0891",
      supplierId: "SUP-2025-1234",
      supplierName: "Rajesh Kumar",
      quantity: 50,
      rate: 2450,
      totalValue: 122500,
      location: "Gujarat Plant - Zone A",
      issueDate: "2025-01-15",
      deliveryDate: "2025-01-17",
      status: "active",
    },
    {
      id: "PO-2025-0892",
      supplierId: "SUP-2025-1235",
      supplierName: "Amit Patel",
      quantity: 30,
      rate: 2450,
      totalValue: 73500,
      location: "Gujarat Plant - Zone A",
      issueDate: "2025-01-15",
      deliveryDate: "2025-01-17",
      status: "active",
    },
    {
      id: "PO-2025-0890",
      supplierId: "SUP-2025-1233",
      supplierName: "Suresh Yadav",
      quantity: 45,
      rate: 2390,
      totalValue: 107550,
      location: "Gujarat Plant - Zone A",
      issueDate: "2025-01-14",
      deliveryDate: "2025-01-16",
      status: "completed",
    },
  ]

  const PODetailsDialog = ({ po }: { po: PO }) => (
    <DialogContent className="max-w-2xl">
      <DialogHeader>
        <div className="flex items-center justify-between">
          <div>
            <DialogTitle>Purchase Order Details</DialogTitle>
            <DialogDescription>{po.id}</DialogDescription>
          </div>
          <Image src="/sanstar-logo.png" alt="Sanstar" width={100} height={35} className="h-8 w-auto" />
        </div>
      </DialogHeader>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-muted-foreground text-xs">PO Number</Label>
            <p className="font-semibold">{po.id}</p>
          </div>
          <div>
            <Label className="text-muted-foreground text-xs">Issue Date</Label>
            <p className="font-semibold">{po.issueDate}</p>
          </div>
          <div>
            <Label className="text-muted-foreground text-xs">Delivery Date</Label>
            <p className="font-semibold">{po.deliveryDate}</p>
          </div>
          <div>
            <Label className="text-muted-foreground text-xs">Status</Label>
            <Badge
              variant={po.status === "active" ? "default" : "secondary"}
              className={po.status === "active" ? "bg-success text-success-foreground" : ""}
            >
              {po.status.charAt(0).toUpperCase() + po.status.slice(1)}
            </Badge>
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="font-semibold mb-3">Supplier Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-muted-foreground text-xs">Supplier Name</Label>
              <p className="font-medium">{po.supplierName}</p>
            </div>
            <div>
              <Label className="text-muted-foreground text-xs">Supplier ID</Label>
              <p className="font-medium">{po.supplierId}</p>
            </div>
            <div className="col-span-2">
              <Label className="text-muted-foreground text-xs">Delivery Location</Label>
              <p className="font-medium">{po.location}</p>
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="font-semibold mb-3">Order Details</h3>
          <div className="rounded-lg border">
            <div className="p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Quantity</span>
                <span className="font-semibold">{po.quantity} MT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rate per Quintal</span>
                <span className="font-semibold">₹{po.rate}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg">
                <span className="font-semibold">Total Value</span>
                <span className="font-bold text-primary">₹{po.totalValue.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button className="flex-1">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
          <Button variant="outline" className="flex-1 bg-transparent">
            Send to Supplier
          </Button>
        </div>
      </div>
    </DialogContent>
  )

  return (
    <div className="space-y-4">
      {pos.map((po) => (
        <Card key={po.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2">
                  PO #{po.id}
                  <Badge
                    variant={po.status === "active" ? "default" : "secondary"}
                    className={po.status === "active" ? "bg-success text-success-foreground" : ""}
                  >
                    {po.status.charAt(0).toUpperCase() + po.status.slice(1)}
                  </Badge>
                </CardTitle>
                <CardDescription>Issued on {po.issueDate}</CardDescription>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">₹{(po.totalValue / 1000).toFixed(1)}K</div>
                <div className="text-xs text-muted-foreground">{po.quantity} MT</div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4 text-muted-foreground" />
                <span>{po.supplierName}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{po.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span>Delivery: {po.deliveryDate}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="w-4 h-4 text-muted-foreground" />
                <span>Rate: ₹{po.rate}/quintal</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="bg-transparent">
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </DialogTrigger>
                <PODetailsDialog po={po} />
              </Dialog>
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
