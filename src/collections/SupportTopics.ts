import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'
import { seoFields } from '@/fields/seoFields'
import { createEditorialFields } from '@/fields/editorialFields'
import { createSlugRedirectHook } from '@/lib/redirects'

export const SupportTopics: CollectionConfig = {
  slug: 'support-topics',
  labels: { singular: 'Support Topic', plural: 'Support Topics' },
  admin: { group: 'Content', useAsTitle: 'title', defaultColumns: ['title', 'slug', '_status'] },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  versions: { drafts: true },
  hooks: { afterChange: [createSlugRedirectHook('/support')] },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 80 },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'eyebrow', type: 'text', defaultValue: 'Developmental and behavioral support', maxLength: 60 },
    { name: 'summary', type: 'textarea', required: true, maxLength: 240 },
    { name: 'overview', type: 'textarea', required: true, maxLength: 1200 },
    {
      name: 'discussionPoints',
      label: 'What may be discussed',
      type: 'array',
      dbName: 'support_discussion_points',
      minRows: 2,
      maxRows: 8,
      fields: [{ name: 'point', type: 'text', required: true, maxLength: 160 }],
    },
    { name: 'whenToSeekCare', label: 'When to seek qualified medical care', type: 'textarea', required: true, maxLength: 700 },
    { name: 'featuredImage', type: 'upload', relationTo: 'media' },
    { name: 'order', type: 'number', defaultValue: 0, index: true },
    {
      type: 'collapsible',
      label: 'Support Page Sections',
      fields: [
        { name: 'overviewHeading', label: 'Understanding heading', type: 'text' },
        { name: 'assessmentHeading', label: 'Assessment heading', type: 'text' },
        { name: 'signsHeading', label: 'Signs heading', type: 'text' },
        { name: 'signsNote', label: 'Signs note', type: 'textarea' },
        { name: 'stepsHeading', label: 'Support steps heading', type: 'text' },
        { name: 'activitiesHeading', label: 'Activities heading', type: 'text' },
        { name: 'activitiesIntro', label: 'Activities introduction', type: 'textarea' },
        { name: 'homeHeading', label: 'At-home support heading', type: 'text' },
        { name: 'homeIntro', label: 'At-home support introduction', type: 'textarea' },
        { name: 'careHeading', label: 'Responsible care heading', type: 'text' },
        { name: 'careIntro', label: 'Responsible care introduction', type: 'textarea' },
        { name: 'careListHeading', label: 'Care limitations heading', type: 'text' },
        { name: 'careLimitations', label: 'Care limitations (one per line)', type: 'textarea' },
        { name: 'ctaHeading', label: 'Booking heading', type: 'text' },
        { name: 'ctaText', label: 'Booking description', type: 'textarea' },
        { name: 'whatsappLabel', label: 'WhatsApp label', type: 'text' },
        { name: 'callLabel', label: 'Call label', type: 'text' },
        {
          name: 'signs', label: 'Signs and concerns', type: 'array', dbName: 'support_sign_cards', maxRows: 12,
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'description', type: 'textarea' },
          ],
        },
        {
          name: 'supportSteps', label: 'Support steps', type: 'array', dbName: 'support_step_cards', maxRows: 12,
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'description', type: 'textarea' },
          ],
        },
        {
          name: 'activities', label: 'Activity cards', type: 'array', dbName: 'support_activity_cards', maxRows: 12,
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'description', type: 'textarea' },
            { name: 'image', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          name: 'homeTips', label: 'At-home tips', type: 'array', dbName: 'support_home_tips', maxRows: 12,
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'description', type: 'textarea' },
          ],
        },
        { name: 'homeImage', label: 'At-home support image', type: 'upload', relationTo: 'media' },
      ],
    },
    createEditorialFields('support_references'),
    seoFields,
  ],
}
