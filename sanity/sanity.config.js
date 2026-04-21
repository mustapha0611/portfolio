import {defineConfig} from 'sanity'
import {schemaTypes} from './schemas'

export default defineConfig({
  projectId: 'your-project-id', // Replace with your actual project ID
  dataset: 'production', // Replace with your dataset name
  title: 'Portfolio Studio',
  schema: {
    types: schemaTypes,
  },
})
