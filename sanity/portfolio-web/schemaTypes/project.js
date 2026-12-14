export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      description:
        'Used for the case-study URL: /projects/<slug>. Leave empty to derive it from the title.',
      options: {
        source: 'title',
        maxLength: 96
      }
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: Rule => Rule.required()
    },
    {
      name: 'role',
      title: 'Role',
      type: 'string',
      description: 'What you owned on the project, e.g. "Frontend architecture & RxJS state".'
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Vue', value: 'Vue' },
          { title: 'Angular', value: 'Angular' }
        ]
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'indexLabel',
      title: 'Index Label',
      type: 'string',
      description: 'Optional eyebrow shown on the card, e.g. "01 / ENTERPRISE".'
    },
    {
      name: 'architecture',
      title: 'Architecture',
      type: 'text',
      description: 'Shown in the expandable "Project details" panel.'
    },
    {
      name: 'focus',
      title: 'Focus',
      type: 'text',
      description: 'Shown in the expandable "Project details" panel.'
    },
    {
      name: 'outcome',
      title: 'Outcome',
      type: 'text',
      description: 'Result or impact. Shown instead of Focus when present.'
    },
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'skill' }] }]
    },
    {
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: {
        hotspot: true
      }
    },
    {
      name: 'link',
      title: 'Live Link',
      type: 'url'
    },
    {
      name: 'github',
      title: 'GitHub Link',
      type: 'url'
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number'
    }
  ]
}
