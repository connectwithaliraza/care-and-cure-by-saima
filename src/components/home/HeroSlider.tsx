'use client'

import { useState, useRef } from 'react'
import type { HeroSlide, ClinicTiming, ContactInformation } from '@/payload-types'
import { displayHours } from '@/lib/clinic'
import { MediaImage } from './MediaImage'
import { ClinicIcon } from './ClinicIcon'

type Props = { slides: HeroSlide[]; contact: ContactInformation; timings: ClinicTiming; doctor: string }

export function HeroSlider({ slides, contact, timings, doctor }: Props) {
  const [current, setCurrent] = useState(0)
  const start = useRef<number | null>(null)
  const total = slides.length + 1
  const slide = slides[current - 1]
  const move = (step: number) => setCurrent((i) => (i + step + total) % total)
  const hours = timings.schedule?.find((row) => !row.closed)
  return (
    <>
      <section
        className="welcome"
        aria-label="Clinic introduction"
        aria-roledescription="carousel"
        onTouchStart={(e) => {
          start.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          if (start.current !== null) {
            const offset = e.changedTouches[0].clientX - start.current
            if (Math.abs(offset) > 60) move(offset > 0 ? -1 : 1)
          }
          start.current = null
        }}
      >
        <div className="scene" key={current}>
          {slide?.image ? (
            <MediaImage media={slide.image} priority fallbackLabel={slide.heading} />
          ) : (
            <img
              src="/demo-assets/hero-family-support.png"
              alt="A mother and child speaking with a clinician"
              fetchPriority="high"
            />
          )}
        </div>
        <div className="container welcome-inner">
          <div aria-live="polite" aria-atomic="true" className="welcome-copy">
            <p className="eyebrow">{slide?.eyebrow || doctor + ' · Johar Town, Lahore'}</p>
            <h1 className={slide ? 'sr-only' : ''}>
              Homeopathic care <em>for your family.</em>
            </h1>
            {slide ? <h2>{slide.heading}</h2> : null}
            <p className="lead">
              {slide?.description ||
                'Meet ' +
                  doctor +
                  ' for a personal consultation about your child’s development, women’s health or family wellbeing. Visit the clinic in Lahore or connect online.'}
            </p>
            <div className="welcome-links">
              <a className="button" href={slide?.ctaLink || '#appointments'}>
                {slide?.ctaLabel || 'Book a consultation'}
                <ClinicIcon name="arrow" />
              </a>
              <a className="profile-link" href="/about">
                Meet {doctor.replace(/ Absar$/, '')}
              </a>
            </div>
          </div>
          {total > 1 ? (
            <div className="slide-nav">
              <button type="button" onClick={() => move(-1)} aria-label="Previous slide">
                <ClinicIcon name="arrow" />
              </button>
              <span>{String(current + 1).padStart(2, '0')}</span>
              <span className="slide-meter">
                <i style={{ width: ((current + 1) / total) * 100 + '%' }} />
              </span>
              <span>{String(total).padStart(2, '0')}</span>
              <button type="button" onClick={() => move(1)} aria-label="Next slide">
                <ClinicIcon name="arrow" />
              </button>
            </div>
          ) : null}
        </div>
      </section>
      <aside className="visit" aria-label="Clinic information">
        <div className="container">
          <a
            target="_blank"
            rel="noreferrer"
            href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(contact.address)}
          >
            <ClinicIcon name="pin" />
            <span>
              <b>Visit the clinic</b>
              {contact.address.replace(', Pakistan', '')}
            </span>
          </a>
          {hours ? (
            <a href="#contact">
              <ClinicIcon name="clock" />
              <span>
                <b>Clinic hours</b>
                {hours.days} · {displayHours(hours)}
              </span>
            </a>
          ) : null}
          <a href={'tel:' + contact.phone.replace(/\s/g, '')}>
            <ClinicIcon name="phone" />
            <span>
              <b>Call for an appointment</b>
              {contact.phone}
            </span>
          </a>
        </div>
      </aside>
    </>
  )
}
