"use client"

import { useState } from "react"
import Sidebar from "./sidebar"
import Header from "./header"
import NotificationPanel from "./notification-panel"
import MobileSidebar from "./mobile-sidebar"

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      <MobileSidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-56 lg:flex-col">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="lg:pl-56">
        <Header
          setSidebarOpen={setSidebarOpen}
          notificationOpen={notificationOpen}
          setNotificationOpen={setNotificationOpen}
        />

        <main className="py-3 px-2 sm:px-4 lg:px-6">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>

      {/* Notification panel */}
      <NotificationPanel open={notificationOpen} setOpen={setNotificationOpen} />
    </div>
  )
}
