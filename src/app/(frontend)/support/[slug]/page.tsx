import './support.css'

import { Activity, Check, CircleHelp, MessageCircle, Users } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { PageShell } from '@/components/site/PageShell'
import { MediaImage } from '@/components/home/MediaImage'
import { PhoneIcon, WhatsAppLink } from '@/components/home/WhatsAppLink'
import { EditorialTrust, getEditorialPersonName } from '@/components/site/EditorialTrust'
import { createMetadata } from '@/lib/seo'
import { getSiteData } from '@/lib/siteData'
import { getMediaURL } from '@/lib/media'
import { findActiveRedirect } from '@/lib/redirects'

type Props = { params: Promise<{ slug: string }> }
const concernIcons = [MessageCircle, Users, Activity, CircleHelp]

function Paragraphs({ text }: { text: string }) {
  return text.trim().split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)
}

async function getTopic(slug: string) {
  const payload = await getPayload({ config })
  const result = await payload.find({ collection: 'support-topics', where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] }, limit: 1, depth: 1 })
  return result.docs[0]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const [topic, data] = await Promise.all([getTopic(slug), getSiteData()])
  if (!topic) return {}
  return createMetadata(topic.seo, { title: `${topic.title} | ${data.site.siteName}`, description: topic.summary, path: `/support/${slug}`, domain: data.site.domain })
}

