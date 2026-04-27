"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Save,
  Eye,
  Mail,
  Phone,
  MapPin,
  Clock,
  Trash2,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  MessageSquare,
} from "lucide-react"

interface ContactSubmission {
  id: number
  name: string
  email: string
  phone: string
  company: string
  service: string
  message: string
  status: "new" | "read" | "replied" | "archived"
  createdAt: string
}

const statusLabels: Record<string, { label: string; color: string }> = {
  new: { label: "Mới", color: "bg-blue-100 text-blue-700" },
  read: { label: "Đã đọc", color: "bg-yellow-100 text-yellow-700" },
  replied: { label: "Đã phản hồi", color: "bg-green-100 text-green-700" },
  archived: { label: "Lưu trữ", color: "bg-gray-100 text-gray-700" },
}

export default function ContactCMS() {
  const [hasChanges, setHasChanges] = useState(false)
  const [selectedContact, setSelectedContact] = useState<ContactSubmission | null>(null)
  const [filterStatus, setFilterStatus] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const [contactInfo, setContactInfo] = useState({
    address: "123 Đường ABC, Quận 1, TP. Hồ Chí Minh",
    phone: "028 1234 5678",
    email: "contact@tpcreativetech.com",
    workingHours: "Thứ 2 - Thứ 6: 8:00 - 17:30",
    mapEmbed: "",
  })

  const [socialLinks, setSocialLinks] = useState({
    facebook: "https://facebook.com/tpcreativetech",
    linkedin: "https://linkedin.com/company/tpcreativetech",
    twitter: "",
    instagram: "",
  })

  const [submissions, setSubmissions] = useState<ContactSubmission[]>([
    {
      id: 1,
      name: "Nguyễn Văn A",
      email: "nguyenvana@email.com",
      phone: "0901234567",
      company: "Công ty ABC",
      service: "Thiết kế Website",
      message: "Tôi muốn xây dựng website thương mại điện tử cho công ty. Xin vui lòng gửi báo giá chi tiết.",
      status: "new",
      createdAt: "2024-01-15 10:30",
    },
    {
      id: 2,
      name: "Trần Thị B",
      email: "tranthib@email.com",
      phone: "0912345678",
      company: "Startup XYZ",
      service: "UI/UX Design",
      message: "Chúng tôi cần redesign giao diện ứng dụng mobile. Có thể tư vấn thêm được không?",
      status: "read",
      createdAt: "2024-01-14 14:20",
    },
    {
      id: 3,
      name: "Lê Văn C",
      email: "levanc@email.com",
      phone: "0923456789",
      company: "Cá nhân",
      service: "Landing Page",
      message: "Tôi muốn làm landing page cho sản phẩm mới ra mắt. Timeline khoảng 2 tuần có được không?",
      status: "replied",
      createdAt: "2024-01-13 09:15",
    },
    {
      id: 4,
      name: "Phạm Thị D",
      email: "phamthid@email.com",
      phone: "0934567890",
      company: "Công ty DEF",
      service: "Bảo trì Website",
      message: "Website hiện tại cần nâng cấp và bảo trì định kỳ. Chi phí hàng tháng là bao nhiêu?",
      status: "new",
      createdAt: "2024-01-15 16:45",
    },
  ])

  const filteredSubmissions = submissions.filter((sub) => {
    const matchesStatus = filterStatus === "all" || sub.status === filterStatus
    const matchesSearch =
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.company.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const handleSave = () => {
    setHasChanges(false)
    alert("Đã lưu thay đổi thành công!")
  }

  const updateStatus = (id: number, status: ContactSubmission["status"]) => {
    setSubmissions(
      submissions.map((s) => (s.id === id ? { ...s, status } : s))
    )
  }

  const deleteSubmission = (id: number) => {
    if (confirm("Bạn có chắc muốn xóa liên hệ này?")) {
      setSubmissions(submissions.filter((s) => s.id !== id))
    }
  }

  const newCount = submissions.filter((s) => s.status === "new").length

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Liên hệ</h1>
          <p className="text-muted-foreground">
            Quản lý thông tin liên hệ và các yêu cầu từ khách hàng
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <a href="/lien-he" target="_blank">
              <Eye className="mr-2 h-4 w-4" />
              Xem trang
            </a>
          </Button>
          <Button onClick={handleSave} disabled={!hasChanges}>
            <Save className="mr-2 h-4 w-4" />
            Lưu thay đổi
            {hasChanges && (
              <Badge variant="secondary" className="ml-2">
                Chưa lưu
              </Badge>
            )}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="submissions" className="space-y-4">
        <TabsList>
          <TabsTrigger value="submissions" className="relative">
            Yêu cầu liên hệ
            {newCount > 0 && (
              <Badge className="ml-2 h-5 w-5 rounded-full p-0 text-xs">
                {newCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="info">Thông tin liên hệ</TabsTrigger>
          <TabsTrigger value="social">Mạng xã hội</TabsTrigger>
        </TabsList>

        {/* Submissions Tab */}
        <TabsContent value="submissions" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 gap-4">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Tìm kiếm..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-40">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tất cả</SelectItem>
                      <SelectItem value="new">Mới</SelectItem>
                      <SelectItem value="read">Đã đọc</SelectItem>
                      <SelectItem value="replied">Đã phản hồi</SelectItem>
                      <SelectItem value="archived">Lưu trữ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <p className="text-sm text-muted-foreground">
                  {filteredSubmissions.length} kết quả
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Khách hàng</TableHead>
                    <TableHead className="hidden sm:table-cell">Dịch vụ</TableHead>
                    <TableHead className="hidden md:table-cell">Thời gian</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead className="text-right">Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSubmissions.map((submission) => (
                    <TableRow key={submission.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{submission.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {submission.email}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {submission.service}
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        {submission.createdAt}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={statusLabels[submission.status].color}
                          variant="secondary"
                        >
                          {statusLabels[submission.status].label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setSelectedContact(submission)}
                          >
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => deleteSubmission(submission.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contact Info Tab */}
        <TabsContent value="info" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Thông tin liên hệ</CardTitle>
              <CardDescription>
                Cập nhật thông tin liên hệ hiển thị trên website
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="address" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Địa chỉ
                  </Label>
                  <Input
                    id="address"
                    value={contactInfo.address}
                    onChange={(e) => {
                      setContactInfo({ ...contactInfo, address: e.target.value })
                      setHasChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Số điện thoại
                  </Label>
                  <Input
                    id="phone"
                    value={contactInfo.phone}
                    onChange={(e) => {
                      setContactInfo({ ...contactInfo, phone: e.target.value })
                      setHasChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) => {
                      setContactInfo({ ...contactInfo, email: e.target.value })
                      setHasChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hours" className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Giờ làm việc
                  </Label>
                  <Input
                    id="hours"
                    value={contactInfo.workingHours}
                    onChange={(e) => {
                      setContactInfo({ ...contactInfo, workingHours: e.target.value })
                      setHasChanges(true)
                    }}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="map">Google Maps Embed Code</Label>
                <Textarea
                  id="map"
                  value={contactInfo.mapEmbed}
                  onChange={(e) => {
                    setContactInfo({ ...contactInfo, mapEmbed: e.target.value })
                    setHasChanges(true)
                  }}
                  placeholder="Dán iframe embed code từ Google Maps..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Social Links Tab */}
        <TabsContent value="social" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Liên kết mạng xã hội</CardTitle>
              <CardDescription>
                Cập nhật các liên kết mạng xã hội của công ty
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="facebook">Facebook</Label>
                  <Input
                    id="facebook"
                    value={socialLinks.facebook}
                    onChange={(e) => {
                      setSocialLinks({ ...socialLinks, facebook: e.target.value })
                      setHasChanges(true)
                    }}
                    placeholder="https://facebook.com/..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="linkedin">LinkedIn</Label>
                  <Input
                    id="linkedin"
                    value={socialLinks.linkedin}
                    onChange={(e) => {
                      setSocialLinks({ ...socialLinks, linkedin: e.target.value })
                      setHasChanges(true)
                    }}
                    placeholder="https://linkedin.com/company/..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="twitter">Twitter/X</Label>
                  <Input
                    id="twitter"
                    value={socialLinks.twitter}
                    onChange={(e) => {
                      setSocialLinks({ ...socialLinks, twitter: e.target.value })
                      setHasChanges(true)
                    }}
                    placeholder="https://twitter.com/..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="instagram">Instagram</Label>
                  <Input
                    id="instagram"
                    value={socialLinks.instagram}
                    onChange={(e) => {
                      setSocialLinks({ ...socialLinks, instagram: e.target.value })
                      setHasChanges(true)
                    }}
                    placeholder="https://instagram.com/..."
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Contact Detail Dialog */}
      <Dialog open={!!selectedContact} onOpenChange={() => setSelectedContact(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Chi tiết liên hệ</DialogTitle>
            <DialogDescription>
              Thông tin yêu cầu từ khách hàng
            </DialogDescription>
          </DialogHeader>

          {selectedContact && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Họ tên</p>
                  <p className="font-medium">{selectedContact.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{selectedContact.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Số điện thoại</p>
                  <p className="font-medium">{selectedContact.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Công ty</p>
                  <p className="font-medium">{selectedContact.company}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Dịch vụ quan tâm</p>
                <p className="font-medium">{selectedContact.service}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Nội dung</p>
                <p className="mt-1 rounded-lg bg-muted p-3 text-sm">
                  {selectedContact.message}
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-2">
                  <p className="text-sm text-muted-foreground">Trạng thái:</p>
                  <Select
                    value={selectedContact.status}
                    onValueChange={(value) => {
                      updateStatus(selectedContact.id, value as ContactSubmission["status"])
                      setSelectedContact({ ...selectedContact, status: value as ContactSubmission["status"] })
                    }}
                  >
                    <SelectTrigger className="w-32 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">Mới</SelectItem>
                      <SelectItem value="read">Đã đọc</SelectItem>
                      <SelectItem value="replied">Đã phản hồi</SelectItem>
                      <SelectItem value="archived">Lưu trữ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button asChild>
                  <a href={`mailto:${selectedContact.email}`}>
                    <Mail className="mr-2 h-4 w-4" />
                    Gửi email
                  </a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
