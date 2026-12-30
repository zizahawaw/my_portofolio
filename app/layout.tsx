import type { Metadata } from 'next'
import { Barlow_Condensed, Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ['latin'], variable: '--font-sans' })
const _geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })
const _barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: "Nur Ngazizah Al Ma'muri — Fullstack Developer & UI/UX Designer",
  description:
    "Internship portfolio of Nur Ngazizah Al Ma'muri (Ziza) — Informatics student specializing in Fullstack Development and UI/UX Design.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${_geist.variable} ${_geistMono.variable} ${_barlow.variable} bg-[#050709]`}
    >
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
