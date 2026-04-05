import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const _inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Urban Landscapes | Premium Landscaping Services in Karachi',
  description: 'Transform your outdoor spaces with Urban Landscapes - Karachi\'s premier landscaping company specializing in landscape design, irrigation systems, rooftop gardens, and garden maintenance.',
  keywords: 'landscaping, garden design, irrigation systems, rooftop gardens, Karachi, Pakistan, garden maintenance',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
