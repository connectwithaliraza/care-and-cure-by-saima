import { updateAddress, clinicTitle, clinicDescription, publicLink } from '@/lib/clinic'
import { getPayload } from 'payload'
import { cache } from 'react'

import config from '@payload-config'

export const getHomepageData = cache(async () => {
  const payload = await getPayload({ config })

  const [site, contact, social, timings, whatsapp, homepage, seo, slides, videos, testimonials, posts, medicalKits, faqs, gallery] =
    await Promise.all([
      payload.findGlobal({ slug: 'site-settings' }),
      payload.findGlobal({ slug: 'contact-information' }),
      payload.findGlobal({ slug: 'social-media' }),
      payload.findGlobal({ slug: 'clinic-timings' }),
      payload.findGlobal({ slug: 'whatsapp-settings' }),
      payload.findGlobal({ slug: 'homepage-settings', depth: 1 }),
      payload.findGlobal({ slug: 'seo-defaults', depth: 1 }),
      payload.find({ collection: 'hero-slides', where: { active: { equals: true } }, sort: 'order', limit: 10, depth: 1 }),
      payload.find({ collection: 'videos', where: { featured: { equals: true } }, sort: '-publishedAt', limit: 4, depth: 1 }),
      payload.find({
        collection: 'testimonials',
        where: { and: [{ featured: { equals: true } }, { approvedForHomepage: { equals: true } }] },
        sort: '-createdAt',
        limit: 6,
      }),
      payload.find({ collection: 'blog-posts', where: { _status: { equals: 'published' } }, sort: '-publishedAt', limit: 3, depth: 1 }),
      payload.find({ collection: 'medical-kits', where: { and: [{ active: { equals: true } }, { _status: { equals: 'published' } }] }, sort: 'order', limit: 6, depth: 0 }),
      payload.find({ collection: 'faqs', where: { active: { equals: true } }, sort: 'order', limit: 10 }),
      payload.find({ collection: 'gallery', where: { active: { equals: true } }, sort: 'order', limit: 50, depth: 1 }),
    ])

  return {
    site,
    contact: { ...contact, address: updateAddress(contact.address) },
    social,
    timings,
    whatsapp,
    homepage,
    seo: {
      ...seo,
      metaTitle: seo.metaTitle === 'Care and Cure | Dr. Saima Absar' ? clinicTitle : seo.metaTitle,
      metaDescription: seo.metaDescription === 'Care and Cure is a homeopathic clinic led by Dr. Saima Absar in Johar Town, Lahore.' ? clinicDescription : seo.metaDescription,
    },
    slides: slides.docs,
    videos: videos.docs.filter(video => publicLink(video.url)),
    testimonials: testimonials.docs,
    posts: posts.docs,
    medicalKits: medicalKits.docs,
    faqs: faqs.docs,
    gallery: gallery.docs,
  }
})
