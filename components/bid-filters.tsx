"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"

export function BidFilters() {
  const statusFilters = [
    { label: "All Bids", count: 87, active: false },
    { label: "Pending", count: 16, active: true },
    { label: "Approved", count: 71, active: false },
  ]

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {statusFilters.map((filter) => (
              <Button
                key={filter.label}
                variant={filter.active ? "default" : "outline"}
                size="sm"
                className={filter.active ? "" : "bg-transparent"}
              >
                {filter.label}
                <Badge variant="secondary" className="ml-2">
                  {filter.count}
                </Badge>
              </Button>
            ))}
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <Select defaultValue="all">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="gujarat-a">Gujarat - Zone A</SelectItem>
                <SelectItem value="gujarat-b">Gujarat - Zone B</SelectItem>
                <SelectItem value="maharashtra-c">Maharashtra - Zone C</SelectItem>
              </SelectContent>
            </Select>

            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search supplier..." className="pl-9" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
