import './about.css'

import { CalendarDays, Clock3, Heart, HeartHandshake, HeartPulse, MapPin, Sprout, Users, Video } from 'lucide-react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { cache } from 'react'

import config from '@payload-config'
import { MediaImage } from '@/components/home/MediaImage'
import { WhatsAppLink } from '@/components/home/WhatsAppLink'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { EditorialTrust, getEditorialPersonName } from '@/components/site/EditorialTrust'
import { PageShell } from '@/components/site/PageShell'
import { displayHours, instagramProfile, portrait, publicLink, updateAddress } from '@/lib/clinic'
import { resolveConsultationOptions } from '@/lib/consultationOptions'
import { getMediaURL } from '@/lib/media'
import { createMetadata } from '@/lib/seo'
import { getSiteData } from '@/lib/siteData'
import type { Media } from '@/payload-types'

export const dynamic = 'force-dynamic'

const getAbout = cache(async () => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'about-doctor', depth: 1 })
})

async function getAboutSupportingContent() {
  const payload = await getPayload({ config })
  const [homepage, gallery, videos] = await Promise.all([
    payload.findGlobal({ slug: 'homepage-settings', select: { consultationOptions: true, appointmentCopy: true } }),
    payload.find({ collection: 'gallery', where: { active: { equals: true } }, sort: 'order', limit: 50, depth: 1 }),
    payload.find({ collection: 'videos', where: { featured: { equals: true } }, sort: '-publishedAt', limit: 6, depth: 1 }),
  ])
  return { options: resolveConsultationOptions(homepage), gallery: gallery.docs, videos: videos.docs }
}

function originalMedia(media: Media | number | null | undefined) {
  const asset = portrait(media)
  if (!asset || !getMediaURL(asset)) return null
  return /demo-assets|hero-clinic-interior|gallery-consultation|treatment-consultation|video-thumbnail/i.test(
    `${asset.filename ?? ''} ${asset.url ?? ''}`,
  ) ? null : asset
}

const areaIcons = [Users, Sprout, Heart, HeartHandshake, HeartPulse, CalendarDays]

const aboutFAQs = [
  {
    question: 'Who is Dr. Saima Absar?',
    answer: 'A homeopathic doctor in Johar Town, Lahore, with 5+ years of experience.',
  },
  {
    question: 'Can I consult Dr. Saima Absar online?',
    answer: 'Yes, by video call, subject to availability.',
  },
  {
    question: 'Can homeopathy cure autism?',
    answer: 'No. It does not replace developmental, educational or medical support.',
  },
  {
    question: 'What are the consultation fees?',
    answer: 'Please message the clinic on WhatsApp.',
  },
]

function lines(text: string) {
  return text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
}

export async function generateMetadata(): Promise<Metadata> {
  const [about, data] = await Promise.all([getAbout(), getSiteData()])
  return createMetadata(about.seo, { title: `${about.pageTitle} | ${data.site.siteName}`, description: about.intro, path: '/about', domain: data.site.domain })
}

