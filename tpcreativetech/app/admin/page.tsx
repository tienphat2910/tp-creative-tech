"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  FolderKanban,
  Briefcase,
  Mail,
  Eye,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import Link from "next/link"

const stats = [
  {
    title: "Tổng dự án",
    value: "24",
    change: "+3",
    trend: "up",
    icon: FolderKanban,
    color: "text-blue-600 bg-blue-100",
  },
  {
    title: "Dịch vụ",
    value: "8",
    change: "+1",
    trend: "up",
    icon: Briefcase,
    color: "text-emerald-600 bg-emerald-100",
  },
  {
    title: "Liên hệ mới",
    value: "12",
    change: "+5",
    trend: "up",
    icon: Mail,
    color: "text-amber-600 bg-amber-100",
  },
  {
    title: "Lượt truy cập",
    value: "3.2K",
    change: "-2%",
    trend: "down",
    icon: Eye,
    color: "text-purple-600 bg-purple-100",
  },
]

const trafficData = [
  { name: "T2", visits: 1200 },
  { name: "T3", visits: 1900 },
  { name: "T4", visits: 1500 },
  { name: "T5", visits: 2100 },
  { name: "T6", visits: 2400 },
  { name: "T7", visits: 1800 },
  { name: "CN", visits: 1400 },
]

const projectsData = [
  { name: "T1", projects: 2 },
  { name: "T2", projects: 3 },
  { name: "T3", projects: 1 },
  { name: "T4", projects: 4 },
  { name: "T5", projects: 2 },
  { name: "T6", projects: 5 },
]

const recentActivities = [
  {
    id: 1,
    action: "Cập nhật dự án",
    target: "Website Thương mại điện tử ABC",
    time: "5 phút trước",
    status: "success",
  },
  {
    id: 2,
    action: "Liên hệ mới",
    target: "Nguyễn Văn A - Yêu cầu báo giá",
    time: "15 phút trước",
    status: "pending",
  },
  {
    id: 3,
    action: "Chỉnh sửa dịch vụ",
    target: "Thiết kế UI/UX",
    time: "1 giờ trước",
    status: "success",
  },
  {
    id: 4,
    action: "Thêm dự án mới",
    target: "Ứng dụng Mobile XYZ",
    time: "2 giờ trước",
    status: "success",
  },
  {
    id: 5,
    action: "Cảnh báo hệ thống",
    target: "Dung lượng lưu trữ gần đầy",
    time: "3 giờ trước",
    status: "warning",
  },
]

const quickActions = [
  { label: "Thêm dự án", href: "/admin/du-an", icon: FolderKanban },
  { label: "Xem liên hệ", href: "/admin/lien-he", icon: Mail },
  { label: "Chỉnh sửa trang chủ", href: "/admin/trang-chu", icon: Eye },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Chào mừng trở lại! Đây là tổng quan về website của bạn.
          </p>
        </div>
        <div className="flex gap-2">
          {quickActions.map((action) => (
            <Button key={action.href} variant="outline" size="sm" asChild>
              <Link href={action.href}>
                <action.icon className="mr-2 h-4 w-4" />
                {action.label}
              </Link>
            </Button>
          ))}
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}
                >
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="flex items-center gap-1 text-sm">
                  {stat.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  )}
                  <span
                    className={
                      stat.trend === "up" ? "text-emerald-500" : "text-red-500"
                    }
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Lượt truy cập</CardTitle>
            <CardDescription>Thống kê lượt truy cập 7 ngày qua</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#888" fontSize={12} />
                  <YAxis stroke="#888" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="visits"
                    stroke="#3399FF"
                    strokeWidth={2}
                    dot={{ fill: "#3399FF", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Dự án theo tháng</CardTitle>
            <CardDescription>Số lượng dự án hoàn thành 6 tháng gần đây</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={projectsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#888" fontSize={12} />
                  <YAxis stroke="#888" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="projects" fill="#3399FF" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent activity */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base">Hoạt động gần đây</CardTitle>
            <CardDescription>Các cập nhật và thay đổi mới nhất</CardDescription>
          </div>
          <Button variant="ghost" size="sm">
            Xem tất cả
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center gap-4 rounded-lg border border-border p-4"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    activity.status === "success"
                      ? "bg-emerald-100 text-emerald-600"
                      : activity.status === "warning"
                      ? "bg-amber-100 text-amber-600"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  {activity.status === "success" ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : activity.status === "warning" ? (
                    <AlertCircle className="h-5 w-5" />
                  ) : (
                    <Clock className="h-5 w-5" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{activity.action}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    {activity.target}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      activity.status === "success"
                        ? "default"
                        : activity.status === "warning"
                        ? "destructive"
                        : "secondary"
                    }
                    className="hidden sm:inline-flex"
                  >
                    {activity.status === "success"
                      ? "Hoàn thành"
                      : activity.status === "warning"
                      ? "Cảnh báo"
                      : "Đang chờ"}
                  </Badge>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {activity.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
