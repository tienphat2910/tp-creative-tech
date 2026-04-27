"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Save,
  Eye,
  Plus,
  Trash2,
  Pencil,
  GripVertical,
  Globe,
  Code,
  Palette,
  Wrench,
  CheckCircle,
} from "lucide-react"

interface Service {
  id: number
  icon: string
  title: string
  description: string
  features: string[]
  price: string
  enabled: boolean
}

const iconOptions = [
  { value: "globe", label: "Website", icon: Globe },
  { value: "code", label: "Phát triển", icon: Code },
  { value: "palette", label: "Thiết kế", icon: Palette },
  { value: "wrench", label: "Bảo trì", icon: Wrench },
]

const getIconComponent = (iconName: string) => {
  const iconOption = iconOptions.find((i) => i.value === iconName)
  return iconOption ? iconOption.icon : Globe
}

export default function ServicesCMS() {
  const [hasChanges, setHasChanges] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const [pageData, setPageData] = useState({
    title: "Dịch vụ của chúng tôi",
    description: "Chúng tôi cung cấp giải pháp website toàn diện từ thiết kế đến phát triển và bảo trì",
  })

  const [services, setServices] = useState<Service[]>([
    {
      id: 1,
      icon: "palette",
      title: "Thiết kế Website",
      description: "Thiết kế giao diện website đẹp mắt, hiện đại và thân thiện với người dùng",
      features: ["Thiết kế responsive", "UI/UX chuẩn", "Tối ưu tốc độ", "SEO-friendly"],
      price: "Từ 5.000.000đ",
      enabled: true,
    },
    {
      id: 2,
      icon: "code",
      title: "Phát triển Website",
      description: "Xây dựng website với công nghệ hiện đại, hiệu năng cao và bảo mật",
      features: ["React/Next.js", "CMS tùy chỉnh", "API integration", "Database design"],
      price: "Từ 10.000.000đ",
      enabled: true,
    },
    {
      id: 3,
      icon: "globe",
      title: "UI/UX Design",
      description: "Nghiên cứu và thiết kế trải nghiệm người dùng chuyên nghiệp",
      features: ["User research", "Wireframing", "Prototyping", "Usability testing"],
      price: "Từ 8.000.000đ",
      enabled: true,
    },
    {
      id: 4,
      icon: "wrench",
      title: "Bảo trì & Hỗ trợ",
      description: "Dịch vụ bảo trì, cập nhật và hỗ trợ kỹ thuật website 24/7",
      features: ["Backup định kỳ", "Cập nhật bảo mật", "Hỗ trợ 24/7", "Monitoring"],
      price: "Từ 2.000.000đ/tháng",
      enabled: true,
    },
  ])

  const handleSave = () => {
    setHasChanges(false)
    alert("Đã lưu thay đổi thành công!")
  }

  const toggleService = (id: number) => {
    setServices(
      services.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    )
    setHasChanges(true)
  }

  const openEditDialog = (service: Service) => {
    setEditingService({ ...service })
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingService({
      id: Date.now(),
      icon: "globe",
      title: "",
      description: "",
      features: [""],
      price: "",
      enabled: true,
    })
    setIsDialogOpen(true)
  }

  const saveService = () => {
    if (!editingService) return

    const exists = services.find((s) => s.id === editingService.id)
    if (exists) {
      setServices(
        services.map((s) => (s.id === editingService.id ? editingService : s))
      )
    } else {
      setServices([...services, editingService])
    }

    setIsDialogOpen(false)
    setEditingService(null)
    setHasChanges(true)
  }

  const deleteService = (id: number) => {
    if (confirm("Bạn có chắc muốn xóa dịch vụ này?")) {
      setServices(services.filter((s) => s.id !== id))
      setHasChanges(true)
    }
  }

  const addFeature = () => {
    if (!editingService) return
    setEditingService({
      ...editingService,
      features: [...editingService.features, ""],
    })
  }

  const removeFeature = (index: number) => {
    if (!editingService) return
    setEditingService({
      ...editingService,
      features: editingService.features.filter((_, i) => i !== index),
    })
  }

  const updateFeature = (index: number, value: string) => {
    if (!editingService) return
    const newFeatures = [...editingService.features]
    newFeatures[index] = value
    setEditingService({ ...editingService, features: newFeatures })
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dịch vụ</h1>
          <p className="text-muted-foreground">
            Quản lý danh sách dịch vụ của công ty
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <a href="/dich-vu" target="_blank">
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

      {/* Page settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Cài đặt trang</CardTitle>
          <CardDescription>Tiêu đề và mô tả trang dịch vụ</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="page-title">Tiêu đề trang</Label>
              <Input
                id="page-title"
                value={pageData.title}
                onChange={(e) => {
                  setPageData({ ...pageData, title: e.target.value })
                  setHasChanges(true)
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="page-desc">Mô tả</Label>
              <Input
                id="page-desc"
                value={pageData.description}
                onChange={(e) => {
                  setPageData({ ...pageData, description: e.target.value })
                  setHasChanges(true)
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Services list */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base">Danh sách dịch vụ</CardTitle>
            <CardDescription>Thêm, sửa, xóa các dịch vụ</CardDescription>
          </div>
          <Button onClick={openAddDialog}>
            <Plus className="mr-2 h-4 w-4" />
            Thêm dịch vụ
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {services.map((service) => {
              const IconComponent = getIconComponent(service.icon)
              return (
                <div
                  key={service.id}
                  className={`flex items-center gap-4 rounded-lg border p-4 ${
                    service.enabled ? "border-border" : "border-border bg-muted/50 opacity-60"
                  }`}
                >
                  <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab flex-shrink-0" />
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{service.title}</h3>
                      {!service.enabled && (
                        <Badge variant="secondary">Ẩn</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {service.description}
                    </p>
                    <p className="text-sm font-medium text-primary mt-1">
                      {service.price}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={service.enabled}
                      onCheckedChange={() => toggleService(service.id)}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openEditDialog(service)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteService(service.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Edit/Add Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingService && services.find((s) => s.id === editingService.id)
                ? "Chỉnh sửa dịch vụ"
                : "Thêm dịch vụ mới"}
            </DialogTitle>
            <DialogDescription>
              Điền thông tin chi tiết cho dịch vụ
            </DialogDescription>
          </DialogHeader>

          {editingService && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Icon</Label>
                <div className="flex gap-2">
                  {iconOptions.map((option) => (
                    <Button
                      key={option.value}
                      type="button"
                      variant={editingService.icon === option.value ? "default" : "outline"}
                      size="sm"
                      onClick={() =>
                        setEditingService({ ...editingService, icon: option.value })
                      }
                    >
                      <option.icon className="mr-2 h-4 w-4" />
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="service-title">Tên dịch vụ</Label>
                <Input
                  id="service-title"
                  value={editingService.title}
                  onChange={(e) =>
                    setEditingService({ ...editingService, title: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="service-desc">Mô tả</Label>
                <Textarea
                  id="service-desc"
                  value={editingService.description}
                  onChange={(e) =>
                    setEditingService({ ...editingService, description: e.target.value })
                  }
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="service-price">Giá tham khảo</Label>
                <Input
                  id="service-price"
                  value={editingService.price}
                  onChange={(e) =>
                    setEditingService({ ...editingService, price: e.target.value })
                  }
                  placeholder="VD: Từ 5.000.000đ"
                />
              </div>

              <div className="space-y-2">
                <Label>Tính năng nổi bật</Label>
                <div className="space-y-2">
                  {editingService.features.map((feature, index) => (
                    <div key={index} className="flex gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted">
                        <CheckCircle className="h-4 w-4 text-primary" />
                      </div>
                      <Input
                        value={feature}
                        onChange={(e) => updateFeature(index, e.target.value)}
                        placeholder="Nhập tính năng..."
                        className="flex-1"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFeature(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" onClick={addFeature}>
                    <Plus className="mr-2 h-4 w-4" />
                    Thêm tính năng
                  </Button>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Hủy
            </Button>
            <Button onClick={saveService}>Lưu</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
