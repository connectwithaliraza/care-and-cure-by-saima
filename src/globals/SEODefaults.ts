import { clinicTitle, clinicDescription } from '@/lib/clinic'
import type { GlobalConfig } from 'payload'

import { publicGlobalAccess } from '@/access/publicReadAuthenticatedWrite'
import { createSEOFields } from '@/fields/seoFields'

export const SEODefaults: GlobalConfig = {
  slug: 'seo-defaults',
  label: 'SEO Defaults',
  admin: { group: 'Settings' },
  access: publicGlobalAccess,
  fields: [
    { name: 'metaTitle', type: 'text', required: true, defaultValue: clinicTitle },
    {
      name: 'metaDescription',
      type: 'textarea',
      required: true,
      maxLength: 160,
      defaultValue: clinicDescription,
    },
    { name: 'shareImage', type: 'upload', relationTo: 'media' },
    { name: 'noIndex', type: 'checkbox', defaultValue: false },
    { name: 'homepageCanonicalURL', label: 'Homepage canonical URL', type: 'text', admin: { description: 'Leave empty to use the main website domain.' } },
    createSEOFields('blogListingSEO', 'Blog Listing SEO'),
    createSEOFields('medicalKitsListingSEO', 'Medical Kits Listing SEO'),
  ],
}
