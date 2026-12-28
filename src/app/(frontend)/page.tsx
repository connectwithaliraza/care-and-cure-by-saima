import type { Metadata } from 'next'
import { Award, CircleCheck } from 'lucide-react'

import { Footer } from '@/components/home/Footer'
import { Header } from '@/components/home/Header'
import { AboutImageSlider } from '@/components/home/AboutImageSlider'
import { ClinicPhotoGallery } from '@/components/home/ClinicPhotoGallery'
import { MediaImage } from '@/components/home/MediaImage'
import { WhatsAppButton } from '@/components/home/WhatsAppButton'
import { PhoneIcon, TrackedLink, WhatsAppLink } from '@/components/home/WhatsAppLink'
import { displayHours } from '@/lib/clinic'
import { getHomepageData } from '@/lib/getHomepageData'
import { getAbsoluteMediaURL } from '@/lib/media'
import type { Media } from '@/payload-types'

export const dynamic = 'force-dynamic'

const defaultMessage = 'Assalam-o-Alaikum, I would like to know more about consultation fees and availability with Dr. Saima Absar.'

export async function generateMetadata(): Promise<Metadata> {
  const { seo, site } = await getHomepageData()
  const origin = `https://${site.domain}`
  const shareImage = getAbsoluteMediaURL(seo.shareImage, origin)
  return {
    title: { absolute: seo.metaTitle || 'Homeopathic Doctor in Johar Town, Lahore | Dr. Saima Absar' },
    description: seo.metaDescription || 'Consult Dr. Saima Absar in Johar Town, Lahore for in-person and online complementary homeopathic consultations.',
    metadataBase: new URL(origin),
    alternates: { canonical: seo.homepageCanonicalURL || origin },
    openGraph: { title: seo.metaTitle, description: seo.metaDescription, url: origin, type: 'website', images: shareImage ? [{ url: shareImage }] : undefined },
    twitter: { card: 'summary_large_image', title: seo.metaTitle, description: seo.metaDescription, images: shareImage ? [shareImage] : undefined },
    robots: seo.noIndex ? { index: false, follow: false } : undefined,
  }
}

type IconName = 'heart' | 'focus' | 'growth' | 'women' | 'family' | 'help' | 'video' | 'clinic' | 'message' | 'calendar' | 'person' | 'pin'

function LineIcon({ name }: { name: IconName }) {
  const paths = {
    heart: <><path d="M12 21s-7-4.4-9-9.5C1.2 6.7 7 3.4 12 8c5-4.6 10.8-1.3 9 3.5C19 16.6 12 21 12 21Z"/><path d="M8 12h2l1-2 2 5 1-3h2"/></>,
    focus: <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></>,
    growth: <><path d="M4 20V9M10 20V5M16 20v-8M22 20V2"/><path d="M2 20h22"/></>,
    women: <><circle cx="12" cy="9" r="6"/><path d="M12 15v7M8.5 19h7"/></>,
    family: <><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 21c0-5 2.6-8 6-8s6 3 6 8M14 14c3.8 0 6 2.5 6 7"/></>,
    help: <><circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.6 2.6 0 1 1 3.2 2.5c-.8.3-.8 1-.8 1.8M12 17.2v.1"/></>,
    video: <><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></>,
    clinic: <><path d="M4 21V5h16v16M8 21v-5h8v5M9 9h6M12 6v6"/></>,
    message: <><path d="M4 4h16v13H9l-5 4V4Z"/><path d="M8 9h8M8 13h5"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></>,
    person: <><circle cx="12" cy="8" r="4"/><path d="M4 21c.5-5 3-8 8-8s7.5 3 8 8"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  }
  return <svg className="home-line-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}

function HomeHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return <div className="home-section-heading">{eyebrow ? <p className="home-eyebrow">{eyebrow}</p> : null}<h2>{title}</h2>{text ? <p>{text}</p> : null}</div>
}

