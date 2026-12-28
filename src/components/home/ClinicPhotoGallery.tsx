'use client'

import { ChevronLeft, ChevronRight, Clock3, MapPin, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { MediaImage } from '@/components/home/MediaImage'
import { TrackedLink, WhatsAppLink } from '@/components/home/WhatsAppLink'
import type { Gallery, HomepageSetting } from '@/payload-types'

type Props = {
  items: Gallery[]
  address: string
  hours: string
  labels: Pick<HomepageSetting['visit'], 'addressLabel' | 'hoursLabel' | 'directionsLabel' | 'bookingLabel' | 'photosLabel'>
  directionsURL: string
  whatsappNumber: string
  whatsappMessage: string
}

export function ClinicPhotoGallery({ items, address, hours, labels, directionsURL, whatsappNumber, whatsappMessage }: Props) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const openedFromIndex = useRef(0)
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([])
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const showPrevious = () => setActiveIndex((current) => (current - 1 + items.length) % items.length)
  const showNext = () => setActiveIndex((current) => (current + 1) % items.length)
  const openGallery = (index: number) => {
    openedFromIndex.current = index
    setActiveIndex(index)
    setIsOpen(true)
  }
  const closeGallery = () => {
    setIsOpen(false)
    window.setTimeout(() => triggerRefs.current[openedFromIndex.current]?.focus(), 0)
  }

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  if (!items.length) return null

  const activeItem = items[activeIndex]

  function handleDialogKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') closeGallery()
    if (event.key === 'ArrowLeft' && items.length > 1) showPrevious()
    if (event.key === 'ArrowRight' && items.length > 1) showNext()
    if (event.key !== 'Tab') return

    const focusable = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled])'))
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <>
      <div className={`clinic-photo-gallery clinic-photo-gallery-${Math.min(items.length, 3)}`} aria-label="Care and Cure clinic photographs">
        {items.map((item, index) => (
          <button
            className={`clinic-photo clinic-photo-${index + 1}`}
            type="button"
            key={item.id}
            ref={(element) => { triggerRefs.current[index] = element }}
            onClick={() => openGallery(index)}
            aria-label={`Open photo ${index + 1}: ${item.title}`}
          >
            <MediaImage media={item.image} fallbackLabel={item.title} />
            {index === items.length - 1 && items.length > 1 ? <span className="clinic-view-all">{labels.photosLabel}</span> : null}
          </button>
        ))}
      </div>

      <div className="clinic-info-panel">
        <div className="clinic-info-details">
          <div><MapPin aria-hidden="true" size={22} /><span><strong>{labels.addressLabel}</strong>{address}</span></div>
          <div><Clock3 aria-hidden="true" size={22} /><span><strong>{labels.hoursLabel}</strong>{hours}</span></div>
        </div>
        <div className="clinic-info-actions">
          <TrackedLink href={directionsURL} event="directions_click" placement="clinic" className="home-button home-button-primary">{labels.directionsLabel}</TrackedLink>
          <WhatsAppLink number={whatsappNumber} message={whatsappMessage} placement="clinic">{labels.bookingLabel}</WhatsAppLink>
        </div>
      </div>

      {isOpen ? (
        <div className="clinic-lightbox" role="dialog" aria-modal="true" aria-label="Care and Cure photo gallery" onKeyDown={handleDialogKeyDown}>
          <button ref={closeButtonRef} className="clinic-lightbox-close" type="button" onClick={closeGallery} aria-label="Close photo gallery"><X aria-hidden="true" /></button>
          <div className="clinic-lightbox-content" aria-live="polite">
            <MediaImage media={activeItem.image} fallbackLabel={activeItem.title} />
            <div className="clinic-lightbox-meta"><strong>{activeItem.title}</strong>{activeItem.caption ? <span>{activeItem.caption}</span> : null}<small>{activeIndex + 1} of {items.length}</small></div>
          </div>
          {items.length > 1 ? (
            <>
              <button className="clinic-lightbox-arrow clinic-lightbox-prev" type="button" onClick={showPrevious} aria-label="Previous photo"><ChevronLeft aria-hidden="true" /></button>
              <button className="clinic-lightbox-arrow clinic-lightbox-next" type="button" onClick={showNext} aria-label="Next photo"><ChevronRight aria-hidden="true" /></button>
            </>
          ) : null}
        </div>
      ) : null}
    </>
  )
}
