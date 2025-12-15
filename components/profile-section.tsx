"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User, MapPin, Phone, FileText, LogOut } from "lucide-react"

export function ProfileSection() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Supplier Information</CardTitle>
            <Badge className="bg-success text-success-foreground">Approved</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="font-semibold">Rajesh Kumar</div>
              <div className="text-sm text-muted-foreground">Supplier ID: SUP-2025-1234</div>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t">
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span>Gujarat Plant - Zone A</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <FileText className="w-4 h-4 text-muted-foreground" />
              <span>GST: 24XXXXX1234X1ZX</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 rounded-lg bg-secondary">
              <div className="text-2xl font-bold">24</div>
              <div className="text-sm text-muted-foreground">Total Bids</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-secondary">
              <div className="text-2xl font-bold">18</div>
              <div className="text-sm text-muted-foreground">Accepted</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-secondary">
              <div className="text-2xl font-bold">890 MT</div>
              <div className="text-sm text-muted-foreground">Total Supply</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-secondary">
              <div className="text-2xl font-bold">75%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button variant="outline" className="w-full bg-transparent" size="lg">
        <LogOut className="w-4 h-4 mr-2" />
        Logout
      </Button>
    </div>
  )
}
