import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'CareerPath - Your Career Guidance Platform',
  description: 'Discover your career path with AI-powered guidance, interview preparation, and mentor support',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen font-sans antialiased bg-background text-foreground`}>
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.18),transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.14),transparent_28%)]">
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </div>
      </body>
    </html>
  )
}