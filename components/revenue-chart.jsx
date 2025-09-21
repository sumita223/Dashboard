"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts"

const data = [
  { month: "Jan", current: 20, previous: 15 },
  { month: "Feb", current: 25, previous: 20 },
  { month: "Mar", current: 30, previous: 25 },
  { month: "Apr", current: 28, previous: 30 },
  { month: "May", current: 35, previous: 32 },
  { month: "Jun", current: 40, previous: 35 },
  { month: "Jul", current: 45, previous: 40 },
  { month: "Aug", current: 42, previous: 38 },
  { month: "Sep", current: 48, previous: 42 },
  { month: "Oct", current: 52, previous: 45 },
  { month: "Nov", current: 55, previous: 50 },
  { month: "Dec", current: 60, previous: 55 },
]

export default function RevenueChart() {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 h-[400px] flex flex-col">
      <CardHeader>
        <div className="space-y-3">
          <CardTitle className="text-lg font-semibold">Revenue</CardTitle>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gray-900 rounded-full flex-shrink-0"></div>
              <div className="min-w-0">
                <div className="text-gray-600 text-xs">Current Week</div>
                <div className="font-semibold">$58,211</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 border-2 border-gray-400 rounded-full flex-shrink-0"></div>
              <div className="min-w-0">
                <div className="text-gray-600 text-xs">Previous Week</div>
                <div className="font-semibold">$68,768</div>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="h-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#6B7280" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#6B7280" }} />
              <Line type="monotone" dataKey="current" stroke="#000000" strokeWidth={2} dot={false} />
              <Line
                type="monotone"
                dataKey="previous"
                stroke="#9CA3AF"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
