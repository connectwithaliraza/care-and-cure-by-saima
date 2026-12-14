import { ClinicIcon } from '@/components/home/ClinicIcon'
import { instagramProfile, credentials, portrait } from '@/lib/clinic'
import type { Metadata } from 'next'

import { Footer } from '@/components/home/Footer'
import { ConsultationOptions } from '@/components/home/ConsultationOptions'
import { Header } from '@/components/home/Header'
import { HeroSlider } from '@/components/home/HeroSlider'
import { MediaImage } from '@/components/home/MediaImage'
import { SectionHeading } from '@/components/home/SectionHeading'
import { WhatsAppButton } from '@/components/home/WhatsAppButton'
import { GeneralInquiryForm } from '@/components/home/GeneralInquiryForm'
import { getHomepageData } from '@/lib/getHomepageData'
import { getAbsoluteMediaURL } from '@/lib/media'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { seo, site } = await getHomepageData()
  const origin = `https://${site.domain}`
  const shareImage = getAbsoluteMediaURL(seo.shareImage, origin)
  return {
    title: { absolute: seo.metaTitle },
    description: seo.metaDescription,
    metadataBase: new URL(origin),
    alternates: { canonical: origin },
    openGraph: {
      title: seo.metaTitle,
      description: seo.metaDescription,
      url: origin,
      type: 'website',
      images: shareImage ? [{ url: shareImage }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.metaTitle,
      description: seo.metaDescription,
      images: shareImage ? [shareImage] : undefined,
    },
    robots: seo.noIndex ? { index: false, follow: false } : undefined,
  }
}

