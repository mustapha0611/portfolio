export default {
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'tagline',
      title: 'Hero Tagline',
      type: 'string',
      description: 'Second line of the hero headline, e.g. "shipping fast, structured web products."'
    },
    {
      name: 'heroBlurb',
      title: 'Hero Blurb',
      type: 'text',
      description: 'Short introduction shown under the hero headline.'
    },
    {
      name: 'bio',
      title: 'Bio',
      type: 'text',
      description: 'Use a blank line between paragraphs for the About section.'
    },
    {
      name: 'email',
      title: 'Email',
      type: 'string'
    },
    {
      name: 'roles',
      title: 'Roles',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Rotating hero roles, e.g. Frontend Engineer, Tech Creator, AI Engineer.'
    },
    {
      name: 'rolesLabel',
      title: 'Roles Label',
      type: 'string',
      description: 'Compact label shown in the profile card, e.g. "Frontend, Fullstack, AI".'
    },
    {
      name: 'creator',
      title: 'Creator Focus',
      type: 'string'
    },
    {
      name: 'degree',
      title: 'Degree',
      type: 'string'
    },
    {
      name: 'year',
      title: 'Profile Year',
      type: 'string'
    },
    {
      name: 'contactBlurb',
      title: 'Contact Blurb',
      type: 'text'
    },
    {
      name: 'socials',
      title: 'Social Links',
      type: 'object',
      fields: [
        { name: 'github', title: 'GitHub', type: 'url' },
        { name: 'linkedin', title: 'LinkedIn', type: 'url' },
        { name: 'twitter', title: 'Twitter', type: 'url' }
      ]
    }
  ]
}
