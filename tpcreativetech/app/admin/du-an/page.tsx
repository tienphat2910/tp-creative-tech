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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Save,
  Eye,
  Plus,
  Trash2,
  Pencil,
  Image as ImageIcon,
  Upload,
  ExternalLink,
  Search,
  Filter,
} from "lucide-react"

interface Project {
  id: number
  title: string
  category: string
  description: string
  image: string
  technologies: string[]
  url: string
  featured: boolean
  enabled: boolean
}

const categories = [
  { value: "all", label: "Tất cả" },
  { value: "website", label: "Website" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "webapp", label: "Web App" },
  { value: "landing", label: "Landing Page" },
]

export default function ProjectsCMS() {
  const [hasChanges, setHasChanges] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [filterCategory, setFilterCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      title: "Website Thương mại điện tử ABC",
      category: "ecommerce",
      description: "Nền tảng thương mại điện tử đầy đủ tính năng với thanh toán trực tuyến",
      image: "/project1.jpg",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
      url: "https://abc-store.com",
      featured: true,
      enabled: true,
    },
    {
      id: 2,
      title: "Landing Page Startup XYZ",
      category: "landing",
      description: "Landing page hiện đại cho startup công nghệ với animation đẹp mắt",
      image: "/project2.jpg",
      technologies: ["React", "Framer Motion", "Tailwind CSS"],
      url: "https://xyz-startup.com",
      featured: true,
      enabled: true,
    },
    {
      id: 3,
      title: "Web App Quản lý Dự án",
      category: "webapp",
      description: "Ứng dụng quản lý dự án và công việc cho doanh nghiệp",
      image: "/project3.jpg",
      technologies: ["Next.js", "PostgreSQL", "Prisma", "NextAuth"],
      url: "https://project-manager.com",
      featured: false,
      enabled: true,
    },
    {
      id: 4,
      title: "Website Công ty Bất động sản",
      category: "website",
      description: "Website giới thiệu và hiển thị danh sách bất động sản",
      image: "/project4.jpg",
      technologies: ["Next.js", "Sanity CMS", "Tailwind CSS"],
      url: "https://realestate.com",
      featured: false,
      enabled: true,
    },
  ])

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = filterCategory === "all" || project.category === filterCategory
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleSave = () => {
    setHasChanges(false)
    alert("Đã lưu thay đổi thành công!")
  }

  const toggleProject = (id: number) => {
    setProjects(
      projects.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p))
    )
    setHasChanges(true)
  }

  const toggleFeatured = (id: number) => {
    setProjects(
      projects.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p))
    )
    setHasChanges(true)
  }

  const openEditDialog = (project: Project) => {
    setEditingProject({ ...project })
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingProject({
      id: Date.now(),
      title: "",
      category: "website",
      description: "",
      image: "",
      technologies: [],
      url: "",
      featured: false,
      enabled: true,
    })
    setIsDialogOpen(true)
  }

  const saveProject = () => {
    if (!editingProject) return

    const exists = projects.find((p) => p.id === editingProject.id)
    if (exists) {
      setProjects(
        projects.map((p) => (p.id === editingProject.id ? editingProject : p))
      )
    } else {
      setProjects([...projects, editingProject])
    }

    setIsDialogOpen(false)
    setEditingProject(null)
    setHasChanges(true)
  }

  const deleteProject = (id: number) => {
    if (confirm("Bạn có chắc muốn xóa dự án này?")) {
      setProjects(projects.filter((p) => p.id !== id))
      setHasChanges(true)
    }
  }

  const [techInput, setTechInput] = useState("")

  const addTechnology = () => {
    if (!editingProject || !techInput.trim()) return
    setEditingProject({
      ...editingProject,
      technologies: [...editingProject.technologies, techInput.trim()],
    })
    setTechInput("")
  }

  const removeTechnology = (index: number) => {
    if (!editingProject) return
    setEditingProject({
      ...editingProject,
      technologies: editingProject.technologies.filter((_, i) => i !== index),
    })
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dự án</h1>
          <p className="text-muted-foreground">
            Quản lý portfolio và các dự án đã thực hiện
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <a href="/du-an" target="_blank">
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

      {/* Filters and Add */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm dự án..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-40">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={openAddDialog}>
              <Plus className="mr-2 h-4 w-4" />
              Thêm dự án
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Projects grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <Card
            key={project.id}
            className={`overflow-hidden ${
              !project.enabled ? "opacity-60" : ""
            }`}
          >
            <div className="relative aspect-video bg-muted">
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageIcon className="h-12 w-12 text-muted-foreground" />
              </div>
              {project.featured && (
                <Badge className="absolute top-2 left-2">Nổi bật</Badge>
              )}
              {!project.enabled && (
                <Badge variant="secondary" className="absolute top-2 right-2">
                  Ẩn
                </Badge>
              )}
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-semibold truncate">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {categories.find((c) => c.value === project.category)?.label}
                  </p>
                </div>
              </div>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                {project.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1">
                {project.technologies.slice(0, 3).map((tech, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
                {project.technologies.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{project.technologies.length - 3}
                  </Badge>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between border-t pt-4">
                <div className="flex items-center gap-2">
                  <Switch
                    checked={project.enabled}
                    onCheckedChange={() => toggleProject(project.id)}
                  />
                  <span className="text-xs text-muted-foreground">Hiển thị</span>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => toggleFeatured(project.id)}
                  >
                    <svg
                      className={`h-4 w-4 ${
                        project.featured ? "fill-yellow-400 text-yellow-400" : ""
                      }`}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => openEditDialog(project)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => deleteProject(project.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">Không tìm thấy dự án nào</p>
          </CardContent>
        </Card>
      )}

      {/* Edit/Add Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingProject && projects.find((p) => p.id === editingProject.id)
                ? "Chỉnh sửa dự án"
                : "Thêm dự án mới"}
            </DialogTitle>
            <DialogDescription>
              Điền thông tin chi tiết cho dự án
            </DialogDescription>
          </DialogHeader>

          {editingProject && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Hình ảnh dự án</Label>
                <div className="flex items-center gap-4">
                  <div className="flex h-32 w-48 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50">
                    <div className="text-center">
                      <ImageIcon className="mx-auto h-8 w-8 text-muted-foreground" />
                      <p className="mt-1 text-xs text-muted-foreground">
                        {editingProject.image || "Chưa có ảnh"}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Upload className="mr-2 h-4 w-4" />
                    Tải lên
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="project-title">Tên dự án</Label>
                  <Input
                    id="project-title"
                    value={editingProject.title}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, title: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project-category">Danh mục</Label>
                  <Select
                    value={editingProject.category}
                    onValueChange={(value) =>
                      setEditingProject({ ...editingProject, category: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories
                        .filter((c) => c.value !== "all")
                        .map((cat) => (
                          <SelectItem key={cat.value} value={cat.value}>
                            {cat.label}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="project-desc">Mô tả</Label>
                <Textarea
                  id="project-desc"
                  value={editingProject.description}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, description: e.target.value })
                  }
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="project-url">URL dự án</Label>
                <div className="flex gap-2">
                  <Input
                    id="project-url"
                    value={editingProject.url}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, url: e.target.value })
                    }
                    placeholder="https://example.com"
                    className="flex-1"
                  />
                  {editingProject.url && (
                    <Button variant="outline" size="icon" asChild>
                      <a href={editingProject.url} target="_blank">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Công nghệ sử dụng</Label>
                <div className="flex gap-2">
                  <Input
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    placeholder="VD: React, Next.js..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        addTechnology()
                      }
                    }}
                  />
                  <Button variant="outline" onClick={addTechnology}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {editingProject.technologies.map((tech, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="cursor-pointer"
                      onClick={() => removeTechnology(index)}
                    >
                      {tech}
                      <span className="ml-1 text-muted-foreground">×</span>
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <Switch
                    id="project-featured"
                    checked={editingProject.featured}
                    onCheckedChange={(checked) =>
                      setEditingProject({ ...editingProject, featured: checked })
                    }
                  />
                  <Label htmlFor="project-featured">Dự án nổi bật</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    id="project-enabled"
                    checked={editingProject.enabled}
                    onCheckedChange={(checked) =>
                      setEditingProject({ ...editingProject, enabled: checked })
                    }
                  />
                  <Label htmlFor="project-enabled">Hiển thị</Label>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Hủy
            </Button>
            <Button onClick={saveProject}>Lưu</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
