import { AdminHeader } from "@/components/admin-header"
import { ReportsOverview } from "@/components/reports-overview"
import { ProcurementTrendsChart } from "@/components/procurement-trends-chart"
import { SupplierPerformanceTable } from "@/components/supplier-performance-table"
import { LocationAnalytics } from "@/components/location-analytics"

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      <div className="container max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Reports & Analytics</h1>
            <p className="text-muted-foreground">Procurement insights and performance metrics</p>
          </div>
        </div>

        <ReportsOverview />

        <div className="grid lg:grid-cols-2 gap-6">
          <ProcurementTrendsChart />
          <LocationAnalytics />
        </div>

        <SupplierPerformanceTable />
      </div>
    </div>
  )
}
