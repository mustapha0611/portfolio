export default {
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    {
      name: 'role',
      title: 'Role',
      type: 'string',
      validation: (Rule) => Rule.required()
    },
    {
      name: 'company',
      title: 'Company',
      type: 'string'
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string'
    },
    {
      name: 'period',
      title: 'Period',
      type: 'string',
      description: 'Shown on the right, e.g. "AUG 2025 — PRESENT".'
    },
    {
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      of: [{ type: 'text' }],
      description: 'Bullet points shown under the role.'
    },
    {
      name: 'highlightsMobile',
      title: 'Highlights (Mobile)',
      type: 'array',
      of: [{ type: 'text' }],
      description: 'Shorter bullet points for small screens. Falls back to Highlights when empty.'
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number'
    }
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }]
    }
  ]
}
