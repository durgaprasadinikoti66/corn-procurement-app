"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, CheckCircle2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function BiddingSection() {
  const [quantity, setQuantity] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  if (submitted) {
    return (
      <Alert className="border-success bg-success/10">
        <CheckCircle2 className="h-4 w-4 text-success" />
        <AlertDescription className="text-success-foreground">
          Your bid of {quantity} MT has been submitted successfully!
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submit Your Bid</CardTitle>
        <CardDescription>Enter the quantity you can supply today</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity (MT)</Label>
            <Input
              id="quantity"
              type="number"
              placeholder="Enter quantity in MT"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
              min="1"
              max="100"
            />
            <p className="text-xs text-muted-foreground">Maximum bid limit: 100 MT per supplier</p>
          </div>

          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-sm">
              You can edit or withdraw your bid before the closing time
            </AlertDescription>
          </Alert>

          <Button type="submit" className="w-full" size="lg">
            Submit Bid
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
