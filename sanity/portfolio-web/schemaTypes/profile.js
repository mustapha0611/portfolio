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
      name: 'shortName',
      title: 'Short Name',
      type: 'string',
      description: 'Casual name used in the hero intro, e.g. "Mustapha".'
    },
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'heroHeadline',
      title: 'Hero Headline',
      type: 'string',
      description: 'Main hero headline, e.g. "I build things for the web and explore what\'s possible with AI."'
    },
    {
      name: 'tagline',
      title: 'Hero Tagline',
      type: 'string',
      description: 'Legacy second line of the hero headline.'
    },
    {
      name: 'heroBlurb',
      title: 'Hero Blurb',
      type: 'text',
      description: 'Legacy short introduction shown under the hero headline.'
    },
    {
      name: 'heroIntro',
      title: 'Hero Intro',
      type: 'text',
      description: 'Sentence that follows "I\'m <Short Name>, ..." in the hero.'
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
      description: 'Compact role label, e.g. "Frontend, Fullstack, AI".'
    },
    {
      name: 'focus',
      title: 'Focus Label',
      type: 'string',
      description: 'Shown as FOCUS in the hero spec card, e.g. "Web Apps & Applied AI".'
    },
    {
      name: 'creator',
      title: 'Creator Focus',
      type: 'string'
    },
    {
      name: 'creatorUrl',
      title: 'Creator Link',
      type: 'url',
      description: 'TikTok (or other) profile linked from the hero CREATOR row.'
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
      name: 'resumeUrl',
      title: 'Resume URL',
      type: 'url',
      description: 'Link to your resume PDF. Defaults to /resume.pdf in the public folder when empty.'
    },
    {
      name: 'socials',
      title: 'Social Links',
      type: 'object',
      fields: [
        { name: 'github', title: 'GitHub', type: 'url' },
        { name: 'linkedin', title: 'LinkedIn', type: 'url' },
        { name: 'twitter', title: 'Twitter', type: 'url' },
        { name: 'tiktok', title: 'TikTok', type: 'url' },
        { name: 'instagram', title: 'Instagram', type: 'url' }
      ]
    }
  ]
}
