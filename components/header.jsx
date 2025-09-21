"use client"

import { cn } from "@/lib/utils"

import { useState } from "react"
import { Bell, Menu, Search, Settings, HelpCircle, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export default function Header({ setSidebarOpen, notificationOpen, setNotificationOpen }) {
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-2 shadow-sm sm:gap-x-4 lg:px-6">
      {/* Mobile menu button */}
      <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
        <Menu className="h-5 w-5" />
      </Button>

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-gray-500">Dashboards</span>
        <span className="text-gray-300">/</span>
        <span className="font-medium text-gray-900">Default</span>
      </div>

      {/* Search */}
      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <div className="relative flex flex-1 max-w-lg items-center">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search
              className={cn(
                "h-4 w-4 transition-colors duration-200",
                searchFocused ? "text-blue-500" : "text-gray-400",
              )}
            />
          </div>
          <Input
            className={cn(
              "block w-full rounded-lg border-0 py-2.5 pl-10 pr-4 text-gray-900 ring-1 ring-inset ring-gray-200 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6 transition-all duration-200 bg-gray-50 focus:bg-white",
              searchFocused && "ring-blue-500 shadow-lg bg-white",
            )}
            placeholder="Search anything..."
            type="search"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-x-4 lg:gap-x-6">
        {/* Settings */}
        <Button variant="ghost" size="sm" className="hover:scale-105 transition-transform duration-200">
          <Settings className="h-5 w-5" />
        </Button>

        {/* Help */}
        <Button variant="ghost" size="sm" className="hover:scale-105 transition-transform duration-200">
          <HelpCircle className="h-5 w-5" />
        </Button>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="sm"
          className="relative hover:scale-105 transition-transform duration-200"
          onClick={() => setNotificationOpen(!notificationOpen)}
        >
          <Bell className="h-5 w-5" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-red-500">
            3
          </Badge>
        </Button>

        {/* Profile */}
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8 hover:scale-105 transition-transform duration-200">
            <AvatarImage src="/placeholder.svg?height=32&width=32" />
            <AvatarFallback className="bg-blue-100 text-blue-700">
              <User className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  )
}
