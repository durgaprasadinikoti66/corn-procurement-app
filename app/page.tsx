import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, TrendingUp, Clock, CheckCircle2, FileText } from "lucide-react"
import Image from "next/image"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Image src="/sanstar-logo.png" alt="Sanstar" width={120} height={40} className="h-10 w-auto" />
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Supplier Login
              </Button>
            </Link>
            <Link href="/admin/login">
              <Button variant="outline" size="sm" className="border-primary/30 bg-transparent">
                Admin Login
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container px-4 py-16 md:py-24">
        <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium border border-accent/30">
            <TrendingUp className="w-4 h-4" />
            Transparent Bidding Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            Streamline Your Corn Procurement
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-balance max-w-2xl">
            Join Sanstar's digital procurement platform. View daily rates, submit bids, and receive order confirmation
            sheets instantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto">
                Register as Supplier
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Supplier Login
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-accent-foreground" />
              </div>
              <CardTitle>Daily Rates</CardTitle>
              <CardDescription>View real-time procurement rates and demand quantities</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Quick Bidding</CardTitle>
              <CardDescription>Submit your quantity bids within the designated time window</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-success" />
              </div>
              <CardTitle>Instant Confirmation</CardTitle>
              <CardDescription>Get immediate notifications via SMS and WhatsApp</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-accent-foreground" />
              </div>
              <CardTitle>Digital Orders</CardTitle>
              <CardDescription>Download order confirmation sheets instantly from the app</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="container px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Register & Get Approved</h3>
                <p className="text-muted-foreground">
                  Complete your registration with location details and wait for admin approval
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">View Daily Rates</h3>
                <p className="text-muted-foreground">
                  Check the daily corn procurement rate and demand quantity for your location
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Submit Your Bid</h3>
                <p className="text-muted-foreground">Enter the quantity you can supply during the bidding window</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Receive Confirmation</h3>
                <p className="text-muted-foreground">
                  Get notified about bid acceptance and download your order confirmation sheet
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-16 py-8">
        <div className="container px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Sanstar. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