function approvedOriginalMedia(media: number | Media | null | undefined) {
  if (!media || typeof media === 'number') return undefined
  const assetName = `${media.filename || ''} ${media.url || ''}`
  return /placeholder|demo-assets|hero-clinic-interior|gallery-consultation|treatment-consultation|video-thumbnail/i.test(assetName) ? undefined : media
}

function galleryCategory(category: string | null | undefined) {
  return category?.trim().toLowerCase()
}

export default async function HomePage() {
  const data = await getHomepageData()
  const { homepage, whatsapp } = data
  const { hero, trust, doctorCopy, serviceCopy, steps, visit, reviews, faqCopy, homeLabels, contactCopy, appointmentCopy, headerCopy, footerCopy } = homepage
  const { consultationOptions } = homepage
  const useAppointmentSettings = appointmentCopy.useExisting
  const online = consultationOptions?.videoConsultation
  const inPerson = consultationOptions?.clinicVisit
  const clinicPhone = data.contact.phone
  const clinicAddress = data.contact.address
  const waNumber = whatsapp.number || clinicPhone
  const waMessage = whatsapp.prefilledMessage || defaultMessage
  const doctorImage = approvedOriginalMedia(hero.image) || approvedOriginalMedia(homepage.about?.image)
  const aboutGallery = data.gallery.filter(
    (item) => ['award', 'awards'].includes(galleryCategory(item.category) || '') && approvedOriginalMedia(item.image),
  )
  const clinicGallery = data.gallery
    .filter((item) => galleryCategory(item.category) === 'clinic' && approvedOriginalMedia(item.image))
    .slice(0, 3)
  const mapsURL = data.contact.mapURL || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinicAddress)}`
  const concerns = homepage.developmentalSupport?.concerns || []
  const services: [IconName, string, string][] = [
    ['heart', serviceCopy.autismTitle, serviceCopy.autismText],
    ['focus', serviceCopy.adhdTitle, serviceCopy.adhdText],
    ['growth', serviceCopy.growthTitle, serviceCopy.growthText],
    ['women', serviceCopy.pcosTitle, serviceCopy.pcosText],
    ['family', serviceCopy.fertilityTitle, serviceCopy.fertilityText],
  ]
  const consultationAreas = doctorCopy.areas.split('\n').map((area) => area.trim()).filter(Boolean)
  const faqFallback = [
    [faqCopy.question1, faqCopy.answer1.replaceAll('{address}', () => clinicAddress)],
    [faqCopy.question2, faqCopy.answer2],
    [faqCopy.question3, faqCopy.answer3],
    [faqCopy.question4, faqCopy.answer4],
    [faqCopy.question5, faqCopy.answer5],
  ]
  const faqs = faqCopy.useCollection ? data.faqs : faqFallback.map(([question, answer]) => ({ question, answer }))
  const approvedVideos = data.videos.filter((video) => approvedOriginalMedia(video.thumbnail))
  const footerTimings = footerCopy.useTimings ? data.timings : {
    ...data.timings,
    schedule: [{ days: footerCopy.days, hours: footerCopy.time, closed: false }],
    appointmentNote: footerCopy.note,
  }
  const configuredHours = data.timings.schedule?.map((row) => `${row.days}, ${displayHours(row)}`).join(' · ')
  const clinicHours = footerCopy.useTimings ? configuredHours || footerCopy.hours : footerCopy.hours
  const shortHours = footerCopy.useTimings ? clinicHours : footerCopy.shortHours
  const clinicJsonLd = {
    '@context': 'https://schema.org', '@type': 'MedicalClinic', name: data.site.siteName,
    url: `https://${data.site.domain}`, telephone: clinicPhone, email: data.contact.email,
    address: { '@type': 'PostalAddress', streetAddress: clinicAddress, addressCountry: 'PK' },
    openingHours: footerCopy.schemaHours, founder: { '@type': 'Person', name: data.site.doctorName },
    medicalSpecialty: homeLabels.medicalSpecialty,
  }

  return <main id="top" className="premium-home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd).replace(/</g, '\\u003c') }} />
    <Header site={data.site} contact={data.contact} medicalKits={data.medicalKits} whatsappNumber={waNumber} whatsappMessage={waMessage} copy={headerCopy} hours={configuredHours || clinicHours} />

    <section className="home-hero"><div className="home-container home-hero-grid">
      <div className="home-hero-copy"><p className="home-eyebrow">{hero.eyebrow}</p><h1>{hero.heading}</h1><p>{hero.description}</p><div className="home-actions"><WhatsAppLink number={waNumber} message={waMessage} placement="hero">{hero.whatsappButtonLabel}</WhatsAppLink><TrackedLink href={`tel:${clinicPhone}`} event="phone_call_click" placement="hero" className="home-button home-button-call"><PhoneIcon/>{hero.callButtonLabel}</TrackedLink></div><p className="home-support-note">{hero.disclaimer}</p></div>
      <div className="home-hero-media"><MediaImage media={doctorImage} priority className="home-hero-image" fallbackLabel="Original photograph of Dr. Saima Absar required"/><div className="doctor-overlay"><strong>{hero.doctorName}</strong><span>{hero.experienceLabel}</span></div></div>
    </div></section>

    <section className="trust-strip" aria-label="Clinic information"><div className="home-container trust-grid"><div><LineIcon name="person"/><span><strong>{trust.experience}</strong> {trust.experienceSuffix}</span></div><div><LineIcon name="video"/><span>{trust.formats}</span></div><div><LineIcon name="heart"/><span>{trust.privacy}</span></div><div><LineIcon name="pin"/><span>{trust.location}</span></div></div></section>

    <section className="home-section home-about-section" id="about">
      <div className="home-container home-about-grid">
        <AboutImageSlider items={aboutGallery} />
        <div className="home-about-content">
          <header className="home-about-header">
            <p className="home-about-label">{doctorCopy.eyebrow}</p>
            <h2>{homepage.about.heading}</h2>
            <p className="home-about-subtitle">{doctorCopy.subtitle}</p>
          </header>

          <p className="home-about-intro">
            {doctorCopy.useAboutText ? homepage.about.text : doctorCopy.intro}
          </p>

          <div className="home-about-areas">
            <h3>{doctorCopy.areasHeading}</h3>
            <ul>
              {consultationAreas.map((area) => (
                <li key={area}><CircleCheck aria-hidden="true" size={18} strokeWidth={1.9} /><span>{area}</span></li>
              ))}
            </ul>
          </div>

          <aside className="home-award-card" aria-label="Professional award recognition">
            <Award aria-hidden="true" size={28} strokeWidth={1.8} />
            <div><h3>{doctorCopy.awardTitle}</h3><p>{doctorCopy.awardNote}</p></div>
          </aside>

          <p className="home-about-closing">
            {doctorCopy.closing}
          </p>
        </div>
      </div>
    </section>

    <section className="home-section home-section-tint" id="treatments"><div className="home-container"><HomeHeading eyebrow={serviceCopy.eyebrow} title={serviceCopy.heading} text={serviceCopy.intro}/><div className="service-grid">{services.map(([icon, title, description]) => <article className="service-card" key={title}><span className="home-icon-box"><LineIcon name={icon}/></span><h3>{title}</h3><p>{description}</p></article>)}<article className="service-card service-card-cta"><span className="home-icon-box"><LineIcon name="help"/></span><h3>{serviceCopy.helpTitle}</h3><p>{serviceCopy.helpText}</p><WhatsAppLink number={waNumber} message={waMessage} placement="service-unsure" className="home-button home-button-whatsapp">{serviceCopy.helpButton}</WhatsAppLink></article></div></div></section>

    <section className="home-section"><div className="home-container"><HomeHeading eyebrow={useAppointmentSettings ? consultationOptions?.eyebrow || undefined : appointmentCopy.eyebrow}
      title={useAppointmentSettings ? consultationOptions?.heading || appointmentCopy.heading : appointmentCopy.heading}
      text={useAppointmentSettings ? consultationOptions?.intro || undefined : undefined}/><div className="consult-card-grid"><article className="consult-card"><span className="home-icon-box"><LineIcon name="video"/></span><h3>{useAppointmentSettings ? online?.title || appointmentCopy.onlineTitle : appointmentCopy.onlineTitle}</h3><p>{useAppointmentSettings ? online?.description || appointmentCopy.onlineText : appointmentCopy.onlineText}</p><ul>{(useAppointmentSettings && online?.benefits?.length
      ? online.benefits.map(({ benefit }) => benefit)
      : appointmentCopy.onlineBenefits.split('\n')).filter(Boolean).map((benefit, index) => <li key={index}>{benefit}</li>)}</ul><WhatsAppLink number={waNumber} message={`${waMessage} ${appointmentCopy.onlineMessage}`} placement="consultation-online">{useAppointmentSettings ? online?.ctaLabel || appointmentCopy.onlineButton : appointmentCopy.onlineButton}</WhatsAppLink></article><article className="consult-card"><span className="home-icon-box"><LineIcon name="clinic"/></span><h3>{useAppointmentSettings ? inPerson?.title || appointmentCopy.clinicTitle : appointmentCopy.clinicTitle}</h3><p>{useAppointmentSettings ? inPerson?.description || appointmentCopy.clinicText : appointmentCopy.clinicText}</p><ul>{(useAppointmentSettings && inPerson?.benefits?.length
      ? inPerson.benefits.map(({ benefit }) => benefit)
      : appointmentCopy.clinicBenefits.split('\n')).filter(Boolean).map((benefit, index) => <li key={index}>{benefit}</li>)}</ul><WhatsAppLink number={waNumber} message={`${waMessage} ${appointmentCopy.clinicMessage}`} placement="consultation-clinic">{useAppointmentSettings ? inPerson?.ctaLabel || appointmentCopy.clinicButton : appointmentCopy.clinicButton}</WhatsAppLink></article></div></div></section>

    <section className="home-section home-section-tint"><div className="home-container"><HomeHeading eyebrow={steps.eyebrow} title={steps.heading}/><div className="steps-grid"><article><LineIcon name="message"/><span>1</span><h3>{steps.messageTitle}</h3><p>{steps.messageText}</p></article><article><LineIcon name="calendar"/><span>2</span><h3>{steps.confirmTitle}</h3><p>{steps.confirmText}</p></article><article><LineIcon name="person"/><span>3</span><h3>{steps.meetTitle}</h3><p>{steps.meetText}</p></article></div></div></section>

    {concerns.length ? <section className="home-section home-compact-section"><div className="home-container"><HomeHeading title={homeLabels.concernsHeading}/><div className="concern-tags">{concerns.map((item) => item.url ? <a href={item.url} key={item.id || item.concern}>{item.concern}</a> : <span key={item.id || item.concern}>{item.concern}</span>)}</div></div></section> : null}

    <section className="home-section home-clinic-section">
      <div className="home-container">
        <HomeHeading eyebrow={visit.eyebrow} title={visit.heading} />
        <ClinicPhotoGallery
          items={clinicGallery}
          address={clinicAddress}
          hours={clinicHours}
          labels={visit}
          directionsURL={mapsURL}
          whatsappNumber={waNumber}
          whatsappMessage={`${waMessage} ${visit.bookingMessage}`}
        />
        {!clinicGallery.length ? <p className="clinic-gallery-empty">{visit.emptyText}</p> : null}
      </div>
    </section>

    <section className="home-section home-section-tint" id="videos"><div className="home-container"><HomeHeading eyebrow={homeLabels.videoEyebrow} title={homepage.videosHeading || 'Helpful videos'}/><div className="home-card-grid video-grid">{approvedVideos.length ? approvedVideos.map((video) => <a className="home-media-card" href={video.url} target="_blank" rel="noreferrer" key={video.id}><div className="video-thumb"><MediaImage media={video.thumbnail} className="home-card-image" fallbackLabel={`${video.title} video thumbnail`}/><span aria-hidden="true">▶</span></div><div><small>{video.platform}</small><h3>{video.title}</h3>{video.description ? <p>{video.description}</p> : null}</div></a>) : <p className="home-empty">{homeLabels.videoEmpty}</p>}</div></div></section>

    <section className="home-section"><div className="home-container"><HomeHeading eyebrow={reviews.eyebrow} title={reviews.showTestimonials ? homepage.testimonialsHeading : reviews.heading} text={reviews.intro}/><div className="reviews-placeholder">{reviews.showTestimonials && data.testimonials.length ? data.testimonials.map((item) => (
      <blockquote key={item.id}><p>{item.testimonial}</p><cite>{item.patientName}{item.location ? `, ${item.location}` : ''}</cite></blockquote>
    )) : <><strong>{reviews.placeholderTitle}</strong><p>{reviews.placeholderText}</p></>}{data.contact.mapURL ? <a className="home-text-link" href={data.contact.mapURL} target="_blank" rel="noreferrer">{reviews.mapLabel}</a> : null}</div></div></section>

    <section className="home-section home-section-tint" id="blog"><div className="home-container"><HomeHeading eyebrow={homeLabels.blogEyebrow} title={homepage.blogHeading || 'Recent articles'}/><div className="home-card-grid article-grid">{data.posts.map((post) => <article className="home-media-card" key={post.id}><MediaImage media={post.featuredImage} className="home-card-image" fallbackLabel={`${post.title} article image`}/><div>{post.publishedAt ? <time>{new Intl.DateTimeFormat('en-PK', { dateStyle: 'medium' }).format(new Date(post.publishedAt))}</time> : null}<h3>{post.title}</h3><p>{post.excerpt}</p><a className="home-text-link" href={`/blog/${post.slug}`}>{homeLabels.blogLink}</a></div></article>)}</div></div></section>

    <section className="home-section"><div className="home-container home-faq-grid"><HomeHeading eyebrow={faqCopy.eyebrow} title={faqCopy.heading}/><div className="faq-list">{faqs.map((item, index) => <details key={item.question} open={index === 0}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></div></section>

    <section className="home-conversion" id="contact"><div className="home-container conversion-grid"><div><p className="home-eyebrow">{contactCopy.eyebrow}</p><h2>{contactCopy.useExisting ? homepage.contactCTA.heading || contactCopy.heading : contactCopy.heading}</h2><p>{contactCopy.useExisting ? homepage.contactCTA.text || contactCopy.intro : contactCopy.intro}</p><div className="conversion-details"><span>{clinicAddress}</span><span>{shortHours}</span></div><div className="home-actions"><WhatsAppLink number={waNumber} message={waMessage} placement="final-cta">{contactCopy.whatsappLabel}</WhatsAppLink><TrackedLink href={`tel:${clinicPhone}`} event="phone_call_click" placement="final-cta" className="home-button home-button-call"><PhoneIcon/>{contactCopy.callLabel}</TrackedLink></div></div><iframe title="Care and Cure clinic location" className="home-map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(clinicAddress)}&output=embed`}/></div></section>

    <Footer site={data.site} contact={{ ...data.contact, phone: clinicPhone, address: clinicAddress }} social={data.social} timings={footerTimings} copy={footerCopy}/><WhatsAppButton settings={{ ...whatsapp, number: waNumber, prefilledMessage: waMessage }}/><div className="mobile-contact-bar"><WhatsAppLink number={waNumber} message={waMessage} placement="mobile-sticky">{homeLabels.mobileWhatsapp}</WhatsAppLink><TrackedLink href={`tel:${clinicPhone}`} event="phone_call_click" placement="mobile-sticky" className="home-button home-button-call"><PhoneIcon/>{homeLabels.mobileCall}</TrackedLink></div>
  </main>
}
