import { Menu } from 'lucide-react'
import type { ContactInformation, HomepageSetting, MedicalKit, SiteSetting } from '@/payload-types'
import { WhatsAppLink } from './WhatsAppLink'

type Props = { site: SiteSetting; contact: ContactInformation; medicalKits?: MedicalKit[]; whatsappNumber?: string; whatsappMessage?: string; copy?: HomepageSetting['headerCopy']; hours?: string }

export function Header({ site, contact, medicalKits = [], whatsappNumber = '+923224853915', whatsappMessage = '', copy, hours }: Props) {
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>{copy?.useClinicDetails ? contact.address : copy?.address ?? '47 J2 Block, Johar Town, Lahore, near Expo Center Gate 2'}</span>
          <span>{(copy?.useClinicDetails ? hours : copy?.hours) ?? 'Monday–Saturday, 11 AM–9 PM'}</span>
          <a href={`tel:${(contact.phone || '+923224853915').replace(/[^\d+]/g, '')}`}>{contact.phone || '+92 322 4853915'}</a>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav-wrap">
          <a href="/" className="brand" aria-label={`${site.siteName} home`}>
            <span className="brand-mark">{copy?.brandMark ?? 'C+'}</span>
            <span><strong>{site.siteName}</strong><small>{site.doctorName}</small></span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="/about">{copy?.about ?? 'About'}</a>
            <a href="/#treatments">{copy?.treatments ?? 'Treatments'}</a>
            <div className="nav-dropdown">
              <a href="/medical-kits">{copy?.kits ?? 'Medical kits'} <span aria-hidden="true">⌄</span></a>
              <div className="nav-dropdown-menu">
                <a className="nav-dropdown-all" href="/medical-kits">{copy?.allKits ?? 'View all medical kits'}</a>
                {medicalKits.map((kit) => <a href={`/medical-kits/${kit.slug}`} key={kit.id}>{kit.title}</a>)}
              </div>
            </div>
            <a href="/#videos">{copy?.videos ?? 'Videos'}</a>
            <a href="/blog">{copy?.blog ?? 'Blog'}</a>
            <WhatsAppLink number={whatsappNumber} message={whatsappMessage} placement="header" className="home-button home-button-whatsapp home-button-small">{copy?.whatsapp ?? 'WhatsApp'}</WhatsAppLink>
          </nav>
          <details className="mobile-nav">
            <summary aria-label={copy?.menu ?? 'Menu'}><Menu size={24} aria-hidden="true" /></summary>
            <nav>
              <a href="/about">{copy?.about ?? 'About'}</a><a href="/#treatments">{copy?.treatments ?? 'Treatments'}</a><a href="/#videos">{copy?.videos ?? 'Videos'}</a>
              <a href="/medical-kits">{copy?.kits ?? 'Medical kits'}</a>{medicalKits.map((kit) => <a className="mobile-sub-link" href={`/medical-kits/${kit.slug}`} key={kit.id}>{kit.title}</a>)}
              <a href="/blog">{copy?.blog ?? 'Blog'}</a><a href="/#contact">{copy?.contact ?? 'Contact'}</a>
              <WhatsAppLink number={whatsappNumber} message={whatsappMessage} placement="mobile-menu" className="home-button home-button-whatsapp">{copy?.mobileWhatsapp ?? 'Chat on WhatsApp'}</WhatsAppLink>
            </nav>
          </details>
        </div>
      </header>
    </>
  )
}
