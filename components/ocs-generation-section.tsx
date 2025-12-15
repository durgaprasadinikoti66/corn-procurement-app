"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, FileText, CheckCircle2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function OCSGenerationSection() {
  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState(false)

  const approvedBids = [
    { id: "BID-2025-0451", supplier: "Rajesh Kumar", quantity: 50 },
    { id: "BID-2025-0452", supplier: "Amit Patel", quantity: 30 },
    { id: "BID-2025-0454", supplier: "Sanjay Desai", quantity: 40 },
  ]

  const handleGenerateOCS = () => {
    setGenerating(true)
    setTimeout(() => {
      setGenerating(false)
      setGenerated(true)
      setTimeout(() => setGenerated(false), 3000)
    }, 2000)
  }

  if (generated) {
    return (
      <Alert className="border-success bg-success/10">
        <CheckCircle2 className="h-4 w-4 text-success" />
        <AlertDescription className="text-success-foreground">
          3 Order Confirmation Sheets generated successfully! Suppliers will be notified via SMS and WhatsApp.
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Generate Order Confirmation Sheets</CardTitle>
            <CardDescription>Create OCS for approved bids</CardDescription>
          </div>
          <Button onClick={handleGenerateOCS} disabled={generating} className="bg-primary">
            <Plus className="w-4 h-4 mr-2" />
            {generating ? "Generating..." : `Generate ${approvedBids.length} OCS`}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Approved bids ready for OCS:</span>
            <Badge className="bg-success text-success-foreground">{approvedBids.length} bids</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {approvedBids.map((bid) => (
              <div key={bid.id} className="p-3 rounded-lg border bg-card">
                <div className="flex items-start justify-between mb-1">
                  <div className="text-sm font-medium">{bid.supplier}</div>
                  <FileText className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="text-xs text-muted-foreground">{bid.id}</div>
                <div className="text-lg font-bold text-primary mt-1">{bid.quantity} MT</div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
