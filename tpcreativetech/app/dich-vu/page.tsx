import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Globe, Code, Palette, Wrench, CheckCircle, ArrowRight, Zap, Shield, Headphones, Rocket } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Dịch vụ | TP Creative Tech",
  description: "Khám phá các dịch vụ thiết kế website, phát triển web, UI/UX và bảo trì chuyên nghiệp từ TP Creative Tech.",
}

const services = [
  {
    id: "thiet-ke",
    icon: Palette,
    title: "Thiết kế Website",
    shortDesc: "Giao diện độc đáo, chuyên nghiệp",
    description: "Chúng tôi thiết kế giao diện website độc đáo, hiện đại và chuyên nghiệp. Mỗi thiết kế đều được tối ưu hóa cho trải nghiệm người dùng trên mọi thiết bị, từ desktop đến mobile.",
    features: [
      "Thiết kế responsive cho mọi thiết bị",
      "UI/UX được nghiên cứu kỹ lưỡng",
      "Phong cách thiết kế độc đáo, phù hợp thương hiệu",
      "Tối ưu hóa tốc độ tải trang",
      "Hỗ trợ đa ngôn ngữ",
      "Tích hợp animation hiện đại",
    ],
    price: "Từ 15.000.000đ",
    color: "from-primary/20 to-blue-500/20",
  },
  {
    id: "phat-trien",
    icon: Code,
    title: "Phát triển Website",
    shortDesc: "Công nghệ tiên tiến, hiệu suất cao",
    description: "Xây dựng website với công nghệ tiên tiến nhất như React, Next.js, đảm bảo hiệu suất cao, bảo mật và khả năng mở rộng linh hoạt theo nhu cầu kinh doanh.",
    features: [
      "Công nghệ mới nhất: React, Next.js, Node.js",
      "Tối ưu SEO on-page và technical SEO",
      "Hiệu suất cao, tốc độ tải nhanh",
      "Bảo mật theo tiêu chuẩn quốc tế",
      "Khả năng mở rộng linh hoạt",
      "Tích hợp API và hệ thống bên thứ 3",
    ],
    price: "Từ 25.000.000đ",
    color: "from-cyan-500/20 to-teal-500/20",
  },
  {
    id: "uiux",
    icon: Globe,
    title: "Thiết kế UI/UX",
    shortDesc: "Trải nghiệm người dùng xuất sắc",
    description: "Nghiên cứu và thiết kế trải nghiệm người dùng xuất sắc, giúp tăng tỷ lệ chuyển đổi và sự hài lòng của khách hàng thông qua quy trình design thinking chuyên nghiệp.",
    features: [
      "User Research & Persona",
      "Wireframe & Interactive Prototype",
      "Design System & Style Guide",
      "Usability Testing",
      "A/B Testing & Optimization",
      "Accessibility compliance (WCAG)",
    ],
    price: "Từ 20.000.000đ",
    color: "from-teal-500/20 to-emerald-500/20",
  },
  {
    id: "bao-tri",
    icon: Wrench,
    title: "Bảo trì & Hỗ trợ",
    shortDesc: "Hỗ trợ kỹ thuật 24/7",
    description: "Dịch vụ bảo trì website chuyên nghiệp, cập nhật thường xuyên và hỗ trợ kỹ thuật 24/7 để đảm bảo website của bạn luôn hoạt động ổn định và an toàn.",
    features: [
      "Hỗ trợ kỹ thuật 24/7",
      "Cập nhật bảo mật định kỳ",
      "Sao lưu dữ liệu tự động",
      "Giám sát uptime & performance",
      "Cập nhật nội dung theo yêu cầu",
      "Báo cáo hiệu suất hàng tháng",
    ],
    price: "Từ 3.000.000đ/tháng",
    color: "from-blue-500/20 to-primary/20",
  },
]

const process = [
  {
    step: "01",
    title: "Tư vấn & Phân tích",
    description: "Lắng nghe yêu cầu, phân tích nhu cầu và đề xuất giải pháp phù hợp nhất",
  },
  {
    step: "02",
    title: "Thiết kế & Phê duyệt",
    description: "Thiết kế giao diện, trình bày và chỉnh sửa theo feedback của khách hàng",
  },
  {
    step: "03",
    title: "Phát triển & Test",
    description: "Xây dựng website với code chất lượng cao, kiểm thử kỹ lưỡng",
  },
  {
    step: "04",
    title: "Bàn giao & Hỗ trợ",
    description: "Triển khai, hướng dẫn sử dụng và hỗ trợ kỹ thuật sau bàn giao",
  },
]

const benefits = [
  {
    icon: Zap,
    title: "Hiệu suất vượt trội",
    description: "Tốc độ tải trang dưới 3 giây, tối ưu cho SEO",
  },
  {
    icon: Shield,
    title: "Bảo mật cao",
    description: "SSL, firewall và các biện pháp bảo mật tiên tiến",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ tận tâm",
    description: "Đội ngũ hỗ trợ 24/7, phản hồi trong 2 giờ",
  },
  {
    icon: Rocket,
    title: "Công nghệ hiện đại",
    description: "Sử dụng tech stack mới nhất trên thị trường",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Dịch vụ
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mt-4 text-balance">
                Giải pháp toàn diện cho doanh nghiệp số
              </h1>
              <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
                Từ thiết kế đến phát triển và bảo trì, chúng tôi cung cấp đầy đủ các dịch vụ 
                để giúp doanh nghiệp của bạn tỏa sáng trên môi trường số.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary-foreground">{benefit.title}</h3>
                    <p className="text-primary-foreground/80 text-sm mt-1">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Detail */}
        <section className="py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Chi tiết dịch vụ
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4">
                Những gì chúng tôi cung cấp
              </h2>
            </div>

            <div className="space-y-16">
              {services.map((service, index) => (
                <div 
                  key={service.id} 
                  id={service.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className={`aspect-video rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                      <div className="w-24 h-24 rounded-2xl bg-background/50 backdrop-blur flex items-center justify-center">
                        <service.icon className="w-12 h-12 text-foreground" />
                      </div>
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <span className="text-primary font-medium text-sm uppercase tracking-wider">
                      {service.shortDesc}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-foreground mt-2">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mt-4 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-foreground">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex items-center gap-4">
                      <span className="text-2xl font-bold text-primary">{service.price}</span>
                      <Button asChild className="rounded-full">
                        <Link href="/lien-he">
                          Tư vấn miễn phí <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Quy trình
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4">
                Quy trình làm việc chuyên nghiệp
              </h2>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                Quy trình 4 bước được tối ưu hóa để đảm bảo dự án của bạn được thực hiện hiệu quả và chất lượng nhất
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((item, index) => (
                <Card key={item.step} className="relative border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="text-6xl font-bold text-primary/10">{item.step}</div>
                    <h3 className="text-lg font-semibold text-foreground mt-4">{item.title}</h3>
                    <p className="text-muted-foreground text-sm mt-2">{item.description}</p>
                  </CardContent>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                      <ArrowRight className="w-6 h-6 text-primary" />
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-32 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Bạn cần tư vấn thêm về dịch vụ?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Đội ngũ chuyên gia của chúng tôi sẵn sàng lắng nghe và tư vấn giải pháp phù hợp nhất cho doanh nghiệp của bạn.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="rounded-full">
                <Link href="/lien-he">Nhận tư vấn miễn phí</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link href="/du-an">Xem dự án mẫu</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
