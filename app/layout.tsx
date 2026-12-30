import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'

import './globals.css'

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' })

const title = 'Lead Extractor for Windows'
const description =
  'Type a kind of business and a city. Get a list of phone numbers, websites and public emails to call from and export to Excel.'
const host = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)

export const metadata: Metadata = {
  metadataBase: new URL(host || 'http://localhost:3000'),
  title,
  description,
  openGraph: { title, description, type: 'website' },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = { themeColor: '#f7b731' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  )
}
