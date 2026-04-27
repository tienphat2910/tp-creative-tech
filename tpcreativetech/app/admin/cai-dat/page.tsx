"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  Save,
  Globe,
  Search,
  Shield,
  Bell,
  Palette,
  Upload,
  Image as ImageIcon,
} from "lucide-react"

export default function SettingsCMS() {
  const [hasChanges, setHasChanges] = useState(false)

  const [siteSettings, setSiteSettings] = useState({
    siteName: "TP Creative Tech",
    tagline: "Giải pháp Website Chuyên nghiệp",
    logo: "/logo.png",
    favicon: "/favicon.ico",
  })

  const [seoSettings, setSeoSettings] = useState({
    metaTitle: "TP Creative Tech | Thiết kế & Phát triển Website Chuyên nghiệp",
    metaDescription: "TP Creative Tech - Đối tác tin cậy cho giải pháp thiết kế và phát triển website chuyên nghiệp, UI/UX hiện đại, tối ưu trải nghiệm người dùng.",
    keywords: "thiết kế website, phát triển web, UI/UX, web agency, Vietnam",
    ogImage: "/og-image.jpg",
    googleAnalytics: "",
    googleTagManager: "",
  })

  const [appearanceSettings, setAppearanceSettings] = useState({
    primaryColor: "#3399FF",
    darkMode: false,
    animationsEnabled: true,
  })

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    newContactAlert: true,
    weeklyReport: false,
  })

  const handleSave = () => {
    setHasChanges(false)
    alert("Đã lưu cài đặt thành công!")
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Cài đặt</h1>
          <p className="text-muted-foreground">
            Quản lý cài đặt chung cho website
          </p>
        </div>
        <Button onClick={handleSave} disabled={!hasChanges}>
          <Save className="mr-2 h-4 w-4" />
          Lưu cài đặt
          {hasChanges && (
            <Badge variant="secondary" className="ml-2">
              Chưa lưu
            </Badge>
          )}
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="flex-wrap">
          <TabsTrigger value="general" className="gap-2">
            <Globe className="h-4 w-4" />
            Chung
          </TabsTrigger>
          <TabsTrigger value="seo" className="gap-2">
            <Search className="h-4 w-4" />
            SEO
          </TabsTrigger>
          <TabsTrigger value="appearance" className="gap-2">
            <Palette className="h-4 w-4" />
            Giao diện
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            Thông báo
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="h-4 w-4" />
            Bảo mật
          </TabsTrigger>
        </TabsList>

        {/* General Tab */}
        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Thông tin website</CardTitle>
              <CardDescription>Cài đặt cơ bản cho website của bạn</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="site-name">Tên website</Label>
                  <Input
                    id="site-name"
                    value={siteSettings.siteName}
                    onChange={(e) => {
                      setSiteSettings({ ...siteSettings, siteName: e.target.value })
                      setHasChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tagline">Slogan</Label>
                  <Input
                    id="tagline"
                    value={siteSettings.tagline}
                    onChange={(e) => {
                      setSiteSettings({ ...siteSettings, tagline: e.target.value })
                      setHasChanges(true)
                    }}
                  />
                </div>
              </div>

              <Separator />

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Logo</Label>
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-32 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50">
                      <ImageIcon className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Upload className="mr-2 h-4 w-4" />
                      Tải lên
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Khuyến nghị: PNG hoặc SVG, tối đa 500KB
                  </p>
                </div>
                <div className="space-y-2">
                  <Label>Favicon</Label>
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50">
                      <ImageIcon className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Upload className="mr-2 h-4 w-4" />
                      Tải lên
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Khuyến nghị: ICO hoặc PNG 32x32px
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* SEO Tab */}
        <TabsContent value="seo" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">SEO & Meta Tags</CardTitle>
              <CardDescription>
                Tối ưu hóa website cho công cụ tìm kiếm
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="meta-title">Meta Title</Label>
                <Input
                  id="meta-title"
                  value={seoSettings.metaTitle}
                  onChange={(e) => {
                    setSeoSettings({ ...seoSettings, metaTitle: e.target.value })
                    setHasChanges(true)
                  }}
                />
                <p className="text-xs text-muted-foreground">
                  {seoSettings.metaTitle.length}/60 ký tự (khuyến nghị)
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="meta-desc">Meta Description</Label>
                <Textarea
                  id="meta-desc"
                  value={seoSettings.metaDescription}
                  onChange={(e) => {
                    setSeoSettings({ ...seoSettings, metaDescription: e.target.value })
                    setHasChanges(true)
                  }}
                  rows={3}
                />
                <p className="text-xs text-muted-foreground">
                  {seoSettings.metaDescription.length}/160 ký tự (khuyến nghị)
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="keywords">Keywords</Label>
                <Input
                  id="keywords"
                  value={seoSettings.keywords}
                  onChange={(e) => {
                    setSeoSettings({ ...seoSettings, keywords: e.target.value })
                    setHasChanges(true)
                  }}
                  placeholder="Từ khóa 1, từ khóa 2, từ khóa 3..."
                />
              </div>
              <div className="space-y-2">
                <Label>OG Image (Social Preview)</Label>
                <div className="flex items-center gap-4">
                  <div className="flex h-24 w-44 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50">
                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <Button variant="outline" size="sm">
                    <Upload className="mr-2 h-4 w-4" />
                    Tải lên
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Khuyến nghị: 1200x630px
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Analytics & Tracking</CardTitle>
              <CardDescription>Theo dõi và phân tích traffic website</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ga">Google Analytics ID</Label>
                <Input
                  id="ga"
                  value={seoSettings.googleAnalytics}
                  onChange={(e) => {
                    setSeoSettings({ ...seoSettings, googleAnalytics: e.target.value })
                    setHasChanges(true)
                  }}
                  placeholder="G-XXXXXXXXXX"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gtm">Google Tag Manager ID</Label>
                <Input
                  id="gtm"
                  value={seoSettings.googleTagManager}
                  onChange={(e) => {
                    setSeoSettings({ ...seoSettings, googleTagManager: e.target.value })
                    setHasChanges(true)
                  }}
                  placeholder="GTM-XXXXXXX"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Giao diện</CardTitle>
              <CardDescription>Tùy chỉnh giao diện website</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="primary-color">Màu chủ đạo</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="primary-color"
                    type="color"
                    value={appearanceSettings.primaryColor}
                    onChange={(e) => {
                      setAppearanceSettings({
                        ...appearanceSettings,
                        primaryColor: e.target.value,
                      })
                      setHasChanges(true)
                    }}
                    className="h-10 w-20 p-1 cursor-pointer"
                  />
                  <Input
                    value={appearanceSettings.primaryColor}
                    onChange={(e) => {
                      setAppearanceSettings({
                        ...appearanceSettings,
                        primaryColor: e.target.value,
                      })
                      setHasChanges(true)
                    }}
                    className="w-28"
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Dark Mode</Label>
                    <p className="text-sm text-muted-foreground">
                      Cho phép người dùng chuyển sang chế độ tối
                    </p>
                  </div>
                  <Switch
                    checked={appearanceSettings.darkMode}
                    onCheckedChange={(checked) => {
                      setAppearanceSettings({ ...appearanceSettings, darkMode: checked })
                      setHasChanges(true)
                    }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Hiệu ứng Animation</Label>
                    <p className="text-sm text-muted-foreground">
                      Bật/tắt các hiệu ứng chuyển động
                    </p>
                  </div>
                  <Switch
                    checked={appearanceSettings.animationsEnabled}
                    onCheckedChange={(checked) => {
                      setAppearanceSettings({
                        ...appearanceSettings,
                        animationsEnabled: checked,
                      })
                      setHasChanges(true)
                    }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Cài đặt thông báo</CardTitle>
              <CardDescription>Quản lý các thông báo email</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Thông báo qua Email</Label>
                  <p className="text-sm text-muted-foreground">
                    Nhận thông báo qua email
                  </p>
                </div>
                <Switch
                  checked={notifications.emailNotifications}
                  onCheckedChange={(checked) => {
                    setNotifications({ ...notifications, emailNotifications: checked })
                    setHasChanges(true)
                  }}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label>Thông báo liên hệ mới</Label>
                  <p className="text-sm text-muted-foreground">
                    Nhận email khi có yêu cầu liên hệ mới
                  </p>
                </div>
                <Switch
                  checked={notifications.newContactAlert}
                  onCheckedChange={(checked) => {
                    setNotifications({ ...notifications, newContactAlert: checked })
                    setHasChanges(true)
                  }}
                  disabled={!notifications.emailNotifications}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Báo cáo hàng tuần</Label>
                  <p className="text-sm text-muted-foreground">
                    Nhận báo cáo tổng hợp hàng tuần
                  </p>
                </div>
                <Switch
                  checked={notifications.weeklyReport}
                  onCheckedChange={(checked) => {
                    setNotifications({ ...notifications, weeklyReport: checked })
                    setHasChanges(true)
                  }}
                  disabled={!notifications.emailNotifications}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Bảo mật</CardTitle>
              <CardDescription>Cài đặt bảo mật cho tài khoản admin</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Mật khẩu hiện tại</Label>
                <Input id="current-password" type="password" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="new-password">Mật khẩu mới</Label>
                  <Input id="new-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Xác nhận mật khẩu</Label>
                  <Input id="confirm-password" type="password" />
                </div>
              </div>
              <Button variant="outline">Đổi mật khẩu</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Phiên đăng nhập</CardTitle>
              <CardDescription>Quản lý các phiên đăng nhập</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <p className="font-medium">Phiên hiện tại</p>
                  <p className="text-sm text-muted-foreground">
                    Chrome trên Windows - IP: 192.168.1.1
                  </p>
                </div>
                <Badge variant="secondary">Đang hoạt động</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
