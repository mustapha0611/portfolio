export default {
  name: 'skill',
  title: 'Skill',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Frameworks & Runtime', value: 'frameworks' },
          { title: 'Languages & UI', value: 'languages' },
          { title: 'Data, Security & Infra', value: 'infra' }
        ]
      }
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number'
    }
  ]
}
