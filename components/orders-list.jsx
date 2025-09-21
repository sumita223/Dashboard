"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import {
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Calendar,
  Trash2,
  Check,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const initialOrders = [
  {
    id: "#CM9801",
    user: { name: "Natali Craig", avatar: "/placeholder.svg?height=32&width=32" },
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    time: "Just now",
    status: "In Progress",
  },
  {
    id: "#CM9802",
    user: { name: "Kate Morrison", avatar: "/placeholder.svg?height=32&width=32" },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    time: "A minute ago",
    status: "Complete",
  },
  {
    id: "#CM9803",
    user: { name: "Drew Cano", avatar: "/placeholder.svg?height=32&width=32" },
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    time: "1 hour ago",
    status: "Pending",
  },
  {
    id: "#CM9804",
    user: { name: "Orlando Diggs", avatar: "/placeholder.svg?height=32&width=32" },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    time: "Yesterday",
    status: "Approved",
  },
  {
    id: "#CM9805",
    user: { name: "Andi Lane", avatar: "/placeholder.svg?height=32&width=32" },
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    time: "Feb 2, 2023",
    status: "Rejected",
  },
  {
    id: "#CM9801",
    user: { name: "Natali Craig", avatar: "/placeholder.svg?height=32&width=32" },
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    time: "Just now",
    status: "In Progress",
  },
  {
    id: "#CM9802",
    user: { name: "Kate Morrison", avatar: "/placeholder.svg?height=32&width=32" },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    time: "A minute ago",
    status: "Complete",
  },
  {
    id: "#CM9803",
    user: { name: "Drew Cano", avatar: "/placeholder.svg?height=32&width=32" },
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    time: "1 hour ago",
    status: "Pending",
  },
  {
    id: "#CM9804",
    user: { name: "Orlando Diggs", avatar: "/placeholder.svg?height=32&width=32" },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    time: "Yesterday",
    status: "Approved",
  },
  {
    id: "#CM9805",
    user: { name: "Andi Lane", avatar: "/placeholder.svg?height=32&width=32" },
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    time: "Feb 2, 2023",
    status: "Rejected",
  },
]

const getStatusColor = (status) => {
  switch (status) {
    case "Complete":
      return "bg-emerald-100 text-emerald-700 border-emerald-200"
    case "In Progress":
      return "bg-purple-100 text-purple-700 border-purple-200"
    case "Pending":
      return "bg-blue-100 text-blue-700 border-blue-200"
    case "Approved":
      return "bg-yellow-100 text-yellow-700 border-yellow-200"
    case "Rejected":
      return "bg-gray-100 text-gray-600 border-gray-200"
    default:
      return "bg-gray-100 text-gray-600 border-gray-200"
  }
}

