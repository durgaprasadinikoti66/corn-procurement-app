"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, TrendingUp, FileText, Users } from "lucide-react"
import Link from "next/link"

export function AdminQuickActions() {
  const actions = [
    {
      title: "Post Daily Rate",
      description: "Set today's procurement rate and quantity",
      icon: TrendingUp,
      href: "/admin/rates",
      color: "text-accent-foreground",
      bgColor: "bg-accent/20",
    },
    {
      title: "Approve Vendors",
      description: "Review pending vendor registrations",
      icon: Users,
      href: "/admin/vendors",
      badge: "24 pending",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Review Bids",
      description: "Approve or reject supplier bids",
      icon: FileText,
      href: "/admin/bids",
      badge: "16 new",
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Generate OCS",
      description: "Create order confirmation sheets for approved bids",
      icon: Plus,
      href: "/admin/pos",
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Frequently used tasks and operations</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action) => (
            <Link key={action.title} href={action.href}>
              <Card className="hover:bg-secondary/50 transition-colors cursor-pointer h-full">
                <CardContent className="p-4">
                  <div className={`w-12 h-12 rounded-lg ${action.bgColor} flex items-center justify-center mb-3`}>
                    <action.icon className={`w-6 h-6 ${action.color}`} />
                  </div>
                  <h3 className="font-semibold mb-1 flex items-center gap-2">
                    {action.title}
                    {action.badge && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-destructive text-destructive-foreground">
                        {action.badge}
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
