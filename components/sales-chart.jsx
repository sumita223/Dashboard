"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

const data = [
  { name: "Direct", value: 300.56, color: "#3b82f6", percentage: 28.5 },
  { name: "Affiliate", value: 135.18, color: "#8b5cf6", percentage: 12.8 },
  { name: "Sponsored", value: 154.02, color: "#10b981", percentage: 14.6 },
  { name: "E-mail", value: 48.96, color: "#f59e0b", percentage: 4.6 },
]

export default function SalesChart() {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 h-[400px] flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Total Sales</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <div className="relative h-40 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={2}
                dataKey="percentage"
                startAngle={90}
                endAngle={450}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          {/* Center percentage display */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">28.5%</div>
              <div className="text-xs text-gray-500">Total</div>
            </div>
          </div>
        </div>

        <div className="space-y-3 flex-1">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-gray-700 font-medium">{item.name}</span>
              </div>
              <span className="font-semibold text-gray-900">${item.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
