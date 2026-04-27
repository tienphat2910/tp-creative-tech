import { Target, Eye, Heart } from "lucide-react"

export function About() {
  return (
    <section id="gioi-thieu" className="py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Giới thiệu
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 text-balance">
            Về TP Creative Tech
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              <strong className="text-foreground">TP Creative Tech</strong> là công ty chuyên cung cấp 
              các giải pháp thiết kế và phát triển website chuyên nghiệp tại Việt Nam. Với đội ngũ 
              chuyên gia giàu kinh nghiệm, chúng tôi cam kết mang đến những sản phẩm số chất lượng cao, 
              đáp ứng mọi nhu cầu của doanh nghiệp.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Chúng tôi tin rằng mỗi website không chỉ là một công cụ truyền thông, mà còn là cầu nối 
              giữa doanh nghiệp và khách hàng. Vì vậy, chúng tôi luôn đặt trải nghiệm người dùng và 
              hiệu quả kinh doanh lên hàng đầu trong mọi dự án.
            </p>

            {/* Values */}
            <div className="grid gap-6 pt-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Sứ mệnh</h3>
                  <p className="text-muted-foreground">
                    Kiến tạo những trải nghiệm số xuất sắc, giúp doanh nghiệp Việt Nam 
                    phát triển mạnh mẽ trong kỷ nguyên số.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Tầm nhìn</h3>
                  <p className="text-muted-foreground">
                    Trở thành đối tác công nghệ hàng đầu được tin tưởng bởi các doanh nghiệp 
                    trong và ngoài nước.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Giá trị cốt lõi</h3>
                  <p className="text-muted-foreground">
                    Chất lượng - Sáng tạo - Tận tâm - Chuyên nghiệp
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-8 lg:p-12">
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-primary mb-6">
                    <span className="text-primary-foreground font-bold text-4xl">TP</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Creative Tech</h3>
                  <p className="text-muted-foreground mt-2">Đổi mới - Sáng tạo - Hiệu quả</p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-primary/10 blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-primary/10 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
