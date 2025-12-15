import { AdminHeader } from "@/components/admin-header"
import { RatePostingForm } from "@/components/rate-posting-form"
import { RateHistory } from "@/components/rate-history"

export default function RatesPage() {
  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      <div className="container max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Daily Rate Management</h1>
          <p className="text-muted-foreground">Post procurement rates and quantities for suppliers</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RatePostingForm />
          </div>
          <div>
            <RateHistory />
          </div>
        </div>
      </div>
    </div>
  )
}
