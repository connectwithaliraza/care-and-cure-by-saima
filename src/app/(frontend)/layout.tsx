import './styles.css'
import './whatsapp-button.css'
import './editorial-trust.css'
import './homepage.css'
import './mobile.css'
import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import Script from 'next/script'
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
    verification: { google: 'qefrxV16lj_ZY5CwjfVXBhYKKR0jirvLIPBPpyTm5d4' },
    formatDetection: { email: false, address: false, telephone: false },
  }
}

export default function FrontendLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-T4GJR9CV" strategy="afterInteractive" />
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-WCDTDXLP" strategy="afterInteractive" />
        <Script id="google-tag-manager-data-layer" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </head>
      <body className={`${plusJakartaSans.variable} clinic-frontend`} suppressHydrationWarning>{children}</body>
    </html>
  )
}