export default async function HomePage() {
  const data = await getHomepageData()
  const { homepage, whatsapp } = data
  const clinicJsonLd = {
    sameAs: [instagramProfile(data.social.instagramURL)],
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: data.site.siteName,
    url: `https://${data.site.domain}`,
    telephone: data.contact.phone,
    email: data.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: data.contact.address.replace(/, Lahore, Pakistan$/i, ''),
      addressLocality: 'Lahore',
      addressCountry: 'PK',
    },
    founder: { '@type': 'Person', name: data.site.doctorName },
    medicalSpecialty: 'Complementary and Alternative Medicine',
  }

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd).replace(/</g, '\\u003c') }}
      />
      <Header site={data.site} contact={data.contact} medicalKits={data.medicalKits} />
      <HeroSlider
        slides={data.slides}
        contact={data.contact}
        timings={data.timings}
        doctor={data.site.doctorName}
      />

      <section className="section" id="about">
        <div className="container about-grid">
          {portrait(homepage.about?.image) ? (
            <MediaImage
              media={portrait(homepage.about?.image)}
              className="about-image"
              fallbackLabel="Dr. Saima Absar"
            />
          ) : (
            <img
              className="about-image"
              src="/demo-assets/treatment-consultation.png"
              alt="Consultation notes and homeopathic preparations"
              loading="lazy"
            />
          )}
          <div className="about-copy">
            <p className="eyebrow">About the doctor</p>
            <h2>{homepage.about?.heading}</h2>
            <p>
              {' '}
              {homepage.about?.text?.includes('Looking for a trusted homeopathic doctor')
                ? 'Dr. Saima Absar offers individual homeopathic consultations for children and adults. Bring your questions, previous reports and a list of current medicines. You can discuss your priorities and how complementary care fits alongside your existing medical care.'
                : homepage.about?.text}
            </p>
            <div className="qualification">{credentials(homepage.about?.qualifications)}</div>
            <div className="about-actions">
              {homepage.about?.ctaLabel && homepage.about.ctaLink ? (
                <a className="button" href={homepage.about.ctaLink}>
                  {homepage.about.ctaLabel}
                </a>
              ) : null}
              {homepage.about?.secondaryCTALabel && homepage.about.secondaryCTALink ? (
                <a className="button button-outline" href={homepage.about.secondaryCTALink}>
                  {homepage.about.secondaryCTALabel}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <ConsultationOptions
        phone={data.contact.phone}
        settings={homepage.consultationOptions}
        whatsappNumber={whatsapp.number}
        whatsappMessage={whatsapp.prefilledMessage}
        address={data.contact.address}
      />

      <section className="section developmental-section" id="treatments">
        <div className="container developmental-card">
          <div className="developmental-content">
            <p className="eyebrow">Family-centred support</p>
            <h2>{homepage.developmentalSupport?.heading}</h2>
            <p>{homepage.developmentalSupport?.text}</p>
            {homepage.developmentalSupport?.concerns?.length ? (
              <div className="developmental-concerns" aria-label="Concerns families may discuss">
                {homepage.developmentalSupport.concerns.map((item) =>
                  item.url ? (
                    <a href={item.url} key={item.id || item.concern}>
                      {item.concern}
                      <ClinicIcon name="arrow" />
                    </a>
                  ) : (
                    <span key={item.id || item.concern}>{item.concern}</span>
                  ),
                )}
              </div>
            ) : null}
          </div>
          {homepage.developmentalSupport?.ctaLabel && homepage.developmentalSupport.ctaLink ? (
            <a className="button button-light" href={homepage.developmentalSupport.ctaLink}>
              {homepage.developmentalSupport.ctaLabel}
            </a>
          ) : null}
        </div>
      </section>

      {data.videos.length > 0 && (
        <section className="section" id="videos">
          <div className="container">
            <SectionHeading eyebrow="Watch and learn" title={homepage.videosHeading} align="center" />
            <div className="card-grid three-grid">
              {data.videos.map((video) => (
                <a
                  className="card media-card"
                  href={video.url}
                  target="_blank"
                  rel="noreferrer"
                  key={video.id}
                >
                  <MediaImage
                    media={video.thumbnail}
                    className="card-image"
                    fallbackLabel={`${video.platform} video`}
                  />
                  <div className="card-body">
                    <span className="tag">{video.platform}</span>
                    <h3>{video.title}</h3>
                    {video.description ? <p>{video.description}</p> : null}
                    <span className="text-link">Watch video</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.testimonials.length > 0 && (
        <section className="section section-tint" id="testimonials">
          <div className="container">
            <SectionHeading eyebrow="Kind words" title={homepage.testimonialsHeading} align="center" />
            <div className="card-grid three-grid">
              {data.testimonials.map((item) => (
                <blockquote className="card quote-card" key={item.id}>
                  <div className="stars" role="img" aria-label={`${item.rating || 5} out of 5 stars`}>
                    {Array.from({ length: item.rating || 5 }, (_, i) => (
                      <i key={i} />
                    ))}
                  </div>
                  <p>“{item.testimonial}”</p>
                  <footer>
                    <strong>{item.patientName}</strong>
                    {item.location ? <span>{item.location}</span> : null}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.posts.length > 0 && (
        <section className="section" id="blog">
          <div className="container">
            <SectionHeading eyebrow="Health information" title={homepage.blogHeading} align="center" />
            <div className="card-grid three-grid">
              {data.posts.map((post) => (
                <a
                  className="card blog-card"
                  href={`/blog/${post.slug}`}
                  key={post.id}
                  aria-label={`Read ${post.title}`}
                >
                  <MediaImage
                    media={post.featuredImage}
                    className="card-image"
                    fallbackLabel="Article image"
                  />
                  <div className="card-body">
                    {post.publishedAt ? (
                      <time>
                        {new Intl.DateTimeFormat('en-PK', { dateStyle: 'medium' }).format(
                          new Date(post.publishedAt),
                        )}
                      </time>
                    ) : null}
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <span className="text-link">Read article</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section contact-section" id="contact">
        <div className="container contact-card">
          <div>
            <p className="eyebrow">Contact the clinic</p>
            <h2>{homepage.contactCTA?.heading}</h2>
            <p>{homepage.contactCTA?.text}</p>
            <p className="contact-address">{data.contact.address}</p>
          </div>
          <div className="contact-actions">
            <GeneralInquiryForm
              clinicWhatsApp={whatsapp.number}
              buttonLabel={whatsapp.buttonLabel}
              introMessage={whatsapp.prefilledMessage}
            />
            <a className="button button-outline" href={`tel:${data.contact.phone}`}>
              Call {data.contact.phone}
            </a>
          </div>
        </div>
      </section>

      <Footer site={data.site} contact={data.contact} social={data.social} timings={data.timings} />
      <WhatsAppButton settings={whatsapp} />
    </main>
  )
}
