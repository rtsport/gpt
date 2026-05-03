import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ARAY LED — Аренда оборудования для мероприятий в Бишкеке',
  description:
    'Аренда LED-экранов, сцен, звукового и светового оборудования, шатров и LED-постеров в Бишкеке. Более 1000 реализованных проектов с 2019 года. Кыргызстан, Казахстан, ОАЭ.',
  keywords:
    'аренда оборудования мероприятий Бишкек, LED-экраны аренда, звуковое оборудование аренда, световое оборудование, шатры аренда, аренда сцены Бишкек',
  authors: [{ name: 'ARAY LED', url: 'https://arailed.kg' }],
  creator: 'ОсОО «Арай ЛЭД»',
  publisher: 'ОсОО «Арай ЛЭД»',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://arailed.kg'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ru_KG',
    url: '/',
    siteName: 'ARAY LED',
    title: 'ARAY LED — Аренда оборудования для мероприятий',
    description:
      'LED-экраны, сцены, звук, свет, шатры — комплексная аренда оборудования для любых мероприятий в Бишкеке и по всему Кыргызстану.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ARAY LED — Аренда оборудования для мероприятий',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARAY LED — Аренда оборудования для мероприятий',
    description: 'LED-экраны, сцены, звук, свет, шатры в Бишкеке.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#080e1a" />
      </head>
      <body className="min-h-screen bg-[#080e1a] text-white antialiased">{children}</body>
    </html>
  )
}
