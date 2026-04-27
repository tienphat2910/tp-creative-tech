import { Globe, Code, Palette, Wrench } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Palette,
    title: "Thiết kế Website",
    description:
      "Thiết kế giao diện website độc đáo, hiện đại và chuyên nghiệp. Tối ưu trải nghiệm người dùng trên mọi thiết bị.",
    features: ["Thiết kế responsive", "UI/UX tối ưu", "Phong cách độc đáo"],
  },
  {
    icon: Code,
    title: "Phát triển Website",
    description:
      "Xây dựng website với công nghệ tiên tiến, đảm bảo hiệu suất cao, bảo mật và khả năng mở rộng.",
    features: ["Công nghệ hiện đại", "Tối ưu SEO", "Hiệu suất cao"],
  },
  {
    icon: Globe,
    title: "Thiết kế UI/UX",
    description:
      "Nghiên cứu và thiết kế trải nghiệm người dùng xuất sắc, tăng tỷ lệ chuyển đổi và sự hài lòng của khách hàng.",
    features: ["User Research", "Wireframe & Prototype", "Design System"],
  },
  {
    icon: Wrench,
    title: "Bảo trì & Hỗ trợ",
    description:
      "Dịch vụ bảo trì website chuyên nghiệp, cập nhật thường xuyên và hỗ trợ kỹ thuật 24/7.",
    features: ["Hỗ trợ 24/7", "Cập nhật bảo mật", "Sao lưu định kỳ"],
  },
]

export function Services() {
  return (
    <section id="dich-vu" className="py-20 lg:py-32 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Dịch vụ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 text-balance">
            Giải pháp toàn diện cho doanh nghiệp
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Chúng tôi cung cấp đầy đủ các dịch vụ từ thiết kế đến phát triển và bảo trì website
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group bg-background border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <CardContent className="p-6">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
