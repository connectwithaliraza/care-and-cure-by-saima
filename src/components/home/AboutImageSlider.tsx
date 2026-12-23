'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'

import { MediaImage } from '@/components/home/MediaImage'
import type { Gallery } from '@/payload-types'

type Props = {
  items: Gallery[]
}

export function AboutImageSlider({ items }: Props) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (items.length < 2 || isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % items.length)
    }, 3000)

    return () => window.clearInterval(timer)
  }, [isPaused, items.length])

  if (!items.length) {
    return <MediaImage media={undefined} className="home-about-image" fallbackLabel="Award ceremony photographs of Dr. Saima Absar" />
  }

  const activeItem = items[activeIndex]
  const showControls = items.length > 1
  const showPrevious = () => setActiveIndex((activeIndex - 1 + items.length) % items.length)
  const showNext = () => setActiveIndex((activeIndex + 1) % items.length)

  return (
    <div
      className="home-about-slider"
      aria-roledescription="carousel"
      aria-label="Dr. Saima Absar gallery"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false)
      }}
    >
      <div className="home-about-slide" role="group" aria-roledescription="slide" aria-label={`${activeIndex + 1} of ${items.length}`}>
        <MediaImage
          media={activeItem.image}
          className="home-about-image"
          fallbackLabel={activeItem.title || 'Dr. Saima Absar'}
          priority={activeIndex === 0}
        />
        {activeItem.caption ? <p className="home-about-caption">{activeItem.caption}</p> : null}
      </div>

      {showControls ? (
        <>
          <button className="home-about-slider-arrow home-about-slider-prev" type="button" onClick={showPrevious} aria-label="Previous image">
            <ChevronLeft aria-hidden="true" size={22} />
          </button>
          <button className="home-about-slider-arrow home-about-slider-next" type="button" onClick={showNext} aria-label="Next image">
            <ChevronRight aria-hidden="true" size={22} />
          </button>
          <div className="home-about-slider-dots" aria-label="Choose gallery image">
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={index === activeIndex ? 'is-active' : ''}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1}: ${item.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}
