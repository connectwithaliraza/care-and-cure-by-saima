import './styles.css'
import './whatsapp-button.css'
import './editorial-trust.css'
import './homepage.css'
import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { getSiteData } from '@/lib/siteData'

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-plus-jakarta' })

export async function generateMetadata(): Promise<Metadata> {
  const { site, seo } = await getSiteData()
  const origin = `https://${site.domain}`
  return {
    metadataBase: new URL(origin),
    title: { default: seo.metaTitle, template: `%s | ${site.siteName}` },
    description: seo.metaDescription,
    applicationName: site.siteName,
    creator: site.doctorName,
    publisher: site.siteName,
    formatDetection: { email: false, address: false, telephone: false },
  }
}

export default function FrontendLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={plusJakartaSans.variable} suppressHydrationWarning>{children}</body>
    </html>
  )
}
