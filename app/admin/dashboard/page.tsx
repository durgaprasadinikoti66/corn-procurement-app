import { AdminHeader } from "@/components/admin-header"
import { AdminStatsCards } from "@/components/admin-stats-cards"
import { AdminQuickActions } from "@/components/admin-quick-actions"
import { AdminRecentActivity } from "@/components/admin-recent-activity"

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      <div className="container max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Procurement Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Admin</p>
        </div>

        <AdminStatsCards />
        <AdminQuickActions />
        <AdminRecentActivity />
      </div>
    </div>
  )
}
