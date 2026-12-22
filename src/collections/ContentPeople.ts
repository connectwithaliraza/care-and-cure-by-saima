import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'

export const ContentPeople: CollectionConfig = {
  slug: 'content-people',
  labels: { singular: 'Content Person', plural: 'Content People' },
  admin: {
    group: 'SEO & Editorial',
    useAsTitle: 'fullName',
    defaultColumns: ['fullName', 'professionalRole', 'active'],
  },
  access: {
    read: () => true,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    { name: 'fullName', type: 'text', required: true, maxLength: 100 },
    { name: 'slug', type: 'text', required: true, unique: true, index: true, maxLength: 100 },
    { name: 'professionalRole', type: 'text', required: true, maxLength: 120 },
    { name: 'qualifications', type: 'textarea', maxLength: 800, admin: { description: 'Publish verified qualifications only.' } },
    { name: 'biography', type: 'textarea', maxLength: 1200 },
    { name: 'profileImage', type: 'upload', relationTo: 'media' },
    { name: 'profilePageEnabled', type: 'checkbox', defaultValue: false },
    { name: 'active', type: 'checkbox', required: true, defaultValue: true, index: true },
  ],
}
