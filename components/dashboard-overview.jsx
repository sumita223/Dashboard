"use client"

import { Users, ShoppingCart, DollarSign, TrendingUp } from "lucide-react"
import MetricCard from "./metric-card"
import ProjectionsChart from "./projections-chart"
import RevenueChart from "./revenue-chart"
import WorldMap from "./world-map"
import ProductsTable from "./products-table"
import SalesChart from "./sales-chart"

const metrics = [
  {
    title: "Customers",
    value: "3,781",
    change: "+11.01%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Orders",
    value: "1,219",
    change: "-0.03%",
    trend: "down",
    icon: ShoppingCart,
    href: "/orders",
  },
  {
    title: "Revenue",
    value: "$695",
    change: "+15.03%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Growth",
    value: "30.1%",
    change: "+6.08%",
    trend: "up",
    icon: TrendingUp,
  },
]

function NotificationsSidebar() {
  const notifications = [
    {
      id: 1,
      title: "You have a bug that needs...",
      time: "Just now",
      read: false,
      avatar: "AL",
      color: "bg-orange-500",
    },
    {
      id: 2,
      title: "New user registered",
      time: "59 minutes ago",
      read: false,
      avatar: "AL",
      color: "bg-blue-500",
    },
    {
      id: 3,
      title: "You have a bug that needs...",
      time: "12 hours ago",
      read: false,
      avatar: "DC",
      color: "bg-green-500",
    },
    {
      id: 4,
      title: "Andi Lane subscribed to you",
      time: "Today, 11:59 AM",
      read: true,
      avatar: "AL",
      color: "bg-purple-500",
    },
  ]

  const activities = [
    {
      id: 1,
      title: "You have a bug that needs...",
      time: "Just now",
      avatar: "DC",
      color: "bg-red-500",
    },
    {
      id: 2,
      title: "Released a new version",
      time: "59 minutes ago",
      avatar: "OM",
      color: "bg-blue-500",
    },
    {
      id: 3,
      title: "Submitted a bug",
      time: "12 hours ago",
      avatar: "AL",
      color: "bg-yellow-500",
    },
    {
      id: 4,
      title: "Modified A data in Page X",
      time: "Today, 11:59 AM",
      avatar: "KM",
      color: "bg-green-500",
    },
    {
      id: 5,
      title: "Deleted a page in Project X",
      time: "Feb 2, 2023",
      avatar: "KO",
      color: "bg-purple-500",
    },
  ]

  const contacts = [
    { name: "Drew Cano", avatar: "DC", color: "bg-red-500" },
    { name: "Orlando Diggs", avatar: "OD", color: "bg-orange-500" },
    { name: "Andi Lane", avatar: "AL", color: "bg-yellow-500" },
    { name: "Kate Morrison", avatar: "KM", color: "bg-green-500" },
    { name: "Koray Okumus", avatar: "KO", color: "bg-blue-500" },
  ]

  return (
    <div className="bg-white rounded-lg border p-4 h-full flex flex-col">
      {/* Header with user info */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
            U
          </div>
          <span className="text-sm font-medium">User</span>
        </div>
        <div className="ml-auto text-xs text-gray-500">New user registered</div>
      </div>

      {/* Notifications */}
      <div className="flex-1 overflow-y-auto">
        {/* Notifications */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Notifications</h3>
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div key={notification.id} className="flex items-start gap-3 text-sm">
                <div className={`w-2 h-2 rounded-full mt-2 ${!notification.read ? "bg-red-500" : "bg-gray-300"}`}></div>
                <div className="flex-1">
                  <p className="text-gray-900">{notification.title}</p>
                  <p className="text-xs text-gray-500">{notification.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activities */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Activities</h3>
          <div className="space-y-3">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 text-sm">
                <div
                  className={`w-6 h-6 ${activity.color} rounded-full flex items-center justify-center text-white text-xs font-medium`}
                >
                  {activity.avatar}
                </div>
                <div className="flex-1">
                  <p className="text-gray-900">{activity.title}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contacts */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Contacts</h3>
          <div className="space-y-2">
            {contacts.map((contact, index) => (
              <div key={index} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 ${contact.color} rounded-full flex items-center justify-center text-white text-xs font-medium`}
                >
                  {contact.avatar}
                </div>
                <span className="text-sm text-gray-700">{contact.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function DashboardOverview() {
  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      <div className="grid grid-cols-12 gap-6 min-h-screen">
        {/* Left: Compact Metrics Cards (4 columns) */}
        <div className="col-span-12 md:col-span-4">
          <div className="grid grid-cols-2 gap-2">
            {metrics.map((metric, index) => (
              <div
                key={metric.title}
                className="animate-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <MetricCard {...metric} delay={index * 100} compact={true} />
              </div>
            ))}
          </div>
        </div>

        {/* Center: Projections Chart (4 columns) */}
        <div className="col-span-12 md:col-span-4">
          <div className="animate-in slide-in-from-bottom-4 duration-500 delay-300">
            <ProjectionsChart />
          </div>
        </div>

        {/* Right: Notifications Panel (4 columns) - Full Height */}
        <div className="col-span-12 md:col-span-4 md:row-span-3">
          <div className="animate-in slide-in-from-right-4 duration-500 delay-400 sticky top-6 h-full">
            <NotificationsSidebar />
          </div>
        </div>

        <div className="col-span-12 md:col-span-8 grid grid-cols-3 gap-6">
          <div className="col-span-2 animate-in slide-in-from-left-4 duration-500 delay-500">
            <RevenueChart />
          </div>
          <div className="col-span-1 animate-in slide-in-from-right-4 duration-500 delay-600">
            <WorldMap />
          </div>
        </div>

        <div className="col-span-12 md:col-span-8 grid grid-cols-3 gap-6">
          <div className="col-span-2 animate-in slide-in-from-left-4 duration-500 delay-700">
            <ProductsTable />
          </div>
          <div className="col-span-1 animate-in slide-in-from-right-4 duration-500 delay-800">
            <SalesChart />
          </div>
        </div>
      </div>
    </div>
  )
}
