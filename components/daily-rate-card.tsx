"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Clock, MapPin } from "lucide-react"

export function DailyRateCard() {
  return (
    <Card className="bg-gradient-to-br from-accent/10 to-accent/20 border-accent/30">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Today's Rate</CardTitle>
          <Badge variant="secondary" className="gap-1">
            <Clock className="w-3 h-3" />
            Open
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="text-4xl font-bold text-primary">₹2,450</div>
          <div className="text-sm text-muted-foreground">per quintal</div>
          <div className="flex items-center gap-1 text-xs text-success mt-1">
            <TrendingUp className="w-3 h-3" />
            <span>+2.5% from yesterday</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2 border-t">
          <div>
            <div className="text-xs text-muted-foreground">Total Demand</div>
            <div className="text-lg font-semibold">500 MT</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Bids Received</div>
            <div className="text-lg font-semibold">320 MT</div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <MapPin className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">Gujarat Plant - Zone A</span>
        </div>

        <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
          <div className="text-sm font-medium text-warning-foreground">Bidding closes in</div>
          <div className="text-2xl font-bold text-warning-foreground">2h 45m</div>
        </div>
      </CardContent>
    </Card>
  )
}
