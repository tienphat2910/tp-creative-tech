import { Zap, Shield, Users, Clock, Award, Headphones } from "lucide-react"

const reasons = [
  {
    icon: Zap,
    title: "Giao hàng nhanh chóng",
    description: "Cam kết bàn giao dự án đúng tiến độ, không để bạn phải chờ đợi.",
  },
  {
    icon: Shield,
    title: "Công nghệ hiện đại",
    description: "Sử dụng các công nghệ và framework mới nhất, đảm bảo sản phẩm luôn cập nhật.",
  },
  {
    icon: Users,
    title: "Đội ngũ chuyên nghiệp",
    description: "Đội ngũ designer và developer giàu kinh nghiệm, tận tâm với công việc.",
  },
  {
    icon: Clock,
    title: "Hỗ trợ 24/7",
    description: "Luôn sẵn sàng hỗ trợ bạn mọi lúc, mọi nơi khi cần thiết.",
  },
  {
    icon: Award,
    title: "Chất lượng đảm bảo",
    description: "Cam kết chất lượng với quy trình kiểm tra nghiêm ngặt trước khi bàn giao.",
  },
  {
    icon: Headphones,
    title: "Tư vấn tận tình",
    description: "Lắng nghe và tư vấn giải pháp phù hợp nhất với nhu cầu của bạn.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-32 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Tại sao chọn chúng tôi
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 text-balance">
            Điều tạo nên sự khác biệt
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Chúng tôi mang đến những giá trị vượt trội cho khách hàng
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group flex gap-4 p-6 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <reason.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
