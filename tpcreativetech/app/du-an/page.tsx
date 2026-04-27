"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ExternalLink, Eye, Calendar, Tag } from "lucide-react"
import Link from "next/link"

const categories = ["Tất cả", "Website", "E-commerce", "Landing Page", "Web App"]

const projects = [
  {
    id: 1,
    title: "TechStart",
    category: "Website",
    description: "Website giới thiệu công ty công nghệ với thiết kế hiện đại, tích hợp CMS cho phép quản lý nội dung dễ dàng.",
    fullDescription: "Dự án website giới thiệu cho công ty công nghệ TechStart với mục tiêu thể hiện sự chuyên nghiệp và đổi mới sáng tạo. Website được xây dựng với Next.js, tích hợp Sanity CMS để quản lý nội dung linh hoạt.",
    image: "/placeholder-1.jpg",
    color: "from-blue-500/20 to-cyan-500/20",
    technologies: ["Next.js", "Tailwind CSS", "Sanity CMS"],
    year: "2024",
    client: "TechStart Corp",
  },
  {
    id: 2,
    title: "ShopNow",
    category: "E-commerce",
    description: "Nền tảng thương mại điện tử đa kênh với hệ thống quản lý đơn hàng và inventory thông minh.",
    fullDescription: "ShopNow là nền tảng e-commerce hoàn chỉnh với khả năng bán hàng đa kênh, tích hợp thanh toán online và hệ thống quản lý kho hàng real-time. Website hỗ trợ hơn 10,000 sản phẩm với tốc độ tải trang dưới 2 giây.",
    image: "/placeholder-2.jpg",
    color: "from-primary/20 to-blue-500/20",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    year: "2024",
    client: "ShopNow Vietnam",
  },
  {
    id: 3,
    title: "PropertyHub",
    category: "Landing Page",
    description: "Landing page bất động sản cao cấp với tính năng tìm kiếm thông minh và virtual tour.",
    fullDescription: "PropertyHub là landing page cho dự án bất động sản cao cấp, được thiết kế để tối đa hóa tỷ lệ chuyển đổi. Tích hợp virtual tour 360 độ, bản đồ tương tác và form đăng ký thông minh.",
    image: "/placeholder-3.jpg",
    color: "from-cyan-500/20 to-teal-500/20",
    technologies: ["Next.js", "Three.js", "Framer Motion"],
    year: "2023",
    client: "Sunshine Group",
  },
  {
    id: 4,
    title: "HealthCare Plus",
    category: "Web App",
    description: "Ứng dụng quản lý phòng khám với hệ thống đặt lịch online và hồ sơ bệnh nhân điện tử.",
    fullDescription: "HealthCare Plus là giải pháp quản lý phòng khám toàn diện, bao gồm đặt lịch khám online, quản lý hồ sơ bệnh nhân, kê đơn thuốc điện tử và báo cáo thống kê. Hệ thống tuân thủ các tiêu chuẩn bảo mật y tế.",
    image: "/placeholder-4.jpg",
    color: "from-teal-500/20 to-emerald-500/20",
    technologies: ["React", "Node.js", "PostgreSQL", "Socket.io"],
    year: "2023",
    client: "HealthCare Plus",
  },
  {
    id: 5,
    title: "FoodDelivery",
    category: "E-commerce",
    description: "Ứng dụng đặt đồ ăn trực tuyến với tracking real-time và tích hợp đa phương thức thanh toán.",
    fullDescription: "FoodDelivery là nền tảng đặt đồ ăn với giao diện thân thiện, hỗ trợ tracking đơn hàng real-time trên bản đồ. Tích hợp hơn 500 nhà hàng với hệ thống khuyến mãi và loyalty program.",
    image: "/placeholder-5.jpg",
    color: "from-primary/20 to-cyan-500/20",
    technologies: ["React Native", "Node.js", "Redis", "Google Maps API"],
    year: "2024",
    client: "FoodDelivery JSC",
  },
  {
    id: 6,
    title: "EduLearn",
    category: "Web App",
    description: "Nền tảng học trực tuyến với hệ thống video streaming và quiz tương tác.",
    fullDescription: "EduLearn là LMS (Learning Management System) hiện đại với video streaming chất lượng cao, hệ thống quiz và assignment tự động chấm điểm. Hỗ trợ hơn 100,000 học viên đồng thời.",
    image: "/placeholder-6.jpg",
    color: "from-blue-500/20 to-primary/20",
    technologies: ["Next.js", "AWS", "WebRTC", "GraphQL"],
    year: "2023",
    client: "EduLearn Vietnam",
  },
  {
    id: 7,
    title: "TravelGo",
    category: "Website",
    description: "Website du lịch với hệ thống booking tour và khách sạn tích hợp.",
    fullDescription: "TravelGo là nền tảng du lịch toàn diện, cho phép đặt tour, khách sạn, vé máy bay và các dịch vụ du lịch khác. Tích hợp AI để gợi ý lịch trình cá nhân hóa.",
    image: "/placeholder-7.jpg",
    color: "from-emerald-500/20 to-cyan-500/20",
    technologies: ["Next.js", "Python", "OpenAI API", "Stripe"],
    year: "2024",
    client: "TravelGo Corp",
  },
  {
    id: 8,
    title: "FitLife",
    category: "Landing Page",
    description: "Landing page cho ứng dụng fitness với thiết kế dynamic và conversion-focused.",
    fullDescription: "FitLife là landing page cho ứng dụng fitness với mục tiêu tăng download app. Thiết kế tập trung vào conversion với các element dynamic, testimonials và pricing table hấp dẫn.",
    image: "/placeholder-8.jpg",
    color: "from-primary/20 to-teal-500/20",
    technologies: ["React", "GSAP", "Lottie"],
    year: "2024",
    client: "FitLife App",
  },
]

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("Tất cả")
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  const filteredProjects =
    activeCategory === "Tất cả"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Dự án
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mt-4 text-balance">
                Những dự án tiêu biểu của chúng tôi
              </h1>
              <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
                Khám phá bộ sưu tập các dự án đa dạng mà chúng tôi đã thực hiện cho khách hàng, 
                từ website doanh nghiệp đến ứng dụng web phức tạp.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary-foreground">200+</div>
                <div className="text-primary-foreground/80 text-sm mt-1">Dự án hoàn thành</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-foreground">50+</div>
                <div className="text-primary-foreground/80 text-sm mt-1">E-commerce</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-foreground">80+</div>
                <div className="text-primary-foreground/80 text-sm mt-1">Website doanh nghiệp</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-foreground">70+</div>
                <div className="text-primary-foreground/80 text-sm mt-1">Web App</div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

            {/* Projects */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group relative overflow-hidden rounded-2xl bg-muted cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Gradient Background */}
                  <div
                    className={`aspect-[4/3] bg-gradient-to-br ${project.color} flex items-center justify-center`}
                  >
                    <div className="w-20 h-20 rounded-2xl bg-background/50 backdrop-blur flex items-center justify-center">
                      <span className="text-3xl font-bold text-foreground">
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
                      <p className="text-background/70 text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>
                      <span className="inline-flex items-center gap-2 text-background text-sm font-medium">
                        <Eye className="w-4 h-4" /> Xem chi tiết
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4 bg-background">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                        {project.category}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {project.year}
                      </span>
                    </div>
                    <h3 className="font-semibold text-foreground">{project.title}</h3>
                    <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Modal */}
        {selectedProject && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <div 
              className="bg-background rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`aspect-video bg-gradient-to-br ${selectedProject.color} flex items-center justify-center rounded-t-2xl`}>
                <div className="w-24 h-24 rounded-2xl bg-background/50 backdrop-blur flex items-center justify-center">
                  <span className="text-4xl font-bold text-foreground">
                    {selectedProject.title.charAt(0)}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {selectedProject.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{selectedProject.year}</span>
                  <span className="text-xs text-muted-foreground">{selectedProject.client}</span>
                </div>
                <h2 className="text-2xl font-bold text-foreground">{selectedProject.title}</h2>
                <p className="text-muted-foreground mt-4 leading-relaxed">{selectedProject.fullDescription}</p>
                
                <div className="mt-6">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <Tag className="w-4 h-4 text-primary" /> Công nghệ sử dụng
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech} className="text-xs bg-muted px-3 py-1.5 rounded-full text-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <Button asChild className="rounded-full flex-1">
                    <Link href="/lien-he">
                      Tư vấn dự án tương tự <ExternalLink className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="rounded-full"
                    onClick={() => setSelectedProject(null)}
                  >
                    Đóng
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CTA */}
        <section className="py-20 lg:py-32 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Bạn có ý tưởng cho dự án tiếp theo?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Hãy chia sẻ ý tưởng của bạn với chúng tôi. Đội ngũ chuyên gia sẵn sàng biến ý tưởng của bạn thành hiện thực.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full">
              <Link href="/lien-he">Bắt đầu dự án</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
