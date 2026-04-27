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
  Save,
  Eye,
  Plus,
  Trash2,
  Upload,
  Image as ImageIcon,
  User,
  Target,
  Clock,
} from "lucide-react"

export default function AboutCMS() {
  const [hasChanges, setHasChanges] = useState(false)

  const [generalData, setGeneralData] = useState({
    pageTitle: "Về TP Creative Tech",
    pageDescription: "Đối tác tin cậy cho giải pháp thiết kế và phát triển website chuyên nghiệp",
    heroImage: "/about-hero.jpg",
  })

  const [missionData, setMissionData] = useState({
    mission: "Mang đến giải pháp website chất lượng cao, giúp doanh nghiệp Việt Nam nâng cao hình ảnh và hiệu quả kinh doanh trực tuyến.",
    vision: "Trở thành đối tác công nghệ hàng đầu cho các doanh nghiệp vừa và nhỏ tại Việt Nam vào năm 2025.",
    values: [
      { title: "Chất lượng", description: "Cam kết mang đến sản phẩm chất lượng cao nhất" },
      { title: "Sáng tạo", description: "Luôn đổi mới và áp dụng công nghệ tiên tiến" },
      { title: "Tận tâm", description: "Đặt khách hàng làm trung tâm trong mọi hoạt động" },
    ],
  })

  const [teamData, setTeamData] = useState([
    {
      id: 1,
      name: "Nguyễn Văn A",
      position: "CEO & Founder",
      bio: "10+ năm kinh nghiệm trong lĩnh vực công nghệ",
      image: "/team1.jpg",
    },
    {
      id: 2,
      name: "Trần Thị B",
      position: "Creative Director",
      bio: "Chuyên gia thiết kế UI/UX với nhiều giải thưởng",
      image: "/team2.jpg",
    },
    {
      id: 3,
      name: "Lê Văn C",
      position: "Lead Developer",
      bio: "Full-stack developer với 8 năm kinh nghiệm",
      image: "/team3.jpg",
    },
  ])

  const [milestones, setMilestones] = useState([
    { id: 1, year: "2019", title: "Thành lập công ty", description: "Khởi đầu với đội ngũ 3 thành viên" },
    { id: 2, year: "2020", title: "50 dự án đầu tiên", description: "Hoàn thành 50 dự án cho khách hàng" },
    { id: 3, year: "2022", title: "Mở rộng đội ngũ", description: "Phát triển lên 15 thành viên" },
    { id: 4, year: "2024", title: "100+ dự án", description: "Đạt cột mốc 100 dự án thành công" },
  ])

  const handleSave = () => {
    setHasChanges(false)
    alert("Đã lưu thay đổi thành công!")
  }

  const addValue = () => {
    setMissionData({
      ...missionData,
      values: [...missionData.values, { title: "", description: "" }],
    })
    setHasChanges(true)
  }

  const removeValue = (index: number) => {
    setMissionData({
      ...missionData,
      values: missionData.values.filter((_, i) => i !== index),
    })
    setHasChanges(true)
  }

  const addTeamMember = () => {
    setTeamData([
      ...teamData,
      { id: Date.now(), name: "", position: "", bio: "", image: "" },
    ])
    setHasChanges(true)
  }

  const removeTeamMember = (id: number) => {
    setTeamData(teamData.filter((t) => t.id !== id))
    setHasChanges(true)
  }

  const addMilestone = () => {
    setMilestones([
      ...milestones,
      { id: Date.now(), year: "", title: "", description: "" },
    ])
    setHasChanges(true)
  }

  const removeMilestone = (id: number) => {
    setMilestones(milestones.filter((m) => m.id !== id))
    setHasChanges(true)
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Giới thiệu</h1>
          <p className="text-muted-foreground">
            Quản lý nội dung trang giới thiệu công ty
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <a href="/gioi-thieu" target="_blank">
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

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">Chung</TabsTrigger>
          <TabsTrigger value="mission">Sứ mệnh & Giá trị</TabsTrigger>
          <TabsTrigger value="team">Đội ngũ</TabsTrigger>
          <TabsTrigger value="milestones">Cột mốc</TabsTrigger>
        </TabsList>

        {/* General Tab */}
        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Thông tin chung</CardTitle>
              <CardDescription>Tiêu đề và mô tả trang giới thiệu</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="page-title">Tiêu đề trang</Label>
                <Input
                  id="page-title"
                  value={generalData.pageTitle}
                  onChange={(e) => {
                    setGeneralData({ ...generalData, pageTitle: e.target.value })
                    setHasChanges(true)
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="page-desc">Mô tả ngắn</Label>
                <Textarea
                  id="page-desc"
                  value={generalData.pageDescription}
                  onChange={(e) => {
                    setGeneralData({ ...generalData, pageDescription: e.target.value })
                    setHasChanges(true)
                  }}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Hình ảnh Hero</Label>
                <div className="flex items-center gap-4">
                  <div className="flex h-32 w-48 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50">
                    <div className="text-center">
                      <ImageIcon className="mx-auto h-8 w-8 text-muted-foreground" />
                      <p className="mt-1 text-xs text-muted-foreground">about-hero.jpg</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Upload className="mr-2 h-4 w-4" />
                    Tải lên
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Mission & Values Tab */}
        <TabsContent value="mission" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="h-5 w-5" />
                Sứ mệnh & Tầm nhìn
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="mission">Sứ mệnh</Label>
                <Textarea
                  id="mission"
                  value={missionData.mission}
                  onChange={(e) => {
                    setMissionData({ ...missionData, mission: e.target.value })
                    setHasChanges(true)
                  }}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vision">Tầm nhìn</Label>
                <Textarea
                  id="vision"
                  value={missionData.vision}
                  onChange={(e) => {
                    setMissionData({ ...missionData, vision: e.target.value })
                    setHasChanges(true)
                  }}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Giá trị cốt lõi</CardTitle>
              <CardDescription>Các giá trị định hướng hoạt động công ty</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {missionData.values.map((value, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="flex-1 grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Tiêu đề</Label>
                      <Input
                        value={value.title}
                        onChange={(e) => {
                          const newValues = [...missionData.values]
                          newValues[index].title = e.target.value
                          setMissionData({ ...missionData, values: newValues })
                          setHasChanges(true)
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Mô tả</Label>
                      <Input
                        value={value.description}
                        onChange={(e) => {
                          const newValues = [...missionData.values]
                          newValues[index].description = e.target.value
                          setMissionData({ ...missionData, values: newValues })
                          setHasChanges(true)
                        }}
                      />
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="mt-6"
                    onClick={() => removeValue(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={addValue}>
                <Plus className="mr-2 h-4 w-4" />
                Thêm giá trị
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Team Tab */}
        <TabsContent value="team" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <User className="h-5 w-5" />
                Đội ngũ nhân sự
              </CardTitle>
              <CardDescription>Quản lý thông tin thành viên trong đội ngũ</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {teamData.map((member) => (
                <div key={member.id} className="rounded-lg border border-border p-4 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50 flex-shrink-0">
                      <User className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div className="flex-1 grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Họ tên</Label>
                        <Input
                          value={member.name}
                          onChange={(e) => {
                            setTeamData(
                              teamData.map((t) =>
                                t.id === member.id ? { ...t, name: e.target.value } : t
                              )
                            )
                            setHasChanges(true)
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Chức vụ</Label>
                        <Input
                          value={member.position}
                          onChange={(e) => {
                            setTeamData(
                              teamData.map((t) =>
                                t.id === member.id ? { ...t, position: e.target.value } : t
                              )
                            )
                            setHasChanges(true)
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Giới thiệu ngắn</Label>
                    <Textarea
                      value={member.bio}
                      onChange={(e) => {
                        setTeamData(
                          teamData.map((t) =>
                            t.id === member.id ? { ...t, bio: e.target.value } : t
                          )
                        )
                        setHasChanges(true)
                      }}
                      rows={2}
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <Button variant="outline" size="sm">
                      <Upload className="mr-2 h-4 w-4" />
                      Tải ảnh
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => removeTeamMember(member.id)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Xóa
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="outline" onClick={addTeamMember}>
                <Plus className="mr-2 h-4 w-4" />
                Thêm thành viên
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Milestones Tab */}
        <TabsContent value="milestones" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Cột mốc phát triển
              </CardTitle>
              <CardDescription>Các mốc quan trọng trong quá trình phát triển công ty</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {milestones.map((milestone) => (
                <div key={milestone.id} className="flex gap-4 items-start">
                  <div className="flex-1 grid gap-4 sm:grid-cols-4">
                    <div className="space-y-2">
                      <Label>Năm</Label>
                      <Input
                        value={milestone.year}
                        onChange={(e) => {
                          setMilestones(
                            milestones.map((m) =>
                              m.id === milestone.id ? { ...m, year: e.target.value } : m
                            )
                          )
                          setHasChanges(true)
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Tiêu đề</Label>
                      <Input
                        value={milestone.title}
                        onChange={(e) => {
                          setMilestones(
                            milestones.map((m) =>
                              m.id === milestone.id ? { ...m, title: e.target.value } : m
                            )
                          )
                          setHasChanges(true)
                        }}
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label>Mô tả</Label>
                      <Input
                        value={milestone.description}
                        onChange={(e) => {
                          setMilestones(
                            milestones.map((m) =>
                              m.id === milestone.id ? { ...m, description: e.target.value } : m
                            )
                          )
                          setHasChanges(true)
                        }}
                      />
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="mt-6"
                    onClick={() => removeMilestone(milestone.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={addMilestone}>
                <Plus className="mr-2 h-4 w-4" />
                Thêm cột mốc
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
