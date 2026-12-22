import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  admin: {
    group: 'SEO & Editorial',
    useAsTitle: 'fromPath',
    defaultColumns: ['fromPath', 'toPath', 'redirectType', 'active'],
  },
  access: {
    read: () => true,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'fromPath',
      label: 'Old path',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      validate: (value: string | null | undefined) => value?.startsWith('/') || 'The old path must start with /.',
    },
    {
      name: 'toPath',
      label: 'Destination path',
      type: 'text',
      required: true,
      validate: (value: string | null | undefined) => value?.startsWith('/') || 'The destination path must start with /.',
    },
    {
      name: 'redirectType',
      type: 'select',
      required: true,
      defaultValue: 'permanent',
      options: [
        { label: 'Permanent (301/308)', value: 'permanent' },
        { label: 'Temporary (302/307)', value: 'temporary' },
      ],
    },
    { name: 'active', type: 'checkbox', required: true, defaultValue: true, index: true },
    { name: 'reason', type: 'text', maxLength: 240 },
  ],
}
