import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Deveciler Lojistik - İzmir, İstanbul, Bursa, Ankara, Malatya Nakliye Hizmeti',
  description: 'Malatya merkezli Deveciler Lojistik, İzmir, İstanbul, Bursa, İzmit, Kütahya, Ankara, Eskişehir, Mersin, Kayseri, Malatya, Elazığ şehirlerine nakliye hizmeti. Karayolu taşımacılığı, ağır nakliyat, proje taşımacılığı.',
  keywords: 'lojistik, taşımacılık, nakliye, İzmir nakliye, İstanbul nakliye, Bursa nakliye, Ankara nakliye, Malatya nakliye, ağır nakliyat, proje taşımacılığı, karayolu taşımacılığı, vinç hizmeti, Elazığ nakliye, Kayseri nakliye, Mersin nakliye, Eskişehir nakliye, Kütahya nakliye, İzmit nakliye',
      authors: [{ name: 'Deveciler Lojistik' }],
  openGraph: {
    title: 'Deveciler Lojistik - Profesyonel Taşımacılık',
    description: 'Karayolu ile şehirler arası yük taşımacılığı hizmetleri',
    url: 'https://www.devecilojistik.com',
    siteName: 'Deveciler Lojistik',
    locale: 'tr_TR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