export default async function SupportTopicPage({ params }: Props) {
  const { slug } = await params
  const [topic, data] = await Promise.all([getTopic(slug), getSiteData()])
  if (!topic) {
    const payload = await getPayload({ config }); const storedRedirect = await findActiveRedirect(payload, `/support/${slug}`)
    if (storedRedirect?.redirectType === 'permanent') permanentRedirect(storedRedirect.toPath)
    if (storedRedirect) redirect(storedRedirect.toPath)
    notFound()
  }
  const url = `https://${data.site.domain}/support/${slug}`
  const authorName = getEditorialPersonName(topic.editorial?.author)
  const reviewerName = getEditorialPersonName(topic.editorial?.reviewer)
  const signs = topic.signs?.length
    ? topic.signs
    : (topic.discussionPoints ?? []).map(({ id, point }) => ({ id, title: point, description: null }))
  const homeImage = getMediaURL(topic.homeImage)
  const careLimitations = topic.careLimitations?.split(/\r?\n/).map((line) => line.trim()).filter(Boolean) ?? []
  const jsonLd = { '@context': 'https://schema.org', '@type': 'MedicalWebPage', name: topic.title, description: topic.summary, url, dateModified: topic.editorial?.reviewDate || topic.updatedAt, about: { '@type': 'Thing', name: topic.title }, author: authorName ? { '@type': 'Person', name: authorName } : undefined, reviewedBy: reviewerName ? { '@type': 'Person', name: reviewerName } : undefined }
  return <PageShell {...data}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    <article className="content-page support-topic">
      <div className="container"><Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Support', href: '/#treatments' }, { label: topic.title }]} /></div>
      <header className="home-hero support-hero">
        <div className={`container home-hero-grid${getMediaURL(topic.featuredImage) ? '' : ' support-hero-text-only'}`}>
          <div className="home-hero-copy">
            {topic.eyebrow && <p className="home-eyebrow">{topic.eyebrow}</p>}
            <h1>{topic.title}</h1>
            <p>{topic.summary}</p>
          </div>
          {getMediaURL(topic.featuredImage) && (
            <MediaImage media={topic.featuredImage} className="home-hero-image support-hero-image" fallbackLabel={topic.title} priority />
          )}
        </div>
      </header>
      <section className="support-band">
        <div className="container">
          <h2>{topic.overviewHeading || 'Understanding this concern'}</h2>
          <div className="support-split">
            <div><Paragraphs text={topic.overview} /></div>
            <aside className="support-panel support-assessment">
              <h3>{topic.assessmentHeading || 'When to seek qualified care'}</h3>
              <Paragraphs text={topic.whenToSeekCare} />
            </aside>
          </div>
        </div>
      </section>

      {signs.length > 0 && <section className="support-band support-dark">
        <div className="container">
          <h2>{topic.signsHeading || (topic.signs?.length ? 'Signs and concerns' : 'What may be discussed')}</h2>
          <ul className="support-signs">
            {signs.map((item, index) => {
              const Icon = concernIcons[index % concernIcons.length]
              return <li key={item.id || index}>
                <span className="support-sign-icon"><Icon aria-hidden="true" /></span>
                <h3>{item.title}</h3>
                {item.description && <p>{item.description}</p>}
              </li>
            })}
          </ul>
          {topic.signsNote && <p className="support-signs-note">{topic.signsNote}</p>}
        </div>
      </section>}

      {Boolean(topic.supportSteps?.length) && <section className="support-band">
        <div className="container support-timeline">
          <h2>{topic.stepsHeading || 'How we support your child'}</h2>
          <ol>
            {topic.supportSteps?.map((step, index) => (
              <li key={step.id || index}>
                <span className="support-step-number" aria-hidden="true">{index + 1}</span>
                <div className="support-panel support-assessment">
                  <h3>{step.title}</h3>
                  {step.description && <p>{step.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>}

      {Boolean(topic.activities?.length) && <section className="support-band support-tint">
        <div className="container">
          <h2>{topic.activitiesHeading || 'Activities to explore'}</h2>
          {topic.activitiesIntro && <Paragraphs text={topic.activitiesIntro} />}
          <div className="support-activities">
            {topic.activities?.map((activity, index) => <article className="home-media-card" key={activity.id || index}>
              {getMediaURL(activity.image) && <MediaImage media={activity.image} className="support-activity-image" fallbackLabel={activity.title} />}
              <div><h3>{activity.title}</h3>{activity.description && <p>{activity.description}</p>}</div>
            </article>)}
          </div>
        </div>
      </section>}

      {(Boolean(topic.homeTips?.length) || topic.homeIntro || homeImage) && <section className="support-band support-home">
        <div className={`container${topic.homeTips?.length ? ' support-split' : ''}`}>
          <div>
            <h2>{topic.homeHeading || 'Helping your child at home'}</h2>
            {topic.homeIntro && <Paragraphs text={topic.homeIntro} />}
            {homeImage && <MediaImage media={topic.homeImage} className="support-home-image" fallbackLabel={topic.homeHeading || 'At-home support'} />}
          </div>
          {Boolean(topic.homeTips?.length) && <ul className="support-panel support-checklist">
            {topic.homeTips?.map((tip, index) => <li key={tip.id || index}>
              <span><Check size={20} aria-hidden="true" /></span>
              <div><h3>{tip.title}</h3>{tip.description && <p>{tip.description}</p>}</div>
            </li>)}
          </ul>}
        </div>
      </section>}

      <section className="support-band">
        <div className="container support-care">
          <h2>{topic.careHeading || 'Responsible care'}</h2>
          {topic.careIntro && <Paragraphs text={topic.careIntro} />}
          <div className="support-panel support-care-note">
            <h3>{topic.careListHeading || 'What complementary care does not replace'}</h3>
            {careLimitations.length ? <ul>{careLimitations.map((item, index) => <li key={index}>{item}</li>)}</ul> :
              <p>Complementary consultation does not replace assessment or treatment from qualified medical, developmental, speech, occupational, behavioural or educational professionals.</p>}
          </div>
          <div className="support-panel support-dark support-booking">
            <h2>{topic.ctaHeading || 'Discuss your concerns'}</h2>
            <p>{topic.ctaText || 'Choose a video consultation or a physical clinic visit in Lahore.'}</p>
            <div className="home-actions">
              {data.whatsapp.enabled && <WhatsAppLink number={data.whatsapp.number} message={data.whatsapp.prefilledMessage || ''} placement="support-topic">
                {topic.whatsappLabel || 'Chat on WhatsApp'}
              </WhatsAppLink>}
              <a className="home-button home-button-light" href={`tel:${data.contact.phone.replace(/[^\d+]/g, '')}`}>
                <PhoneIcon />{topic.callLabel || 'Call Clinic'}
              </a>
            </div>
          </div>
        </div>
      </section>
      <EditorialTrust editorial={topic.editorial} />
    </article>
  </PageShell>
}
