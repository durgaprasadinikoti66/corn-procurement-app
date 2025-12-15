"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon, TrendingUp, Package, Clock, CheckCircle2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function RatePostingForm() {
  const [date, setDate] = useState<Date>(new Date())
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    location: "",
    rate: "",
    quantity: "",
    biddingStartTime: "",
    biddingEndTime: "",
    notes: "",
  })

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
          Daily rate posted successfully! Suppliers will be notified via SMS and WhatsApp.
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Post Daily Rate</CardTitle>
        <CardDescription>Set procurement rate and quantity for today's bidding</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={date} onSelect={(d) => d && setDate(d)} initialFocus />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location / Zone</Label>
              <Select
                value={formData.location}
                onValueChange={(value) => setFormData({ ...formData, location: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gujarat-zone-a">Gujarat Plant - Zone A</SelectItem>
                  <SelectItem value="gujarat-zone-b">Gujarat Plant - Zone B</SelectItem>
                  <SelectItem value="maharashtra-zone-c">Maharashtra Plant - Zone C</SelectItem>
                  <SelectItem value="mp-zone-d">Madhya Pradesh Plant - Zone D</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="rate" className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                Rate per Quintal (₹)
              </Label>
              <Input
                id="rate"
                type="number"
                placeholder="2450"
                value={formData.rate}
                onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
                required
                min="1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity" className="flex items-center gap-2">
                <Package className="w-4 h-4 text-primary" />
                Demand Quantity (MT)
              </Label>
              <Input
                id="quantity"
                type="number"
                placeholder="500"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
                min="1"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Bidding Window
            </Label>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startTime" className="text-sm text-muted-foreground">
                  Start Time
                </Label>
                <Input
                  id="startTime"
                  type="time"
                  value={formData.biddingStartTime}
                  onChange={(e) => setFormData({ ...formData, biddingStartTime: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endTime" className="text-sm text-muted-foreground">
                  End Time
                </Label>
                <Input
                  id="endTime"
                  type="time"
                  value={formData.biddingEndTime}
                  onChange={(e) => setFormData({ ...formData, biddingEndTime: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any special instructions or quality requirements..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
            />
          </div>

          <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
            <h4 className="font-semibold mb-2 text-accent-foreground">Rate Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Rate:</span>
                <span className="ml-2 font-semibold">₹{formData.rate || "0"} / quintal</span>
              </div>
              <div>
                <span className="text-muted-foreground">Quantity:</span>
                <span className="ml-2 font-semibold">{formData.quantity || "0"} MT</span>
              </div>
              <div>
                <span className="text-muted-foreground">Total Value:</span>
                <span className="ml-2 font-semibold">
                  ₹
                  {formData.rate && formData.quantity
                    ? ((Number.parseFloat(formData.rate) * Number.parseFloat(formData.quantity) * 10) / 100000).toFixed(
                        2,
                      )
                    : "0"}{" "}
                  Lakhs
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Location:</span>
                <span className="ml-2 font-semibold">{formData.location || "Not selected"}</span>
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg">
            Post Rate & Notify Suppliers
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
