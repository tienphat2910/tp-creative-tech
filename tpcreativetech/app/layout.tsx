import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TP Creative Tech | Thiết kế & Phát triển Website Chuyên nghiệp',
  description: 'TP Creative Tech - Đối tác tin cậy cho giải pháp thiết kế và phát triển website chuyên nghiệp, UI/UX hiện đại, tối ưu trải nghiệm người dùng.',
  generator: 'v0.app',
  keywords: ['thiết kế website', 'phát triển web', 'UI/UX', 'web agency', 'Vietnam'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className="bg-background">
      <body className={`${montserrat.variable} font-sans antialiased`}>
        {children}
        <Toaster richColors position="top-right" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}