"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle2 } from "lucide-react"
import Image from "next/image"

export function SupplierRegistrationForm() {
  const [step, setStep] = useState<"form" | "otp" | "success">("form")
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    location: "",
    gst: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep("otp")
  }

  const handleOtpVerify = () => {
    setStep("success")
  }

  if (step === "success") {
    return (
      <Card>
        <CardContent className="pt-12 pb-8 text-center">
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-success" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Registration Submitted!</h2>
          <p className="text-muted-foreground mb-8">
            Your registration has been submitted for approval. You'll receive a notification once approved.
          </p>
          <Button onClick={() => (window.location.href = "/")}>Back to Home</Button>
        </CardContent>
      </Card>
    )
  }

  if (step === "otp") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Verify Mobile Number</CardTitle>
          <CardDescription>Enter the 6-digit OTP sent to {formData.mobile}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="otp">OTP</Label>
            <Input id="otp" placeholder="123456" maxLength={6} />
          </div>
          <div className="flex gap-3">
            <Button onClick={handleOtpVerify} className="flex-1">
              Verify OTP
            </Button>
            <Button variant="outline" onClick={() => setStep("form")}>
              Back
            </Button>
          </div>
          <Button variant="link" className="w-full" size="sm">
            Resend OTP
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-center mb-4">
          <Image src="/sanstar-logo.png" alt="Sanstar" width={150} height={50} className="h-12 w-auto" />
        </div>
        <CardTitle>Supplier Registration</CardTitle>
        <CardDescription>Register to start bidding for corn procurement</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              placeholder="Enter your full name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="mobile">Mobile Number *</Label>
            <Input
              id="mobile"
              type="tel"
              placeholder="Enter 10-digit mobile"
              required
              maxLength={10}
              value={formData.mobile}
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location *</Label>
            <Input
              id="location"
              placeholder="District / Procurement center"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="gst">GST Number (Optional)</Label>
            <Input
              id="gst"
              placeholder="Enter GST number"
              value={formData.gst}
              onChange={(e) => setFormData({ ...formData, gst: e.target.value })}
            />
          </div>

          <Button type="submit" className="w-full">
            Continue
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
