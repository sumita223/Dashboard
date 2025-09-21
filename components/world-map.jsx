"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const locations = [
  { city: "New York", value: "72K", color: "#3b82f6" },
  { city: "San Francisco", value: "39K", color: "#10b981" },
  { city: "Sydney", value: "25K", color: "#f59e0b" },
  { city: "Singapore", value: "61K", color: "#8b5cf6" },
]

export default function WorldMap() {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 h-[400px] flex flex-col">
      <CardHeader className="pb-0 pt-1 px-3 flex-shrink-0">
        <CardTitle className="text-lg font-semibold">Revenue by Location</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col pt-0 px-3 pb-2">
        <div className="relative h-28 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg overflow-hidden mb-1 border-2 border-blue-200 flex-shrink-0">
          <svg viewBox="0 0 400 160" className="w-full h-full">
            <path
              d="M20 60 Q40 45 80 55 L120 50 Q160 65 200 55 L240 65 Q280 50 320 65 L360 60 Q380 75 390 80"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
            />
            <path
              d="M30 80 Q60 70 100 85 L140 80 Q180 95 220 85 L260 95 Q300 80 340 95 L370 90"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
            />

            <circle cx="80" cy="65" r="4" fill="#3b82f6" className="animate-pulse drop-shadow-lg" />
            <circle cx="60" cy="75" r="4" fill="#10b981" className="animate-pulse drop-shadow-lg" />
            <circle cx="300" cy="100" r="4" fill="#f59e0b" className="animate-pulse drop-shadow-lg" />
            <circle cx="280" cy="70" r="4" fill="#8b5cf6" className="animate-pulse drop-shadow-lg" />
          </svg>
        </div>

        <div className="space-y-0.5 flex-1">
          {locations.map((location, index) => (
            <div
              key={location.city}
              className="flex items-center justify-between text-sm py-1 px-2 rounded-md hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full shadow-sm flex-shrink-0"
                  style={{ backgroundColor: location.color }}
                ></div>
                <span className="text-gray-700 font-medium truncate">{location.city}</span>
              </div>
              <span className="font-semibold text-gray-900 flex-shrink-0">{location.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
