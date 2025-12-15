"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, Eye, Phone, MapPin, FileText, Calendar } from "lucide-react"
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

interface Vendor {
  id: string
  name: string
  mobile: string
  location: string
  gst: string
  registeredDate: string
  status: "pending" | "approved" | "rejected"
}

export function VendorApprovalList() {
  const [vendors, setVendors] = useState<Vendor[]>([
    {
      id: "SUP-2025-0245",
      name: "Amit Patel",
      mobile: "+91 98765 43201",
      location: "Gujarat Plant - Zone A",
      gst: "24XXXXX1234X1ZA",
      registeredDate: "2025-01-15",
      status: "pending",
    },
    {
      id: "SUP-2025-0246",
      name: "Priya Sharma",
      mobile: "+91 98765 43202",
      location: "Gujarat Plant - Zone B",
      gst: "24XXXXX1234X1ZB",
      registeredDate: "2025-01-15",
      status: "pending",
    },
    {
      id: "SUP-2025-0247",
      name: "Rahul Kumar",
      mobile: "+91 98765 43203",
      location: "Gujarat Plant - Zone A",
      gst: "",
      registeredDate: "2025-01-14",
      status: "pending",
    },
    {
      id: "SUP-2025-0248",
      name: "Sanjay Desai",
      mobile: "+91 98765 43204",
      location: "Maharashtra Plant - Zone C",
      gst: "27XXXXX1234X1ZC",
      registeredDate: "2025-01-14",
      status: "pending",
    },
  ])

  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null)
  const [rejectReason, setRejectReason] = useState("")

  const handleApprove = (vendorId: string) => {
    setVendors(vendors.map((v) => (v.id === vendorId ? { ...v, status: "approved" as const } : v)))
  }

  const handleReject = (vendorId: string) => {
    setVendors(vendors.map((v) => (v.id === vendorId ? { ...v, status: "rejected" as const } : v)))
    setRejectReason("")
  }

  return (
    <div className="space-y-4">
      {vendors.map((vendor) => (
        <Card key={vendor.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2">
                  {vendor.name}
                  <Badge
                    variant={
                      vendor.status === "approved"
                        ? "default"
                        : vendor.status === "rejected"
                          ? "destructive"
                          : "secondary"
                    }
                    className={
                      vendor.status === "pending"
                        ? "bg-warning text-warning-foreground"
                        : vendor.status === "approved"
                          ? "bg-success text-success-foreground"
                          : ""
                    }
                  >
                    {vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}
                  </Badge>
                </CardTitle>
                <CardDescription>Supplier ID: {vendor.id}</CardDescription>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" onClick={() => setSelectedVendor(vendor)}>
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Vendor Details</DialogTitle>
                    <DialogDescription>Complete information about the supplier</DialogDescription>
                  </DialogHeader>
                  {selectedVendor && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-muted-foreground">Name</Label>
                          <p className="font-medium">{selectedVendor.name}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Supplier ID</Label>
                          <p className="font-medium">{selectedVendor.id}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Mobile</Label>
                          <p className="font-medium">{selectedVendor.mobile}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Location</Label>
                          <p className="font-medium">{selectedVendor.location}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">GST Number</Label>
                          <p className="font-medium">{selectedVendor.gst || "Not provided"}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Registered Date</Label>
                          <p className="font-medium">{selectedVendor.registeredDate}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span>{vendor.mobile}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{vendor.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <span>{vendor.gst || "No GST"}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span>{vendor.registeredDate}</span>
              </div>
            </div>

            {vendor.status === "pending" && (
              <div className="flex gap-2">
                <Button
                  onClick={() => handleApprove(vendor.id)}
                  className="bg-success text-success-foreground hover:bg-success/90"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Approve Vendor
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
                      <DialogTitle>Reject Vendor</DialogTitle>
                      <DialogDescription>Please provide a reason for rejection</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="reason">Rejection Reason</Label>
                        <Textarea
                          id="reason"
                          placeholder="Enter reason for rejecting this vendor..."
                          value={rejectReason}
                          onChange={(e) => setRejectReason(e.target.value)}
                          rows={4}
                        />
                      </div>
                      <Button
                        onClick={() => handleReject(vendor.id)}
                        variant="destructive"
                        disabled={!rejectReason.trim()}
                      >
                        Confirm Rejection
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            )}

            {vendor.status === "approved" && (
              <div className="flex items-center gap-2 text-success">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-sm font-medium">Vendor approved and active</span>
              </div>
            )}

            {vendor.status === "rejected" && (
              <div className="flex items-center gap-2 text-destructive">
                <XCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Vendor registration rejected</span>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