export default async function AboutPage() {
  const [about, data, content] = await Promise.all([getAbout(), getSiteData(), getAboutSupportingContent()])
  const { profile, recognition, credentialsCopy, consultationCopy, pageLabels } = about
  const mapQuery = updateAddress(about.mapQuery || data.contact.address)
  const encodedMapQuery = encodeURIComponent(mapQuery)
  const mapLink = data.contact.mapURL
  const directions = mapLink && publicLink(mapLink) ? mapLink : `https://www.google.com/maps/search/?api=1&query=${encodedMapQuery}`
  const number = data.whatsapp.number || data.contact.phone
  const message = data.whatsapp.prefilledMessage || ''
  const doctorPhoto = originalMedia(about.image)
  const gallery = content.gallery.flatMap((item) => {
    const media = originalMedia(item.image)
    return media ? [{ ...item, media, category: item.category?.trim().toLowerCase() }] : []
  })
  const award = gallery.find(({ category }) => category === 'award' || category === 'awards')
  const clinicPhotos = gallery.filter(({ category }) => category === 'clinic').slice(0, 3)
  const storyPhotos = [
    { id: 'story-portrait', src: '/doctor-at-clinic.webp', alt: 'Dr. Saima Absar at her clinic desk' },
    { id: 'story-7446', src: '/doctor-at-clinic-7446.webp', alt: 'Dr. Saima Absar seated at her desk at Care & Cure' },
    { id: 'story-7450', src: '/doctor-at-clinic-7450.webp', alt: 'Dr. Saima Absar in the Care & Cure consultation room' },
    { id: 'story-7458', src: '/clinic-exam-room-7458.webp', alt: 'Examination couch and blue privacy screens at Care & Cure' },
  ]
  const socialLinks = [
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100072491497105', path: 'M14 21v-8h2.7l.4-3H14V8.2c0-.9.3-1.5 1.6-1.5h1.6V4a21 21 0 0 0-2.4-.1c-2.4 0-4 1.5-4 4.1v2H8v3h2.8v8z' },
    { name: 'Instagram', url: instagramProfile(data.social.instagramURL) },
    { name: 'TikTok', url: 'https://www.tiktok.com/@care.cure.by.dr.s', path: 'M16.6 2c.2 2 1.4 3.2 3.4 3.4v3a7 7 0 0 1-3.4-1v6.8c0 3.5-2.6 5.8-5.7 5.8a5.6 5.6 0 0 1 0-11.2h.8v3.1a2.6 2.6 0 1 0 1.9 2.5V2z' },
  ]
  const videos = content.videos.flatMap((video) => {
    const thumbnail = originalMedia(video.thumbnail)
    return thumbnail && publicLink(video.url) ? [{ ...video, thumbnail }] : []
  })
  const instagramPreviews = process.env.NODE_ENV === 'development'
    ? ['Dhk1lnOhzx4', 'DhiK41qBG4y', 'DhTRZi9BJ3L', 'DhSzrBYB6W2', 'DhF5GKihAA3', 'DhVcGwchWYu']
        .map((id) => `https://www.instagram.com/p/${id}/`)
        .filter((url) => !videos.some((video) => video.url.replace(/\/$/, '') === url.slice(0, -1)))
    : []
  const qualifications = about.qualifications?.trim()
  const credentialItems = [
    qualifications && !/to be verified|to be added|placeholder|years of experience/i.test(qualifications) ? qualifications : '',
    credentialsCopy.registration,
    credentialsCopy.certifications,
  ].flatMap((value) => value?.trim() ? lines(value) : [])
  const options = content.options
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Person', name: about.doctorName,
    description: about.intro, image: portrait(about.image)?.url,
    worksFor: { '@type': 'MedicalClinic', name: data.site.siteName, url: `https://${data.site.domain}` },
    url: `https://${data.site.domain}/about`,
    author: getEditorialPersonName(about.editorial?.author) ? { '@type': 'Person', name: getEditorialPersonName(about.editorial?.author) } : undefined,
    reviewedBy: getEditorialPersonName(about.editorial?.reviewer) ? { '@type': 'Person', name: getEditorialPersonName(about.editorial?.reviewer) } : undefined,
    dateModified: about.editorial?.reviewDate || about.updatedAt,
  }

  return (
    <PageShell {...data}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <article className="doctor-about">
        <div className="container"><Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Dr. Saima' }]} /></div>

        <header className={`container doctor-about-section ${doctorPhoto ? 'doctor-about-split' : ''}`}>
          <div>
            <h1>{profile.heroHeading}</h1>
            <p className="doctor-about-subtitle">{profile.subtitle}</p>
            <p>{about.intro}</p>
            <WhatsAppLink number={number} message={message} placement="about-hero">{profile.bookingLabel}</WhatsAppLink>
          </div>
          {doctorPhoto && <MediaImage media={doctorPhoto} className="doctor-about-portrait" fallbackLabel={about.doctorName} priority />}
        </header>

        <div className="doctor-about-tint">
          <ul className="container doctor-about-strip">
            <li><Clock3 aria-hidden="true" />{profile.experienceLabel}</li>
            <li><Video aria-hidden="true" />{profile.formatsLabel}</li>
            <li><MapPin aria-hidden="true" />{profile.locationLabel}</li>
          </ul>
        </div>

        <section className="container doctor-about-section doctor-about-split doctor-about-story">
          <div className="doctor-about-story-copy">
            <h2>{profile.storyHeading}</h2>
            {about.biography.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            {socialLinks.length > 0 && (
              <nav className="doctor-about-social" aria-label="Follow Care and Cure">
                {socialLinks.map(({ name, url, path }) => (
                  <a key={name} href={url} className={`doctor-about-social-${name.toLowerCase()}`} target="_blank" rel="noreferrer">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {path ? <path fill="currentColor" d={path} /> : <>
                        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                      </>}
                    </svg>
                    <span>Find us on {name}</span>
                  </a>
                ))}
              </nav>
            )}
          </div>
          <div className={`doctor-about-story-photos${storyPhotos.length === 1 ? ' is-single' : ''}`}>
            {[0, 1].slice(0, storyPhotos.length).map((column) => (
              <div key={column}>
                {storyPhotos.filter((_, index) => index % 2 === column).map(({ id, src, alt }) => (
                  <img className={id === 'story-portrait' ? 'is-portrait' : undefined} key={id} src={src} alt={alt} loading="lazy" />
                ))}
              </div>
            ))}
          </div>
        </section>

        {award && (
          <section className="doctor-about-dark">
            <div className="container doctor-about-section doctor-about-split">
              <MediaImage media={award.media} className="doctor-about-award" fallbackLabel={award.title} />
              <div>
                <h2>{recognition.heading}</h2>
                <h3>{recognition.awardTitle}</h3>
                <p>{recognition.details}</p>
                {award.caption && <p>{award.caption}</p>}
              </div>
            </div>
          </section>
        )}

        {credentialsCopy.publishVerified && credentialItems.length > 0 && (
          <section className="container doctor-about-section">
            <h2>{credentialsCopy.heading}</h2>
            <ul className="doctor-about-grid">
              {credentialItems.map((item, index) => <li key={index} className="doctor-about-panel doctor-about-tint">{item}</li>)}
            </ul>
          </section>
        )}

        <section className="doctor-about-tint">
          <div className="container doctor-about-section">
            <h2>{consultationCopy.areasHeading}</h2>
            <ul className="doctor-about-grid">
              {lines(consultationCopy.areas).map((area, index) => {
                const Icon = areaIcons[index % areaIcons.length]
                return <li key={index} className="doctor-about-area"><Icon aria-hidden="true" /><h3>{area}</h3></li>
              })}
            </ul>
          </div>
        </section>

        {(videos.length > 0 || instagramPreviews.length > 0) && (
          <section className="container doctor-about-section">
            <h2>{pageLabels.videosHeading}</h2>
            <div className="doctor-about-grid">
              {instagramPreviews.map((url, index) => (
                <div className="doctor-about-video" key={url}>
                  <iframe
                    className="doctor-about-instagram"
                    src={`${url}embed/`}
                    title={`Instagram video ${index + 1} from Care & Cure`}
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
              ))}
              {videos.map((video) => (
                <a className="doctor-about-video" key={video.id} href={video.url} target="_blank" rel="noreferrer">
                  <MediaImage media={video.thumbnail} fallbackLabel={video.title} />
                  <h3>{video.title}</h3>
                </a>
              ))}
            </div>
          </section>
        )}

        {clinicPhotos.length > 0 && (
          <section className="container doctor-about-section">
            <h2>{pageLabels.galleryHeading}</h2>
            <div className={`doctor-about-gallery doctor-about-gallery-${clinicPhotos.length}`}>
              {clinicPhotos.map((item) => <MediaImage media={item.media} fallbackLabel={item.title} key={item.id} />)}
            </div>
          </section>
        )}

        <section id="book-appointment" className="doctor-about-tint">
          <div className="container doctor-about-section">
            {options.eyebrow && <p className="eyebrow">{options.eyebrow}</p>}
            <h2>{options.heading}</h2>
            {options.intro && <p>{options.intro}</p>}
            <div className="doctor-about-options">
              {options.cards.map((card) => (
                <div className="doctor-about-panel doctor-about-option" key={card.kind}>
                  {card.kind === 'online' ? <Video aria-hidden="true" /> : <MapPin aria-hidden="true" />}
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <ul>{card.benefits.map((benefit, index) => <li key={index}>{benefit}</li>)}</ul>
                  {options.feeNote && <p>{options.feeNote}</p>}
                  <WhatsAppLink number={number} message={[message, card.message].filter(Boolean).join(' ')} placement={`about-${card.kind}`}>{card.label}</WhatsAppLink>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container doctor-about-section doctor-about-split">
          <div>
            <p className="eyebrow">{pageLabels.locationEyebrow}</p>
            <h2>{about.mapHeading}</h2>
            <address>
              <p>{data.contact.address}</p>
              <p><a href={`tel:${data.contact.phone.replace(/[^\d+]/g, '')}`}>{data.contact.phone}</a>
                {data.contact.email && <> · <a href={`mailto:${data.contact.email}`}>{data.contact.email}</a></>}
              </p>
            </address>
            {data.timings.schedule?.length ? <ul className="doctor-about-hours">
              {data.timings.schedule.map((row) => <li key={row.id || row.days}><strong>{row.days}</strong> {displayHours(row)}</li>)}
            </ul> : null}
            <a className="button button-outline" href={directions} target="_blank" rel="noreferrer">{pageLabels.directionsLabel}</a>
          </div>
          <iframe className="doctor-about-map" src={`https://www.google.com/maps?q=${encodedMapQuery}&output=embed`} title={`Map showing ${data.site.siteName}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </section>

        <EditorialTrust editorial={about.editorial} />

        <section className="premium-home home-section" aria-labelledby="about-faq-heading">
          <div className="home-container home-faq-grid">
            <div className="home-section-heading">
              <p className="home-eyebrow">Common questions</p>
              <h2 id="about-faq-heading">Frequently Asked Questions</h2>
            </div>
            <div className="faq-list">
              {aboutFAQs.map(({ question, answer }, index) => (
                <details key={question} open={index === 0}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="doctor-about-dark">
          <div className="container doctor-about-section doctor-about-final">
            <h2>{pageLabels.finalHeading}</h2>
            <WhatsAppLink number={number} message={message} placement="about-final">{profile.bookingLabel}</WhatsAppLink>
          </div>
        </section>
      </article>
    </PageShell>
  )
}
