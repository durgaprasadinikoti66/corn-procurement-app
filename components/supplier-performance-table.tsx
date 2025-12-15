"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function SupplierPerformanceTable() {
  const suppliers = [
    {
      id: "SUP-2025-1234",
      name: "Rajesh Kumar",
      location: "Gujarat A",
      totalSupplied: 890,
      avgQuality: 4.5,
      onTimeDelivery: "96%",
      status: "Excellent",
    },
    {
      id: "SUP-2025-1235",
      name: "Amit Patel",
      location: "Gujarat A",
      totalSupplied: 1120,
      avgQuality: 4.8,
      onTimeDelivery: "98%",
      status: "Excellent",
    },
    {
      id: "SUP-2025-1236",
      name: "Priya Sharma",
      location: "Gujarat B",
      totalSupplied: 650,
      avgQuality: 4.2,
      onTimeDelivery: "92%",
      status: "Good",
    },
    {
      id: "SUP-2025-1237",
      name: "Sanjay Desai",
      location: "Maharashtra C",
      totalSupplied: 780,
      avgQuality: 4.6,
      onTimeDelivery: "95%",
      status: "Excellent",
    },
    {
      id: "SUP-2025-1238",
      name: "Rahul Kumar",
      location: "Gujarat A",
      totalSupplied: 420,
      avgQuality: 3.9,
      onTimeDelivery: "88%",
      status: "Average",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Top Supplier Performance</CardTitle>
            <CardDescription>Key metrics for active suppliers</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Supplier</TableHead>
                <TableHead>Location</TableHead>
                <TableHead className="text-right">Total Supplied (MT)</TableHead>
                <TableHead className="text-right">Avg Quality</TableHead>
                <TableHead className="text-right">On-Time Delivery</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {suppliers.map((supplier) => (
                <TableRow key={supplier.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{supplier.name}</div>
                      <div className="text-xs text-muted-foreground">{supplier.id}</div>
                    </div>
                  </TableCell>
                  <TableCell>{supplier.location}</TableCell>
                  <TableCell className="text-right font-medium">{supplier.totalSupplied}</TableCell>
                  <TableCell className="text-right">
                    <span className="text-accent-foreground">⭐ {supplier.avgQuality}</span>
                  </TableCell>
                  <TableCell className="text-right">{supplier.onTimeDelivery}</TableCell>
                  <TableCell>
                    <Badge
                      variant={supplier.status === "Excellent" ? "default" : "secondary"}
                      className={
                        supplier.status === "Excellent"
                          ? "bg-success text-success-foreground"
                          : supplier.status === "Good"
                            ? "bg-accent/20 text-accent-foreground"
                            : ""
                      }
                    >
                      {supplier.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
