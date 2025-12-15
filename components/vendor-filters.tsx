"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search } from "lucide-react"

export function VendorFilters() {
  const filters = [
    { label: "All", count: 342, active: false },
    { label: "Pending", count: 24, active: true },
    { label: "Approved", count: 298, active: false },
    { label: "Rejected", count: 20, active: false },
  ]

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {filters.map((filter) => (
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

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search by name, mobile, or location..." className="pl-9" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
