"use client"

import { useState } from "react"
import { ExternalLink } from "lucide-react"

const categories = ["Tất cả", "Website", "E-commerce", "Landing Page", "Web App"]

const projects = [
  {
    id: 1,
    title: "TechStart",
    category: "Website",
    description: "Website giới thiệu công ty công nghệ",
    image: "/placeholder-1.jpg",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: 2,
    title: "ShopNow",
    category: "E-commerce",
    description: "Nền tảng thương mại điện tử đa kênh",
    image: "/placeholder-2.jpg",
    color: "from-primary/20 to-blue-500/20",
  },
  {
    id: 3,
    title: "PropertyHub",
    category: "Landing Page",
    description: "Landing page bất động sản cao cấp",
    image: "/placeholder-3.jpg",
    color: "from-cyan-500/20 to-teal-500/20",
  },
  {
    id: 4,
    title: "HealthCare Plus",
    category: "Web App",
    description: "Ứng dụng quản lý phòng khám",
    image: "/placeholder-4.jpg",
    color: "from-teal-500/20 to-emerald-500/20",
  },
  {
    id: 5,
    title: "FoodDelivery",
    category: "E-commerce",
    description: "Ứng dụng đặt đồ ăn trực tuyến",
    image: "/placeholder-5.jpg",
    color: "from-primary/20 to-cyan-500/20",
  },
  {
    id: 6,
    title: "EduLearn",
    category: "Web App",
    description: "Nền tảng học trực tuyến",
    image: "/placeholder-6.jpg",
    color: "from-blue-500/20 to-primary/20",
  },
]

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Tất cả")

  const filteredProjects =
    activeCategory === "Tất cả"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="du-an" className="py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Dự án
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 text-balance">
            Những dự án tiêu biểu
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Khám phá các dự án mà chúng tôi đã thực hiện cho khách hàng
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl bg-muted cursor-pointer"
            >
              {/* Gradient Background */}
              <div
                className={`aspect-[4/3] bg-gradient-to-br ${project.color} flex items-center justify-center`}
              >
                <div className="w-16 h-16 rounded-2xl bg-background/50 backdrop-blur flex items-center justify-center">
                  <span className="text-2xl font-bold text-foreground">
                    {project.title.charAt(0)}
                  </span>
                </div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-foreground/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center p-6">
                  <h3 className="text-xl font-semibold text-background mb-2">
                    {project.title}
                  </h3>
                  <p className="text-background/70 text-sm mb-4">
                    {project.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-background text-sm font-medium">
                    Xem chi tiết <ExternalLink className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/90 to-transparent">
                <span className="text-xs font-medium text-primary">
                  {project.category}
                </span>
                <h3 className="font-semibold text-foreground">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
