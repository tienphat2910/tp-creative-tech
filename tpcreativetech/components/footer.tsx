import Link from "next/link"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

const footerLinks = {
  services: [
    { label: "Thiết kế Website", href: "/dich-vu#thiet-ke" },
    { label: "Phát triển Website", href: "/dich-vu#phat-trien" },
    { label: "UI/UX Design", href: "/dich-vu#uiux" },
    { label: "Bảo trì & Hỗ trợ", href: "/dich-vu#bao-tri" },
  ],
  company: [
    { label: "Về chúng tôi", href: "/gioi-thieu" },
    { label: "Dự án", href: "/du-an" },
    { label: "Liên hệ", href: "/lien-he" },
  ],
  legal: [
    { label: "Chính sách bảo mật", href: "#" },
    { label: "Điều khoản sử dụng", href: "#" },
  ],
}

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Description */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
                <span className="text-primary-foreground font-bold text-lg">TP</span>
              </div>
              <span className="font-semibold text-background text-lg">
                TP Creative Tech
              </span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              Đối tác tin cậy trong lĩnh vực thiết kế và phát triển website chuyên nghiệp tại Việt Nam.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-background/10 hover:bg-primary flex items-center justify-center transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-background mb-4">Dịch vụ</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-background mb-4">Công ty</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-background mb-4">Pháp lý</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-background/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-background/60 text-sm">
              © 2024 TP Creative Tech. Tất cả quyền được bảo lưu.
            </p>
            <p className="text-background/60 text-sm">
              Thiết kế với ❤️ tại Việt Nam
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
