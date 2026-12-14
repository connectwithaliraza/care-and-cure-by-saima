'use client'
import { useRef } from 'react'
import { ClinicIcon } from './ClinicIcon'
import type { ContactInformation, MedicalKit, SiteSetting } from '@/payload-types'

type Props = { site: SiteSetting; contact: ContactInformation; medicalKits?: MedicalKit[] }

export function Header({ site, medicalKits = [] }: Props) {
  const menu = useRef<HTMLDetailsElement>(null)
  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a href="/" className="brand" aria-label={`${site.siteName} home`}>
            <svg
              viewBox="0 0 52 52"
              width="48"
              height="48"
              aria-hidden="true"
              className="lotus"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M26 39C13 28 17 14 26 4c9 10 13 24 0 35ZM26 41C12 40 5 29 4 16c14 2 21 11 22 25Zm0 0c14-1 21-12 22-25-14 2-21 11-22 25Z" />
              <path stroke="var(--teal)" d="M4 36q22 22 44 0M26 16v10m-5-5h10" />
            </svg>
            <span>
              <strong>{site.siteName.replace(' and ', ' & ')}</strong>
              <small>{site.doctorName}</small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="/about">About us</a>
            <a href="/#treatments">Our care</a>
            <div className="nav-dropdown">
              <a href="/medical-kits">
                Medical kits <span aria-hidden="true" />
              </a>
              <div className="nav-dropdown-menu">
                <a className="nav-dropdown-all" href="/medical-kits">
                  View all medical kits
                </a>
                {medicalKits.map((kit) => (
                  <a href={`/medical-kits/${kit.slug}`} key={kit.id}>
                    {kit.title}
                  </a>
                ))}
              </div>
            </div>
            <a href="/#contact">Contact</a>
            <a href="/blog">Blog</a>
            <a href="/#appointments" className="button button-small">
              <ClinicIcon name="calendar" />
              Book appointment
            </a>
          </nav>
          <a
            onClick={() => menu.current?.removeAttribute('open')}
            className="button mobile-book"
            href="/#appointments"
          >
            Book a visit
          </a>
          <details
            ref={menu}
            className="mobile-nav"
            onKeyDown={(e) => {
              if (e.key === 'Escape') e.currentTarget.open = false
            }}
          >
            <summary aria-label="Navigation menu">
              <ClinicIcon name="menu" />
            </summary>
            <nav onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>
              <a href="/about">About us</a>
              <a href="/#treatments">Our care</a>
              <a href="/medical-kits">Medical kits</a>
              {medicalKits.map((kit) => (
                <a className="mobile-sub-link" href={`/medical-kits/${kit.slug}`} key={kit.id}>
                  {kit.title}
                </a>
              ))}
              <a href="/blog">Blog</a>
              <a href="/#appointments">Book appointment</a>
              <a href="/#contact">Contact</a>
            </nav>
          </details>
        </div>
      </header>
    </>
  )
}
