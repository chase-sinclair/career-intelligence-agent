import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import TopPillNav from '@/components/TopPillNav'

// Inter is the fallback under General Sans (see --font-sans in globals.css).
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Chase Sinclair · Career Intelligence',
  description: 'AI-powered career intelligence for recruiters',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${GeistMono.variable}`}>
      <head>
        {/* General Sans, served by Fontshare until the .woff2 files are
            self-hosted under public/fonts/ via next/font/local. */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body">
        <TopPillNav />
        {children}
      </body>
    </html>
  )
}
