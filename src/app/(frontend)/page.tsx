import type { Metadata } from 'next'
import { Award, CircleCheck } from 'lucide-react'

import { Footer } from '@/components/home/Footer'
import { Header } from '@/components/home/Header'
import { AboutImageSlider } from '@/components/home/AboutImageSlider'
import { ClinicPhotoGallery } from '@/components/home/ClinicPhotoGallery'
import { MediaImage } from '@/components/home/MediaImage'
import { WhatsAppButton } from '@/components/home/WhatsAppButton'
import { PhoneIcon, TrackedLink, WhatsAppLink } from '@/components/home/WhatsAppLink'
import { getHomepageData } from '@/lib/getHomepageData'
import { getAbsoluteMediaURL } from '@/lib/media'
import type { Media } from '@/payload-types'

export const dynamic = 'force-dynamic'

const clinicPhone = '+923224853915'
const clinicAddress = '47 J2 Block, Johar Town, Lahore, near Expo Center Gate 2'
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
  const waNumber = clinicPhone
  const waMessage = defaultMessage
  const doctorImage = approvedOriginalMedia(homepage.about?.image)
  const aboutGallery = data.gallery.filter(
    (item) => ['award', 'awards'].includes(galleryCategory(item.category) || '') && approvedOriginalMedia(item.image),
  )
  const clinicGallery = data.gallery
    .filter((item) => galleryCategory(item.category) === 'clinic' && approvedOriginalMedia(item.image))
    .slice(0, 3)
  const mapsURL = data.contact.mapURL || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinicAddress)}`
  const concerns = homepage.developmentalSupport?.concerns || []
  const services: [IconName, string, string][] = [
    ['heart', 'Autism-related concerns', 'A complementary, family-centred consultation for concerns related to behaviour, sleep and daily routines.'],
    ['focus', 'ADHD-related concerns', 'Discuss attention, restlessness, sleep and day-to-day wellbeing alongside appropriate professional care.'],
    ['growth', 'Child growth concerns', 'A careful consultation about appetite, height, weight and general childhood wellbeing.'],
    ['women', 'PCOS and menstrual health', 'Private consultations for menstrual concerns, PCOS-related symptoms and everyday women’s health.'],
    ['family', 'Fertility concerns', 'A confidential complementary consultation that does not replace fertility assessment or specialist care.'],
  ]
  const consultationAreas = [
    'Autism & ADHD concerns',
    'Speech & child development',
    "Women's health & PCOS",
    'Hormonal & fertility concerns',
    'Digestive & skin concerns',
    'Behavioural & learning difficulties',
  ]
  const faqFallback = [
    ['Where is the clinic located?', `The clinic is located at ${clinicAddress}.`],
    ['Are online consultations available?', 'Yes. Online video consultations are available for patients in Pakistan and abroad, subject to availability.'],
    ['What are the consultation fees?', 'Please message the clinic on WhatsApp for current consultation fees and availability.'],
    ['Do I need to book before visiting?', 'Please confirm availability on WhatsApp before visiting so the clinic can guide you about the best time.'],
    ['Can homeopathy cure autism?', 'No. Autism is not an illness to be cured. Homeopathy should not replace evidence-based developmental, behavioural, educational or medical support.'],
  ]
  const faqs = faqFallback.map(([question, answer]) => ({ question, answer }))
  const approvedVideos = data.videos.filter((video) => approvedOriginalMedia(video.thumbnail))
  const footerTimings = { ...data.timings, schedule: [{ days: 'Monday – Saturday', hours: '11:00 AM – 9:00 PM', closed: false }], appointmentNote: 'Please confirm availability on WhatsApp before visiting.' }
  const clinicJsonLd = {
    '@context': 'https://schema.org', '@type': 'MedicalClinic', name: data.site.siteName,
    url: `https://${data.site.domain}`, telephone: clinicPhone, email: data.contact.email,
    address: { '@type': 'PostalAddress', streetAddress: '47 J2 Block, near Expo Center Gate 2', addressLocality: 'Johar Town, Lahore', addressCountry: 'PK' },
    openingHours: 'Mo-Sa 11:00-21:00', founder: { '@type': 'Person', name: data.site.doctorName },
    medicalSpecialty: 'Complementary and Alternative Medicine',
  }

  return <main id="top" className="premium-home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd).replace(/</g, '\\u003c') }} />
    <Header site={data.site} contact={data.contact} medicalKits={data.medicalKits} whatsappNumber={waNumber} whatsappMessage={waMessage} />

    <section className="home-hero"><div className="home-container home-hero-grid">
      <div className="home-hero-copy"><p className="home-eyebrow">Care and Cure by Dr. Saima Absar</p><h1>Homeopathic Doctor in Johar Town, Lahore</h1><p>Consult Dr. Saima Absar for considerate, private complementary homeopathic consultations—available online and at the Johar Town clinic.</p><div className="home-actions"><WhatsAppLink number={waNumber} message={waMessage} placement="hero">Chat on WhatsApp</WhatsAppLink><TrackedLink href={`tel:${clinicPhone}`} event="phone_call_click" placement="hero" className="home-button home-button-call"><PhoneIcon/>Call Clinic</TrackedLink></div><p className="home-support-note">For emergencies, contact an appropriate emergency medical service. Homeopathy does not replace necessary medical care.</p></div>
      <div className="home-hero-media"><MediaImage media={doctorImage} priority className="home-hero-image" fallbackLabel="Original photograph of Dr. Saima Absar required"/><div className="doctor-overlay"><strong>Dr. Saima Absar</strong><span>5+ years of experience</span></div></div>
    </div></section>

    <section className="trust-strip" aria-label="Clinic information"><div className="home-container trust-grid"><div><LineIcon name="person"/><span><strong>5+ years</strong> of experience</span></div><div><LineIcon name="video"/><span>Online and physical consultations</span></div><div><LineIcon name="heart"/><span>Private consultations</span></div><div><LineIcon name="pin"/><span>Johar Town, Lahore</span></div></div></section>

    <section className="home-section home-about-section" id="about">
      <div className="home-container home-about-grid">
        <AboutImageSlider items={aboutGallery} />
        <div className="home-about-content">
          <header className="home-about-header">
            <p className="home-about-label">Meet your consultant</p>
            <h2>Meet Dr. Saima Absar</h2>
            <p className="home-about-subtitle">Homeopathic Doctor in Johar Town, Lahore</p>
          </header>

          <p className="home-about-intro">
            With over 5 years of experience, Dr. Saima Absar offers personalised homeopathic consultations for children, women and adults at Care &amp; Cure Homeopathic Clinic in Johar Town, Lahore.
          </p>

          <div className="home-about-areas">
            <h3>Areas of Consultation</h3>
            <ul>
              {consultationAreas.map((area) => (
                <li key={area}><CircleCheck aria-hidden="true" size={18} strokeWidth={1.9} /><span>{area}</span></li>
              ))}
            </ul>
          </div>

          <aside className="home-award-card" aria-label="Professional award recognition">
            <Award aria-hidden="true" size={28} strokeWidth={1.8} />
            <div><h3>Iconic Women CEO Award</h3><p>Professional recognition</p></div>
          </aside>

          <p className="home-about-closing">
            Offering private, individualised consultations in Lahore and online worldwide, designed to complement appropriate medical and evidence-based care.
          </p>
        </div>
      </div>
    </section>

    <section className="home-section home-section-tint" id="treatments"><div className="home-container"><HomeHeading eyebrow="Consultation areas" title="How we may support you" text="Discuss your concerns in a private consultation. No treatment or cure outcome is guaranteed."/><div className="service-grid">{services.map(([icon, title, description]) => <article className="service-card" key={title}><span className="home-icon-box"><LineIcon name={icon}/></span><h3>{title}</h3><p>{description}</p></article>)}<article className="service-card service-card-cta"><span className="home-icon-box"><LineIcon name="help"/></span><h3>Not sure where to start?</h3><p>Tell the clinic what you would like guidance about and ask which consultation may be appropriate.</p><WhatsAppLink number={waNumber} message={waMessage} placement="service-unsure" className="home-button home-button-whatsapp">Ask the clinic</WhatsAppLink></article></div></div></section>

    <section className="home-section"><div className="home-container"><HomeHeading eyebrow="Choose what works for you" title="Consultation options"/><div className="consult-card-grid"><article className="consult-card"><span className="home-icon-box"><LineIcon name="video"/></span><h3>Online Video Consultation</h3><p>Speak with Dr. Saima from home. Available for patients across Pakistan and internationally, subject to availability.</p><ul><li>Private video consultation</li><li>Confirmed time on WhatsApp</li><li>No registration form required</li></ul><WhatsAppLink number={waNumber} message={`${waMessage} I am interested in an online video consultation.`} placement="consultation-online">Ask about online consultation</WhatsAppLink></article><article className="consult-card"><span className="home-icon-box"><LineIcon name="clinic"/></span><h3>Physical Clinic Visit</h3><p>Visit the clinic at 47 J2 Block, Johar Town, near Expo Center Gate 2 after confirming availability.</p><ul><li>Private in-person consultation</li><li>Monday–Saturday, 11 AM–9 PM</li><li>Easy WhatsApp confirmation</li></ul><WhatsAppLink number={waNumber} message={`${waMessage} I am interested in a physical clinic visit.`} placement="consultation-clinic">Ask about a clinic visit</WhatsAppLink></article></div></div></section>

    <section className="home-section home-section-tint"><div className="home-container"><HomeHeading eyebrow="Simple process" title="How to arrange a consultation"/><div className="steps-grid"><article><LineIcon name="message"/><span>1</span><h3>Message us on WhatsApp</h3><p>Ask about fees, availability and the consultation format.</p></article><article><LineIcon name="calendar"/><span>2</span><h3>Confirm availability</h3><p>The clinic will guide you to a suitable available time.</p></article><article><LineIcon name="person"/><span>3</span><h3>Meet Dr. Saima</h3><p>Join online or visit the Johar Town clinic.</p></article></div></div></section>

    {concerns.length ? <section className="home-section home-compact-section"><div className="home-container"><HomeHeading title="Other concerns you may discuss"/><div className="concern-tags">{concerns.map((item) => item.url ? <a href={item.url} key={item.id || item.concern}>{item.concern}</a> : <span key={item.id || item.concern}>{item.concern}</span>)}</div></div></section> : null}

    <section className="home-section home-clinic-section">
      <div className="home-container">
        <HomeHeading eyebrow="Visit the clinic" title="Visit Care and Cure in Johar Town" />
        <ClinicPhotoGallery
          items={clinicGallery}
          address={clinicAddress}
          hours="Monday to Saturday, 11 AM to 9 PM"
          directionsURL={mapsURL}
          whatsappNumber={waNumber}
          whatsappMessage={`${waMessage} I would like to book a clinic visit.`}
        />
        {!clinicGallery.length ? <p className="clinic-gallery-empty">Add active, original clinic photographs in the Gallery section of the CMS.</p> : null}
      </div>
    </section>

    <section className="home-section home-section-tint" id="videos"><div className="home-container"><HomeHeading eyebrow="From Dr. Saima" title={homepage.videosHeading || 'Helpful videos'}/><div className="home-card-grid video-grid">{approvedVideos.length ? approvedVideos.map((video) => <a className="home-media-card" href={video.url} target="_blank" rel="noreferrer" key={video.id}><div className="video-thumb"><MediaImage media={video.thumbnail} className="home-card-image" fallbackLabel={`${video.title} video thumbnail`}/><span aria-hidden="true">▶</span></div><div><small>{video.platform}</small><h3>{video.title}</h3>{video.description ? <p>{video.description}</p> : null}</div></a>) : <p className="home-empty">Four original Dr. Saima video thumbnails are required in the CMS. Demo thumbnails are intentionally not displayed.</p>}</div></div></section>

    <section className="home-section"><div className="home-container"><HomeHeading eyebrow="Patient feedback" title="Experiences shared with the clinic" text="Only authentic, consented and source-verifiable reviews should be published."/><div className="reviews-placeholder"><strong>Verified Google reviews</strong><p>Connect or add verified Google review sources in the CMS before publishing patient quotes or names.</p>{data.contact.mapURL ? <a className="home-text-link" href={data.contact.mapURL} target="_blank" rel="noreferrer">View the clinic on Google Maps</a> : null}</div></div></section>

    <section className="home-section home-section-tint" id="blog"><div className="home-container"><HomeHeading eyebrow="Health information" title={homepage.blogHeading || 'Recent articles'}/><div className="home-card-grid article-grid">{data.posts.map((post) => <article className="home-media-card" key={post.id}><MediaImage media={post.featuredImage} className="home-card-image" fallbackLabel={`${post.title} article image`}/><div>{post.publishedAt ? <time>{new Intl.DateTimeFormat('en-PK', { dateStyle: 'medium' }).format(new Date(post.publishedAt))}</time> : null}<h3>{post.title}</h3><p>{post.excerpt}</p><a className="home-text-link" href={`/blog/${post.slug}`}>Read More</a></div></article>)}</div></div></section>

    <section className="home-section"><div className="home-container home-faq-grid"><HomeHeading eyebrow="Common questions" title="Before you contact the clinic"/><div className="faq-list">{faqs.map((item, index) => <details key={item.question} open={index === 0}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></div></section>

    <section className="home-conversion" id="contact"><div className="home-container conversion-grid"><div><p className="home-eyebrow">Contact Care and Cure</p><h2>Ready to discuss your health concerns?</h2><p>Ask about consultation fees and availability. You can review your message before sending it through WhatsApp.</p><div className="conversion-details"><span>{clinicAddress}</span><span>Monday–Saturday, 11 AM–9 PM</span></div><div className="home-actions"><WhatsAppLink number={waNumber} message={waMessage} placement="final-cta">Chat on WhatsApp</WhatsAppLink><TrackedLink href={`tel:${clinicPhone}`} event="phone_call_click" placement="final-cta" className="home-button home-button-call"><PhoneIcon/>Call Clinic</TrackedLink></div></div><iframe title="Care and Cure clinic location" className="home-map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(clinicAddress)}&output=embed`}/></div></section>

    <Footer site={data.site} contact={{ ...data.contact, phone: clinicPhone, address: clinicAddress }} social={data.social} timings={footerTimings}/><WhatsAppButton settings={{ ...whatsapp, number: waNumber, prefilledMessage: waMessage }}/><div className="mobile-contact-bar"><WhatsAppLink number={waNumber} message={waMessage} placement="mobile-sticky">WhatsApp</WhatsAppLink><TrackedLink href={`tel:${clinicPhone}`} event="phone_call_click" placement="mobile-sticky" className="home-button home-button-call"><PhoneIcon/>Call Now</TrackedLink></div>
  </main>
}
