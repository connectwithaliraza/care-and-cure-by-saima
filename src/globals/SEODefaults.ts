import { clinicTitle, clinicDescription } from '@/lib/clinic'
import type { GlobalConfig } from 'payload'

import { publicGlobalAccess } from '@/access/publicReadAuthenticatedWrite'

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
  ],
}
