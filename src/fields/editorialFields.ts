import type { Field } from 'payload'

export function createEditorialFields(referencesTable: string): Field {
  return {
    name: 'editorial',
    label: 'Editorial Trust',
    type: 'group',
    fields: [
      {
        name: 'author',
        type: 'relationship',
        relationTo: 'content-people',
        admin: { description: 'The person who wrote or owns this content.' },
      },
      {
        name: 'reviewer',
        label: 'Medical reviewer',
        type: 'relationship',
        relationTo: 'content-people',
        admin: { description: 'Only select someone who genuinely reviewed and approved the content.' },
      },
      {
        name: 'reviewDate',
        label: 'Medical review date',
        type: 'date',
        admin: {
          description: 'Update only after a genuine medical or professional review.',
          date: { pickerAppearance: 'dayOnly', displayFormat: 'dd MMM yyyy' },
        },
      },
      {
        name: 'references',
        label: 'Sources and references',
        type: 'array',
        dbName: referencesTable,
        maxRows: 30,
        fields: [
          { name: 'sourceTitle', label: 'Source title', type: 'text', required: true, maxLength: 220 },
          { name: 'publisher', type: 'text', required: true, maxLength: 140 },
          { name: 'sourceURL', label: 'Source URL', type: 'text', required: true },
          { name: 'publicationDate', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
          { name: 'accessedDate', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
        ],
      },
    ],
  }
}
