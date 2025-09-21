"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  ShoppingCart,
  FolderOpen,
  GraduationCap,
  User,
  Settings,
  Building2,
  FileText,
  MessageSquare,
  ChevronDown,
  ChevronRight,
  Eye,
  Briefcase,
  Megaphone,
  File,
  Users,
  UserCog,
} from "lucide-react"

const navigation = [
  {
    name: "Favorites",
    items: [{ name: "Overview", href: "/", icon: LayoutDashboard }],
  },
  {
    name: "Dashboards",
    items: [
      { name: "Default", href: "/", icon: LayoutDashboard, current: true },
      { name: "eCommerce", href: "/ecommerce", icon: ShoppingCart },
      { name: "Projects", href: "/projects", icon: FolderOpen },
      { name: "Online Courses", href: "/courses", icon: GraduationCap },
    ],
  },
  {
    name: "Pages",
    items: [
      {
        name: "User Profile",
        href: "/profile",
        icon: User,
        subItems: [
          { name: "Overview", href: "/profile/overview", icon: Eye },
          { name: "Projects", href: "/profile/projects", icon: Briefcase },
          { name: "Campaigns", href: "/profile/campaigns", icon: Megaphone },
          { name: "Documents", href: "/profile/documents", icon: File },
          { name: "Followers", href: "/profile/followers", icon: Users },
          { name: "Account", href: "/profile/account", icon: UserCog },
        ],
      },
      { name: "Account", href: "/account", icon: Settings },
      { name: "Corporate", href: "/corporate", icon: Building2 },
      { name: "Blog", href: "/blog", icon: FileText },
      { name: "Social", href: "/social", icon: MessageSquare },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [expandedSections, setExpandedSections] = useState({
    Dashboards: true,
    Pages: false,
  })
  const [expandedSubItems, setExpandedSubItems] = useState({
    "User Profile": false,
  })

  const toggleSection = (sectionName) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionName]: !prev[sectionName],
    }))
  }

  const toggleSubItem = (itemName) => {
    setExpandedSubItems((prev) => ({
      ...prev,
      [itemName]: !prev[itemName],
    }))
  }

  return (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-4 pb-4 shadow-sm">
      {/* Logo */}
      <div className="flex h-16 shrink-0 items-center">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center">
            <User className="text-white h-4 w-4" />
          </div>
          <span className="font-semibold text-gray-900">ByeWind</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          {navigation.map((section) => (
            <li key={section.name}>
              <div className="text-xs font-semibold leading-6 text-gray-400 uppercase tracking-wide mb-2">
                {section.name}
              </div>
              <ul role="list" className="-mx-2 space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href
                  const hasSubItems = item.subItems && item.subItems.length > 0
                  const isExpanded = expandedSubItems[item.name]

                  return (
                    <li key={item.name}>
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          className={cn(
                            "group flex gap-x-3 rounded-md p-1.5 text-sm leading-6 font-medium transition-all duration-200 hover:scale-[1.02] flex-1",
                            isActive
                              ? "bg-blue-50 text-blue-700 shadow-sm"
                              : "text-gray-700 hover:text-blue-700 hover:bg-gray-50",
                          )}
                        >
                          <item.icon
                            className={cn(
                              "h-5 w-5 shrink-0 transition-colors duration-200",
                              isActive ? "text-blue-700" : "text-gray-400 group-hover:text-blue-700",
                            )}
                          />
                          {item.name}
                          {item.name === "eCommerce" && (
                            <Badge variant="secondary" className="ml-auto">
                              New
                            </Badge>
                          )}
                        </Link>
                        {hasSubItems && (
                          <button
                            onClick={() => toggleSubItem(item.name)}
                            className="p-1 hover:bg-gray-100 rounded transition-colors"
                          >
                            {isExpanded ? (
                              <ChevronDown className="h-4 w-4 text-gray-400" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-gray-400" />
                            )}
                          </button>
                        )}
                      </div>

                      {hasSubItems && isExpanded && (
                        <ul className="ml-6 mt-1 space-y-1">
                          {item.subItems.map((subItem) => {
                            const isSubActive = pathname === subItem.href
                            return (
                              <li key={subItem.name}>
                                <Link
                                  href={subItem.href}
                                  className={cn(
                                    "group flex gap-x-3 rounded-md p-1.5 text-sm leading-6 font-medium transition-all duration-200 hover:scale-[1.02]",
                                    isSubActive
                                      ? "bg-blue-50 text-blue-700 shadow-sm"
                                      : "text-gray-600 hover:text-blue-700 hover:bg-gray-50",
                                  )}
                                >
                                  <subItem.icon
                                    className={cn(
                                      "h-4 w-4 shrink-0 transition-colors duration-200",
                                      isSubActive ? "text-blue-700" : "text-gray-400 group-hover:text-blue-700",
                                    )}
                                  />
                                  {subItem.name}
                                </Link>
                              </li>
                            )
                          })}
                        </ul>
                      )}
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ul>

        {/* User profile */}
        <div className="mt-auto">
          <div className="flex items-center gap-x-4 px-1.5 py-2 text-sm font-semibold leading-6 text-gray-900">
            <Avatar className="h-8 w-8">
              <AvatarImage src="/placeholder.svg?height=32&width=32" />
              <AvatarFallback>
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <span className="sr-only">Your profile</span>
            <span>User</span>
          </div>
        </div>
      </nav>
    </div>
  )
}
