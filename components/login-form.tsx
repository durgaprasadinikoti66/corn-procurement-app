"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import Image from "next/image"

export function LoginForm() {
  const [step, setStep] = useState<"mobile" | "otp">("mobile")
  const [mobile, setMobile] = useState("")

  const handleMobileSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep("otp")
  }

  const handleOtpVerify = () => {
    window.location.href = "/dashboard"
  }

  if (step === "otp") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Verify OTP</CardTitle>
          <CardDescription>Enter the 6-digit OTP sent to {mobile}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="otp">OTP</Label>
            <Input id="otp" placeholder="123456" maxLength={6} />
          </div>
          <div className="flex gap-3">
            <Button onClick={handleOtpVerify} className="flex-1">
              Verify & Login
            </Button>
            <Button variant="outline" onClick={() => setStep("mobile")}>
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
        <CardTitle>Supplier Login</CardTitle>
        <CardDescription>Enter your registered mobile number</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleMobileSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="mobile">Mobile Number</Label>
            <Input
              id="mobile"
              type="tel"
              placeholder="Enter 10-digit mobile"
              required
              maxLength={10}
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full">
            Send OTP
          </Button>
        </form>

        <div className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link href="/register" className="text-primary hover:underline">
            Register here
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
