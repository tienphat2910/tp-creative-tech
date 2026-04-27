"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Save,
  Eye,
  Image as ImageIcon,
  GripVertical,
  ChevronDown,
  ChevronUp,
  Trash2,
  Plus,
  Upload,
} from "lucide-react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

interface Section {
  id: string
  name: string
  enabled: boolean
  order: number
}

const initialSections: Section[] = [
  { id: "hero", name: "Hero Banner", enabled: true, order: 1 },
  { id: "about", name: "Giới thiệu", enabled: true, order: 2 },
  { id: "services", name: "Dịch vụ", enabled: true, order: 3 },
  { id: "projects", name: "Dự án nổi bật", enabled: true, order: 4 },
  { id: "testimonials", name: "Khách hàng", enabled: true, order: 5 },
  { id: "contact", name: "Liên hệ", enabled: true, order: 6 },
]

export default function HomepageCMS() {
  const [sections, setSections] = useState(initialSections)
  const [activeSection, setActiveSection] = useState("hero")
  const [hasChanges, setHasChanges] = useState(false)

  const [heroData, setHeroData] = useState({
    title: "Giải pháp Website Chuyên nghiệp",
    subtitle: "Thiết kế & Phát triển Website hiện đại, tối ưu trải nghiệm người dùng",
    ctaPrimary: "Liên hệ ngay",
    ctaSecondary: "Xem dự án",
    image: "/hero-image.jpg",
  })

  const [aboutData, setAboutData] = useState({
    title: "Về TP Creative Tech",
    description: "Chúng tôi là đội ngũ chuyên gia thiết kế và phát triển website với hơn 5 năm kinh nghiệm trong ngành công nghệ.",
    mission: "Mang đến giải pháp website chất lượng cao với chi phí hợp lý",
    stats: [
      { label: "Năm kinh nghiệm", value: "5+" },
      { label: "Dự án hoàn thành", value: "100+" },
      { label: "Khách hàng hài lòng", value: "98%" },
    ],
  })

  const toggleSection = (id: string) => {
    setSections(sections.map(s => 
      s.id === id ? { ...s, enabled: !s.enabled } : s
    ))
    setHasChanges(true)
  }

  const moveSection = (id: string, direction: "up" | "down") => {
    const index = sections.findIndex(s => s.id === id)
    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === sections.length - 1)
    ) return

    const newSections = [...sections]
    const swapIndex = direction === "up" ? index - 1 : index + 1
    ;[newSections[index], newSections[swapIndex]] = [newSections[swapIndex], newSections[index]]
    
    newSections.forEach((s, i) => {
      s.order = i + 1
    })
    
    setSections(newSections)
    setHasChanges(true)
  }

  const handleSave = () => {
    // Simulate save
    setHasChanges(false)
    alert("Đã lưu thay đổi thành công!")
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Trang chủ</h1>
          <p className="text-muted-foreground">
            Quản lý nội dung hiển thị trên trang chủ website
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <a href="/" target="_blank">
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

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Sections list */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Các section</CardTitle>
            <CardDescription>Bật/tắt và sắp xếp thứ tự hiển thị</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {sections.map((section, index) => (
              <div
                key={section.id}
                className={`flex items-center gap-2 rounded-lg border p-3 cursor-pointer transition-colors ${
                  activeSection === section.id
                    ? "border-primary bg-primary/5"
                    : "border-border hover:bg-muted/50"
                }`}
                onClick={() => setActiveSection(section.id)}
              >
                <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{section.name}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={(e) => {
                      e.stopPropagation()
                      moveSection(section.id, "up")
                    }}
                    disabled={index === 0}
                  >
                    <ChevronUp className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={(e) => {
                      e.stopPropagation()
                      moveSection(section.id, "down")
                    }}
                    disabled={index === sections.length - 1}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                  <Switch
                    checked={section.enabled}
                    onCheckedChange={() => toggleSection(section.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Section editor */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">
              Chỉnh sửa: {sections.find(s => s.id === activeSection)?.name}
            </CardTitle>
            <CardDescription>
              Cập nhật nội dung cho section này
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeSection} onValueChange={setActiveSection}>
              <TabsList className="hidden">
                {sections.map((section) => (
                  <TabsTrigger key={section.id} value={section.id}>
                    {section.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* Hero Section */}
              <TabsContent value="hero" className="space-y-4 mt-0">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="hero-title">Tiêu đề chính</Label>
                    <Input
                      id="hero-title"
                      value={heroData.title}
                      onChange={(e) => {
                        setHeroData({ ...heroData, title: e.target.value })
                        setHasChanges(true)
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hero-subtitle">Tiêu đề phụ</Label>
                    <Textarea
                      id="hero-subtitle"
                      value={heroData.subtitle}
                      onChange={(e) => {
                        setHeroData({ ...heroData, subtitle: e.target.value })
                        setHasChanges(true)
                      }}
                      rows={2}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="hero-cta1">Nút CTA chính</Label>
                      <Input
                        id="hero-cta1"
                        value={heroData.ctaPrimary}
                        onChange={(e) => {
                          setHeroData({ ...heroData, ctaPrimary: e.target.value })
                          setHasChanges(true)
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="hero-cta2">Nút CTA phụ</Label>
                      <Input
                        id="hero-cta2"
                        value={heroData.ctaSecondary}
                        onChange={(e) => {
                          setHeroData({ ...heroData, ctaSecondary: e.target.value })
                          setHasChanges(true)
                        }}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Hình ảnh Hero</Label>
                    <div className="flex items-center gap-4">
                      <div className="flex h-32 w-48 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50">
                        <div className="text-center">
                          <ImageIcon className="mx-auto h-8 w-8 text-muted-foreground" />
                          <p className="mt-1 text-xs text-muted-foreground">hero-image.jpg</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Upload className="mr-2 h-4 w-4" />
                        Tải lên
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* About Section */}
              <TabsContent value="about" className="space-y-4 mt-0">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="about-title">Tiêu đề</Label>
                    <Input
                      id="about-title"
                      value={aboutData.title}
                      onChange={(e) => {
                        setAboutData({ ...aboutData, title: e.target.value })
                        setHasChanges(true)
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="about-desc">Mô tả</Label>
                    <Textarea
                      id="about-desc"
                      value={aboutData.description}
                      onChange={(e) => {
                        setAboutData({ ...aboutData, description: e.target.value })
                        setHasChanges(true)
                      }}
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="about-mission">Sứ mệnh</Label>
                    <Input
                      id="about-mission"
                      value={aboutData.mission}
                      onChange={(e) => {
                        setAboutData({ ...aboutData, mission: e.target.value })
                        setHasChanges(true)
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Thống kê</Label>
                    <div className="space-y-2">
                      {aboutData.stats.map((stat, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            placeholder="Nhãn"
                            value={stat.label}
                            onChange={(e) => {
                              const newStats = [...aboutData.stats]
                              newStats[index].label = e.target.value
                              setAboutData({ ...aboutData, stats: newStats })
                              setHasChanges(true)
                            }}
                            className="flex-1"
                          />
                          <Input
                            placeholder="Giá trị"
                            value={stat.value}
                            onChange={(e) => {
                              const newStats = [...aboutData.stats]
                              newStats[index].value = e.target.value
                              setAboutData({ ...aboutData, stats: newStats })
                              setHasChanges(true)
                            }}
                            className="w-24"
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              const newStats = aboutData.stats.filter((_, i) => i !== index)
                              setAboutData({ ...aboutData, stats: newStats })
                              setHasChanges(true)
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setAboutData({
                            ...aboutData,
                            stats: [...aboutData.stats, { label: "", value: "" }]
                          })
                          setHasChanges(true)
                        }}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Thêm thống kê
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Services Section */}
              <TabsContent value="services" className="space-y-4 mt-0">
                <div className="text-center py-8 text-muted-foreground">
                  <Briefcase className="mx-auto h-12 w-12 mb-4" />
                  <p>Chỉnh sửa dịch vụ tại trang</p>
                  <Button variant="link" asChild className="mt-2">
                    <a href="/admin/dich-vu">Quản lý Dịch vụ</a>
                  </Button>
                </div>
              </TabsContent>

              {/* Projects Section */}
              <TabsContent value="projects" className="space-y-4 mt-0">
                <div className="text-center py-8 text-muted-foreground">
                  <FolderKanban className="mx-auto h-12 w-12 mb-4" />
                  <p>Chỉnh sửa dự án tại trang</p>
                  <Button variant="link" asChild className="mt-2">
                    <a href="/admin/du-an">Quản lý Dự án</a>
                  </Button>
                </div>
              </TabsContent>

              {/* Testimonials Section */}
              <TabsContent value="testimonials" className="space-y-4 mt-0">
                <TestimonialsEditor onChangeCallback={() => setHasChanges(true)} />
              </TabsContent>

              {/* Contact Section */}
              <TabsContent value="contact" className="space-y-4 mt-0">
                <div className="text-center py-8 text-muted-foreground">
                  <Mail className="mx-auto h-12 w-12 mb-4" />
                  <p>Chỉnh sửa thông tin liên hệ tại trang</p>
                  <Button variant="link" asChild className="mt-2">
                    <a href="/admin/lien-he">Quản lý Liên hệ</a>
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

import { Briefcase, FolderKanban, Mail as MailIcon } from "lucide-react"

function TestimonialsEditor({ onChangeCallback }: { onChangeCallback: () => void }) {
  const [testimonials, setTestimonials] = useState([
    {
      id: 1,
      name: "Nguyễn Văn A",
      position: "CEO, Công ty ABC",
      content: "TP Creative Tech đã giúp chúng tôi xây dựng website chuyên nghiệp với chi phí hợp lý.",
      avatar: "/avatar1.jpg",
    },
    {
      id: 2,
      name: "Trần Thị B",
      position: "Marketing Manager, XYZ Corp",
      content: "Đội ngũ rất nhiệt tình và chuyên nghiệp. Website mới giúp tăng 50% lượt truy cập.",
      avatar: "/avatar2.jpg",
    },
  ])

  const addTestimonial = () => {
    setTestimonials([
      ...testimonials,
      {
        id: Date.now(),
        name: "",
        position: "",
        content: "",
        avatar: "",
      },
    ])
    onChangeCallback()
  }

  const updateTestimonial = (id: number, field: string, value: string) => {
    setTestimonials(
      testimonials.map((t) =>
        t.id === id ? { ...t, [field]: value } : t
      )
    )
    onChangeCallback()
  }

  const removeTestimonial = (id: number) => {
    setTestimonials(testimonials.filter((t) => t.id !== id))
    onChangeCallback()
  }

  return (
    <div className="space-y-4">
      {testimonials.map((testimonial, index) => (
        <Collapsible key={testimonial.id} defaultOpen={index === 0}>
          <div className="rounded-lg border border-border">
            <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
              <span className="font-medium text-sm">
                {testimonial.name || `Đánh giá ${index + 1}`}
              </span>
              <ChevronDown className="h-4 w-4" />
            </CollapsibleTrigger>
            <CollapsibleContent className="border-t border-border p-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Tên khách hàng</Label>
                  <Input
                    value={testimonial.name}
                    onChange={(e) =>
                      updateTestimonial(testimonial.id, "name", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Chức vụ / Công ty</Label>
                  <Input
                    value={testimonial.position}
                    onChange={(e) =>
                      updateTestimonial(testimonial.id, "position", e.target.value)
                    }
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Nội dung đánh giá</Label>
                <Textarea
                  value={testimonial.content}
                  onChange={(e) =>
                    updateTestimonial(testimonial.id, "content", e.target.value)
                  }
                  rows={3}
                />
              </div>
              <div className="flex justify-end">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => removeTestimonial(testimonial.id)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Xóa
                </Button>
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>
      ))}
      <Button variant="outline" onClick={addTestimonial}>
        <Plus className="mr-2 h-4 w-4" />
        Thêm đánh giá
      </Button>
    </div>
  )
}
