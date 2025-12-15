import { AdminHeader } from "@/components/admin-header"
import { VendorApprovalList } from "@/components/vendor-approval-list"
import { VendorFilters } from "@/components/vendor-filters"

export default function VendorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      <div className="container max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Vendor Management</h1>
          <p className="text-muted-foreground">Review and manage supplier registrations</p>
        </div>

        <VendorFilters />
        <VendorApprovalList />
      </div>
    </div>
  )
}