export default function OrdersList() {
  const [orders, setOrders] = useState(initialOrders)
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedRow, setSelectedRow] = useState(null)
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null })
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    id: "",
    userName: "",
    project: "",
    address: "",
    status: "Pending",
  })

  const handleSort = (key) => {
    let direction = "asc"
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc"
    }
    setSortConfig({ key, direction })
  }

  const handleAddEntry = () => {
    setIsDialogOpen(true)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    const newOrder = {
      id: formData.id.startsWith("#") ? formData.id : `#${formData.id}`,
      user: {
        name: formData.userName,
        avatar: "/placeholder.svg?height=32&width=32",
      },
      project: formData.project,
      address: formData.address,
      time: "Just now",
      status: formData.status,
    }
    setOrders([newOrder, ...orders])
    setFormData({
      id: "",
      userName: "",
      project: "",
      address: "",
      status: "Pending",
    })
    setIsDialogOpen(false)
  }

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const filteredOrders = orders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.status.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (sortConfig.key) {
    filteredOrders.sort((a, b) => {
      let aValue = a[sortConfig.key]
      let bValue = b[sortConfig.key]

      if (sortConfig.key === "user") {
        aValue = a.user.name
        bValue = b.user.name
      }

      if (aValue < bValue) {
        return sortConfig.direction === "asc" ? -1 : 1
      }
      if (aValue > bValue) {
        return sortConfig.direction === "asc" ? 1 : -1
      }
      return 0
    })
  }

  const handleDelete = (indexToDelete) => {
    setOrders(orders.filter((_, index) => index !== indexToDelete))
    setSelectedRow(null)
  }

  const handleRowClick = (index) => {
    setSelectedRow(selectedRow === index ? null : index)
  }

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <ArrowUpDown className="h-4 w-4" />
    }
    return sortConfig.direction === "asc" ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 border-2 border-blue-500 rounded">
            <h1 className="text-lg font-medium text-blue-600">Order List</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-transparent">
                <Plus className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Order</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="orderId">Order ID</Label>
                  <Input
                    id="orderId"
                    placeholder="CM9806"
                    value={formData.id}
                    onChange={(e) => handleInputChange("id", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="userName">User Name</Label>
                  <Input
                    id="userName"
                    placeholder="John Doe"
                    value={formData.userName}
                    onChange={(e) => handleInputChange("userName", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project">Project</Label>
                  <Input
                    id="project"
                    placeholder="Website Redesign"
                    value={formData.project}
                    onChange={(e) => handleInputChange("project", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    placeholder="123 Main Street"
                    value={formData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Complete">Complete</SelectItem>
                      <SelectItem value="Approved">Approved</SelectItem>
                      <SelectItem value="Rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Add Order</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
          <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-transparent">
            <Filter className="h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-transparent">
                <ArrowUpDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => handleSort("id")}>Sort by Order ID</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleSort("user")}>Sort by User</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleSort("project")}>Sort by Project</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleSort("status")}>Sort by Status</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-9"
          />
        </div>
      </div>

      <div className="border rounded-lg overflow-hidden bg-white">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50/50">
              <TableHead className="w-12"></TableHead>
              <TableHead className="font-medium text-gray-600 cursor-pointer" onClick={() => handleSort("id")}>
                <div className="flex items-center gap-2">
                  Order ID
                  {getSortIcon("id")}
                </div>
              </TableHead>
              <TableHead className="font-medium text-gray-600 cursor-pointer" onClick={() => handleSort("user")}>
                <div className="flex items-center gap-2">
                  User
                  {getSortIcon("user")}
                </div>
              </TableHead>
              <TableHead className="font-medium text-gray-600 cursor-pointer" onClick={() => handleSort("project")}>
                <div className="flex items-center gap-2">
                  Project
                  {getSortIcon("project")}
                </div>
              </TableHead>
              <TableHead className="font-medium text-gray-600">Address</TableHead>
              <TableHead className="font-medium text-gray-600">Date</TableHead>
              <TableHead className="font-medium text-gray-600 cursor-pointer" onClick={() => handleSort("status")}>
                <div className="flex items-center gap-2">
                  Status
                  {getSortIcon("status")}
                </div>
              </TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order, index) => (
              <TableRow
                key={`${order.id}-${index}`}
                className={`cursor-pointer transition-colors ${
                  selectedRow === index ? "bg-blue-50 hover:bg-blue-100" : "hover:bg-gray-50/50"
                }`}
                onClick={() => handleRowClick(index)}
              >
                <TableCell>
                  <div
                    className={`w-4 h-4 border border-gray-300 rounded flex items-center justify-center ${
                      selectedRow === index ? "bg-blue-500 border-blue-500" : ""
                    }`}
                  >
                    {selectedRow === index && <Check className="h-3 w-3 text-white" />}
                  </div>
                </TableCell>
                <TableCell className="font-medium text-gray-900">{order.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={order.user.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">
                        {order.user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-gray-900">{order.user.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-gray-600">{order.project}</TableCell>
                <TableCell className="text-gray-600">{order.address}</TableCell>
                <TableCell className="text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {order.time}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={`${getStatusColor(order.status)} border font-medium px-2 py-1`} variant="outline">
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {selectedRow === index && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={(e) => e.stopPropagation()}>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDelete(index)
                          }}
                          className="text-red-600 focus:text-red-600"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-center gap-2">
        <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-transparent">
          <span className="sr-only">Previous page</span>←
        </Button>
        {[1, 2, 3, 4, 5].map((page) => (
          <Button
            key={page}
            variant={currentPage === page ? "default" : "outline"}
            size="sm"
            onClick={() => setCurrentPage(page)}
            className="h-8 w-8 p-0"
          >
            {page}
          </Button>
        ))}
        <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-transparent">
          <span className="sr-only">Next page</span>→
        </Button>
      </div>
    </div>
  )
}
