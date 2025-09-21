"use client"

import { useEffect } from "react"
import { X, User, Bug, GitBranch, Database, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

const notifications = [
  {
    id: 1,
    type: "bug",
    title: "You have a bug that needs...",
    time: "Just now",
    read: false,
    icon: Bug,
    iconColor: "text-red-500",
  },
  {
    id: 2,
    type: "user",
    title: "New user registered",
    time: "59 minutes ago",
    read: false,
    icon: User,
    iconColor: "text-blue-500",
  },
  {
    id: 3,
    type: "bug",
    title: "You have a bug that needs...",
    time: "12 hours ago",
    read: false,
    icon: Bug,
    iconColor: "text-red-500",
  },
  {
    id: 4,
    type: "feature",
    title: "Anil Lone subscribed to you",
    time: "Today, 11:59 AM",
    read: true,
    icon: User,
    iconColor: "text-green-500",
  },
]

const activities = [
  {
    id: 1,
    type: "bug",
    title: "You have a bug that needs...",
    time: "Just now",
    icon: Bug,
    iconColor: "text-red-500",
    bgColor: "bg-red-50",
  },
  {
    id: 2,
    type: "version",
    title: "Released a new version",
    time: "59 minutes ago",
    icon: GitBranch,
    iconColor: "text-green-500",
    bgColor: "bg-green-50",
  },
  {
    id: 3,
    type: "bug",
    title: "Submitted a bug",
    time: "12 hours ago",
    icon: Bug,
    iconColor: "text-orange-500",
    bgColor: "bg-orange-50",
  },
  {
    id: 4,
    type: "data",
    title: "Modified A data in Page X",
    time: "Today, 11:59 AM",
    icon: Database,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    id: 5,
    type: "page",
    title: "Deleted a page in Project X",
    time: "Feb 2, 2023",
    icon: Trash2,
    iconColor: "text-red-500",
    bgColor: "bg-red-50",
  },
]

const contacts = [
  {
    name: "Vineet",
    role: "Sales Manager",
    avatar: "/placeholder-kp6vj.png",
    status: "online",
    email: "vineet@company.com",
  },
  {
    name: "Drew Cano",
    role: "UX Designer",
    avatar: "/placeholder-ijmi7.png",
    status: "away",
    email: "drew@company.com",
  },
  {
    name: "Orlando Diggs",
    role: "Developer",
    avatar: "/placeholder-pz3lu.png",
    status: "online",
    email: "orlando@company.com",
  },
  {
    name: "Anil Lone",
    role: "Frontend Developer",
    avatar: "/placeholder-ubh5a.png",
    status: "offline",
    email: "anil@company.com",
  },
  {
    name: "Kate Morrison",
    role: "Product Manager",
    avatar: "/placeholder-gbhkl.png",
    status: "online",
    email: "kate@company.com",
  },
  {
    name: "Koray Okumus",
    role: "UX Designer",
    avatar: "/placeholder-5zx3w.png",
    status: "away",
    email: "koray@company.com",
  },
]

export default function NotificationPanel({ open, setOpen }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-gray-500/75 transition-opacity duration-300" onClick={() => setOpen(false)} />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div
          className={cn(
            "pointer-events-auto relative w-screen max-w-sm transform transition-transform duration-300 ease-in-out",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl border-l border-gray-200">
            {/* Header */}
            <div className="px-4 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-gray-900">Notifications</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setOpen(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-6">
                  {/* Notifications */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Notifications</h3>
                    <div className="space-y-3">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                        >
                          <div className={cn("p-2 rounded-full bg-gray-100", notification.iconColor)}>
                            <notification.icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                          {!notification.read && <div className="h-2 w-2 bg-blue-600 rounded-full mt-2"></div>}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Activities */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Activities</h3>
                    <div className="space-y-3">
                      {activities.map((activity) => (
                        <div
                          key={activity.id}
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                        >
                          <div className={cn("p-2 rounded-full", activity.bgColor)}>
                            <activity.icon className={cn("h-4 w-4", activity.iconColor)} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                            <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Contacts */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Contacts</h3>
                    <div className="space-y-3">
                      {contacts.map((contact, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 cursor-pointer border border-gray-100"
                        >
                          <div className="relative flex-shrink-0">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={contact.avatar || "/placeholder.svg"} />
                              <AvatarFallback className="text-sm font-medium">
                                {contact.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div
                              className={cn(
                                "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white",
                                contact.status === "online"
                                  ? "bg-green-500"
                                  : contact.status === "away"
                                    ? "bg-yellow-500"
                                    : "bg-gray-400",
                              )}
                            ></div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-900 truncate">{contact.name}</p>
                            <p className="text-xs text-gray-600 truncate">{contact.role}</p>
                            <p className="text-xs text-gray-500 truncate">{contact.email}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <div
                                className={cn(
                                  "w-2 h-2 rounded-full",
                                  contact.status === "online"
                                    ? "bg-green-500"
                                    : contact.status === "away"
                                      ? "bg-yellow-500"
                                      : "bg-gray-400",
                                )}
                              ></div>
                              <span className="text-xs text-gray-500 capitalize">{contact.status}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
