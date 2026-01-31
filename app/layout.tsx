import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CartProvider } from '@/context/CartContext'
import AnalyticsProvider from '@/components/AnalyticsProvider'

export const metadata: Metadata = {
  title: '1 Stop Smoke Shop | Premium Glass, Pipes & Novelties | Colorado Springs',
  description: 'Premium glass, pipes, vape & novelties in Colorado Springs. Your one stop for quality products and friendly service.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <AnalyticsProvider>
            <Header />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
          </AnalyticsProvider>
        </CartProvider>
      </body>
    </html>
  )
}
