import { Card } from "@/components/ui/card"
import { RestaurantLocationPicker } from "@/lib/restaurants/RestaurantLocationPicker"

export default function TestPage() {
  return (
    <div className="max-w-7xl items-center">
      <Card className="items-center mb-3 mx-auto">Test Page</Card>
      <Card className="max-w-7xl items-center">
        <RestaurantLocationPicker />
      </Card>
    </div>
  )
}
