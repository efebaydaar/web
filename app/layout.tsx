import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://efebaydar.dev'),
  title: 'Efe Kaan BAYDAR | Teknolojik Danışmanlık',
  description: 'Bilgisayar Mühendisi Efe Kaan BAYDAR ile fikirlerinizi teknoloji ile hayata geçirin. Frontend, Backend ve Mobile geliştirme alanlarında profesyonel danışmanlık hizmetleri.',
  keywords: ['teknolojik danışmanlık', 'yazılım geliştirme', 'frontend', 'backend', 'mobile', 'bilgisayar mühendisi'],
  authors: [{ name: 'Efe Kaan BAYDAR' }],
  alternates: {
    canonical: '/',
  },
  generator: 'v0.app',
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

export const viewport: Viewport = {
  themeColor: '#6366f1',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
