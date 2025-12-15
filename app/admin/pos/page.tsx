import { AdminHeader } from "@/components/admin-header"
import { OCSGenerationSection } from "@/components/ocs-generation-section"
import { OCSList } from "@/components/ocs-list"
import { OCSFilters } from "@/components/ocs-filters"

export default function OCSPage() {
  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      <div className="container max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Order Confirmation Sheet Management</h1>
          <p className="text-muted-foreground">Generate and manage order confirmation sheets</p>
        </div>

        <OCSGenerationSection />
        <OCSFilters />
        <OCSList />
      </div>
    </div>
  )
}
