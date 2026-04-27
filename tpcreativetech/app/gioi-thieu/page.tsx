import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Heart, Users, Award, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Giới thiệu | TP Creative Tech",
  description: "Tìm hiểu về TP Creative Tech - đội ngũ thiết kế và phát triển website chuyên nghiệp tại Việt Nam.",
}

const values = [
  {
    icon: Target,
    title: "Sứ mệnh",
    description: "Mang đến giải pháp công nghệ sáng tạo, giúp doanh nghiệp Việt Nam vươn ra thế giới thông qua sự hiện diện số hoàn hảo.",
  },
  {
    icon: Eye,
    title: "Tầm nhìn",
    description: "Trở thành đối tác công nghệ hàng đầu, được tin tưởng bởi hàng nghìn doanh nghiệp trong và ngoài nước.",
  },
  {
    icon: Heart,
    title: "Giá trị cốt lõi",
    description: "Chất lượng - Sáng tạo - Tận tâm. Mỗi dự án là một cam kết về sự xuất sắc và đổi mới không ngừng.",
  },
]

const stats = [
  { value: "200+", label: "Dự án hoàn thành" },
  { value: "150+", label: "Khách hàng tin tưởng" },
  { value: "5+", label: "Năm kinh nghiệm" },
  { value: "99%", label: "Khách hàng hài lòng" },
]

const team = [
  {
    name: "Nguyễn Văn A",
    role: "CEO & Founder",
    description: "10+ năm kinh nghiệm trong lĩnh vực công nghệ",
    color: "from-primary/20 to-blue-500/20",
  },
  {
    name: "Trần Thị B",
    role: "Creative Director",
    description: "Chuyên gia thiết kế UI/UX với nhiều giải thưởng quốc tế",
    color: "from-cyan-500/20 to-teal-500/20",
  },
  {
    name: "Lê Văn C",
    role: "Tech Lead",
    description: "Full-stack developer với chuyên môn React & Node.js",
    color: "from-teal-500/20 to-emerald-500/20",
  },
  {
    name: "Phạm Thị D",
    role: "Project Manager",
    description: "PMP certified với kinh nghiệm quản lý dự án đa quốc gia",
    color: "from-blue-500/20 to-primary/20",
  },
]

const milestones = [
  { year: "2019", title: "Thành lập công ty", description: "Bắt đầu hành trình với 3 thành viên và một ước mơ lớn" },
  { year: "2020", title: "Mở rộng đội ngũ", description: "Phát triển lên 15 thành viên, hoàn thành 50+ dự án" },
  { year: "2022", title: "Đối tác chiến lược", description: "Hợp tác với các thương hiệu lớn trong và ngoài nước" },
  { year: "2024", title: "Vươn tầm quốc tế", description: "Mở rộng thị trường sang Đông Nam Á và Châu Âu" },
]

const whyUs = [
  { icon: Users, title: "Đội ngũ chuyên nghiệp", description: "Đội ngũ kỹ sư và designer giàu kinh nghiệm" },
  { icon: Award, title: "Chất lượng đảm bảo", description: "Cam kết 100% về chất lượng sản phẩm" },
  { icon: Clock, title: "Đúng tiến độ", description: "Luôn hoàn thành dự án đúng hẹn" },
  { icon: CheckCircle, title: "Hỗ trợ tận tâm", description: "Hỗ trợ kỹ thuật 24/7 sau khi bàn giao" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Về chúng tôi
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mt-4 text-balance">
                Đội ngũ đằng sau những sản phẩm xuất sắc
              </h1>
              <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
                TP Creative Tech là đơn vị chuyên thiết kế và phát triển website chuyên nghiệp, 
                với sứ mệnh mang đến giải pháp số hoàn hảo cho doanh nghiệp Việt Nam.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl lg:text-5xl font-bold text-primary-foreground">{stat.value}</div>
                  <div className="text-primary-foreground/80 mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Giá trị
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4">
                Sứ mệnh và Tầm nhìn
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((item) => (
                <Card key={item.title} className="border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <item.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Hành trình
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4">
                Các cột mốc quan trọng
              </h2>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className="relative">
                  {index < milestones.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-border" />
                  )}
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-4">
                    <span className="text-primary-foreground font-bold">{milestone.year}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground text-sm">{milestone.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Đội ngũ
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4">
                Gặp gỡ những con người tài năng
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <Card key={member.name} className="overflow-hidden border-border hover:border-primary/50 transition-colors">
                  <div className={`aspect-square bg-gradient-to-br ${member.color} flex items-center justify-center`}>
                    <div className="w-24 h-24 rounded-full bg-background/50 backdrop-blur flex items-center justify-center">
                      <span className="text-3xl font-bold text-foreground">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="font-semibold text-foreground">{member.name}</h3>
                    <p className="text-primary text-sm mt-1">{member.role}</p>
                    <p className="text-muted-foreground text-sm mt-2">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Lý do chọn chúng tôi
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4">
                Tại sao nên hợp tác với TP Creative Tech?
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyUs.map((item) => (
                <div key={item.title} className="text-center">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-32 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Sẵn sàng bắt đầu dự án của bạn?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Hãy liên hệ với chúng tôi ngay hôm nay để được tư vấn miễn phí về giải pháp website phù hợp nhất.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full">
              <Link href="/lien-he">Liên hệ ngay</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
