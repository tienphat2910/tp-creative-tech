import { Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    id: 1,
    content:
      "TP Creative Tech đã giúp chúng tôi xây dựng một website chuyên nghiệp, đáp ứng hoàn hảo nhu cầu kinh doanh. Đội ngũ rất tận tâm và luôn sẵn sàng hỗ trợ.",
    author: "Nguyễn Văn An",
    role: "Giám đốc Công ty ABC",
    avatar: "NVA",
  },
  {
    id: 2,
    content:
      "Dự án được hoàn thành đúng tiến độ với chất lượng vượt mong đợi. Giao diện đẹp, hiệu suất cao và được tối ưu SEO rất tốt. Rất hài lòng với dịch vụ!",
    author: "Trần Thị Bình",
    role: "CEO Startup XYZ",
    avatar: "TTB",
  },
  {
    id: 3,
    content:
      "Chúng tôi đã hợp tác với nhiều agency nhưng TP Creative Tech thực sự nổi bật với sự chuyên nghiệp và sáng tạo. Đây chắc chắn sẽ là đối tác lâu dài của chúng tôi.",
    author: "Lê Minh Cường",
    role: "Marketing Manager DEF Corp",
    avatar: "LMC",
  },
]

export function Testimonials() {
  return (
    <section id="khach-hang" className="py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Khách hàng nói gì
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 text-balance">
            Phản hồi từ khách hàng
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Sự hài lòng của khách hàng là động lực để chúng tôi không ngừng phát triển
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="bg-background border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Quote className="w-5 h-5 text-primary" />
                </div>

                {/* Content */}
                <p className="text-foreground leading-relaxed mb-6">
                  {`"${testimonial.content}"`}
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold text-sm">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {testimonial.author}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
