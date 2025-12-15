import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, MapPin, Calendar } from "lucide-react"

const orders = [
  {
    id: "OCS-2025-001234",
    date: "Dec 15, 2025",
    quantity: 45,
    rate: 2450,
    amount: "₹1,10,250",
    location: "Gujarat Plant - Zone A",
    deliveryDate: "Dec 18, 2025",
  },
  {
    id: "OCS-2025-001198",
    date: "Dec 14, 2025",
    quantity: 50,
    rate: 2440,
    amount: "₹1,22,000",
    location: "Gujarat Plant - Zone A",
    deliveryDate: "Dec 17, 2025",
  },
  {
    id: "OCS-2025-001165",
    date: "Dec 13, 2025",
    quantity: 30,
    rate: 2440,
    amount: "₹73,200",
    location: "Gujarat Plant - Zone A",
    deliveryDate: "Dec 16, 2025",
  },
]

export function OrdersList() {
  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Card key={order.id}>
          <CardContent className="p-4 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold">{order.id}</div>
                <div className="text-sm text-muted-foreground">{order.date}</div>
              </div>
              <Button size="sm" variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Quantity:</span>
                <span className="font-medium">{order.quantity} MT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rate:</span>
                <span className="font-medium">₹{order.rate}/quintal</span>
              </div>
              <div className="flex justify-between border-t pt-2">
                <span className="text-muted-foreground">Total Amount:</span>
                <span className="font-semibold text-lg text-success">{order.amount}</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">{order.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Delivery: {order.deliveryDate}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
