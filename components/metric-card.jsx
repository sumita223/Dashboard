"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"

export default function MetricCard({ title, value, change, trend, icon: Icon, delay = 0, compact = false, href }) {
  const isPositive = trend === "up"
  const router = useRouter()

  const handleClick = () => {
    if (href) {
      router.push(href)
    }
  }

  return (
    <Card
      className={cn("hover:shadow-lg transition-all duration-300 hover:scale-[1.02] group", href && "cursor-pointer")}
      style={{ animationDelay: `${delay}ms` }}
      onClick={handleClick}
    >
      <CardContent className={cn("p-4", compact && "p-1.5")}>
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <p
              className={cn(
                "text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-200",
                compact && "text-xs",
              )}
            >
              {title}
            </p>
            <p
              className={cn(
                "text-3xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300",
                compact && "text-xl",
              )}
            >
              {value}
            </p>
            <div className="flex items-center gap-1">
              {isPositive ? (
                <TrendingUp className={cn("h-4 w-4 text-green-500", compact && "h-3 w-3")} />
              ) : (
                <TrendingDown className={cn("h-4 w-4 text-red-500", compact && "h-3 w-3")} />
              )}
              <span
                className={cn(
                  "text-sm font-medium",
                  isPositive ? "text-green-600" : "text-red-600",
                  compact && "text-xs",
                )}
              >
                {change}
              </span>
            </div>
          </div>
          {Icon && (
            <div
              className={cn(
                "p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors duration-200",
                compact && "p-1",
              )}
            >
              <Icon
                className={cn(
                  "h-6 w-6 text-blue-600 group-hover:scale-110 transition-transform duration-200",
                  compact && "h-4 w-4",
                )}
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
