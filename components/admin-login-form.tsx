"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import { Shield } from "lucide-react"

export function AdminLoginForm() {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  })

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Navigate to admin dashboard
    window.location.href = "/admin/dashboard"
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-center mb-4">
          <Image src="/sanstar-logo.png" alt="Sanstar" width={150} height={50} className="h-12 w-auto" />
        </div>
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
        </div>
        <CardTitle className="text-center">Admin Portal</CardTitle>
        <CardDescription className="text-center">Sign in to access the procurement dashboard</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="admin@sanstar.com"
              required
              value={credentials.email}
              onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter password"
              required
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
            />
          </div>

          <Button type="submit" className="w-full" size="lg">
            Sign In
          </Button>

          <Button variant="link" className="w-full" size="sm">
            Forgot password?
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
