"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, CheckCircle } from "lucide-react"
import Link from "next/link"

const contactInfo = [
  {
    icon: MapPin,
    title: "Địa chỉ",
    content: "123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
    link: "https://maps.google.com",
  },
  {
    icon: Phone,
    title: "Điện thoại",
    content: "+84 28 1234 5678",
    link: "tel:+842812345678",
  },
  {
    icon: Mail,
    title: "Email",
    content: "hello@tpcreativetech.vn",
    link: "mailto:hello@tpcreativetech.vn",
  },
  {
    icon: Clock,
    title: "Giờ làm việc",
    content: "T2 - T6: 8:00 - 18:00",
    link: null,
  },
]

const services = [
  "Thiết kế Website",
  "Phát triển Website", 
  "Thiết kế UI/UX",
  "Bảo trì & Hỗ trợ",
  "E-commerce",
  "Web App",
  "Khác",
]

const budgets = [
  "Dưới 20 triệu",
  "20 - 50 triệu",
  "50 - 100 triệu",
  "100 - 200 triệu",
  "Trên 200 triệu",
]

const faqs = [
  {
    question: "Thời gian hoàn thành một dự án website là bao lâu?",
    answer: "Tùy thuộc vào quy mô và độ phức tạp, thời gian dao động từ 2-8 tuần. Landing page đơn giản có thể hoàn thành trong 1-2 tuần, website doanh nghiệp 3-4 tuần, và web app phức tạp có thể mất 6-12 tuần.",
  },
  {
    question: "Chi phí thiết kế website như thế nào?",
    answer: "Chi phí phụ thuộc vào yêu cầu cụ thể của dự án. Chúng tôi cung cấp báo giá miễn phí sau khi trao đổi chi tiết về nhu cầu của bạn. Giá khởi điểm từ 15 triệu cho landing page.",
  },
  {
    question: "Có hỗ trợ sau khi bàn giao không?",
    answer: "Chúng tôi cung cấp 3 tháng bảo hành miễn phí sau bàn giao, bao gồm fix bug và hỗ trợ kỹ thuật. Sau đó, bạn có thể đăng ký gói bảo trì hàng tháng với chi phí hợp lý.",
  },
  {
    question: "Có thể tự quản lý nội dung website được không?",
    answer: "Chắc chắn! Tất cả website đều được tích hợp hệ thống quản trị (CMS) dễ sử dụng. Chúng tôi cũng cung cấp tài liệu hướng dẫn và training miễn phí cho đội ngũ của bạn.",
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 5000)
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      budget: "",
      message: "",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Liên hệ
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mt-4 text-balance">
                Hãy bắt đầu cuộc trò chuyện
              </h1>
              <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
                Bạn có ý tưởng hoặc dự án cần thực hiện? Hãy liên hệ với chúng tôi ngay hôm nay 
                để được tư vấn miễn phí và nhận báo giá chi tiết.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 -mt-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {contactInfo.map((info) => (
                <Card key={info.title} className="border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">{info.title}</h3>
                    {info.link ? (
                      <Link 
                        href={info.link} 
                        className="text-muted-foreground text-sm mt-1 hover:text-primary transition-colors block"
                        target={info.link.startsWith("http") ? "_blank" : undefined}
                      >
                        {info.content}
                      </Link>
                    ) : (
                      <p className="text-muted-foreground text-sm mt-1">{info.content}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <div className="mb-8">
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                    Gửi yêu cầu tư vấn
                  </h2>
                  <p className="text-muted-foreground mt-2">
                    Điền thông tin bên dưới, chúng tôi sẽ liên hệ trong vòng 24 giờ.
                  </p>
                </div>

                {isSubmitted ? (
                  <Card className="border-green-500 bg-green-50">
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-green-800">Gửi thành công!</h3>
                      <p className="text-green-700 mt-2">
                        Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong thời gian sớm nhất.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Họ và tên *
                        </label>
                        <Input
                          required
                          placeholder="Nguyễn Văn A"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Email *
                        </label>
                        <Input
                          required
                          type="email"
                          placeholder="email@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Số điện thoại *
                        </label>
                        <Input
                          required
                          type="tel"
                          placeholder="0912 345 678"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Công ty
                        </label>
                        <Input
                          placeholder="Tên công ty (nếu có)"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Dịch vụ quan tâm *
                        </label>
                        <select
                          required
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full h-10 px-3 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        >
                          <option value="">Chọn dịch vụ</option>
                          {services.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Ngân sách dự kiến
                        </label>
                        <select
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          className="w-full h-10 px-3 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        >
                          <option value="">Chọn ngân sách</option>
                          {budgets.map((budget) => (
                            <option key={budget} value={budget}>
                              {budget}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Mô tả dự án *
                      </label>
                      <Textarea
                        required
                        placeholder="Mô tả chi tiết về dự án hoặc yêu cầu của bạn..."
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="rounded-lg resize-none"
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full rounded-full">
                      <Send className="w-4 h-4 mr-2" />
                      Gửi yêu cầu tư vấn
                    </Button>
                  </form>
                )}
              </div>

              {/* Map Placeholder & Quick Contact */}
              <div className="space-y-6">
                {/* Map */}
                <div className="aspect-video lg:aspect-auto lg:h-80 rounded-2xl bg-gradient-to-br from-primary/10 to-cyan-500/10 flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-foreground">Vị trí văn phòng</h3>
                    <p className="text-muted-foreground text-sm mt-2">
                      123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh
                    </p>
                    <Button asChild variant="outline" className="rounded-full mt-4">
                      <Link href="https://maps.google.com" target="_blank">
                        Xem trên Google Maps
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Quick Contact */}
                <Card className="border-primary bg-primary/5">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Cần hỗ trợ nhanh?</h3>
                        <p className="text-muted-foreground text-sm mt-1">
                          Gọi trực tiếp hoặc chat với chúng tôi qua Zalo để được tư vấn ngay.
                        </p>
                        <div className="flex gap-3 mt-4">
                          <Button asChild size="sm" className="rounded-full">
                            <Link href="tel:+842812345678">Gọi ngay</Link>
                          </Button>
                          <Button asChild size="sm" variant="outline" className="rounded-full">
                            <Link href="https://zalo.me" target="_blank">Chat Zalo</Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                FAQ
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4">
                Câu hỏi thường gặp
              </h2>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <Card key={index} className="border-border">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground">{faq.question}</h3>
                    <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-32 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Sẵn sàng bắt đầu?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Hãy để chúng tôi giúp bạn hiện thực hóa ý tưởng. Liên hệ ngay để nhận tư vấn miễn phí!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="rounded-full">
                <Link href="tel:+842812345678">
                  <Phone className="w-4 h-4 mr-2" />
                  Gọi: +84 28 1234 5678
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link href="mailto:hello@tpcreativetech.vn">
                  <Mail className="w-4 h-4 mr-2" />
                  Email cho chúng tôi
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
