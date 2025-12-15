import { AdminHeader } from "@/components/admin-header"
import { POGenerationSection } from "@/components/po-generation-section"
import { POList } from "@/components/po-list"
import { POFilters } from "@/components/po-filters"

export default function POsPage() {
  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      <div className="container max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Purchase Order Management</h1>
          <p className="text-muted-foreground">Generate and manage purchase orders</p>
        </div>

        <POGenerationSection />
        <POFilters />
        <POList />
      </div>
    </div>
  )
}
