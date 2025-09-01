import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Sağlıklı Beslenme Market Oyunu',
  description: 'Market rafından sağlıklı besinleri seçip sepete ekle!',
  icons: {
    icon: '/datas/images/cart.png',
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
        <div className="wave-container">
          <div className="wave"></div>
          <div className="wave"></div>
          <div className="wave"></div>
        </div>
        {children}
      </body>
    </html>
  )
} 