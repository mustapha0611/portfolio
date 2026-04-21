# Vue + Sanity Portfolio

A cyberpunk-themed developer portfolio built with Vue 3 and Sanity.io.

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Sanity
Copy `.env.example` to `.env` and add your Sanity project credentials:
```bash
VITE_SANITY_PROJECT_ID=your-project-id
VITE_SANITY_DATASET=production
```

### 3. Set up Sanity Studio
1. Create a new Sanity project: https://www.sanity.io
2. Deploy the schemas in `sanity/schemas/` to your Sanity Studio
3. Add your content (profile, skills, projects)

### 4. Run development server
```bash
npm run dev
```

## Sanity Schema Types

- **Profile**: Name, title, bio, email, social links
- **Skill**: Name, category, display order
- **Project**: Title, description, category, tags, images, links

## Features
- Dark/light theme toggle
- Project filtering (All/Web/Mobile/Tools)
- Glitch text animations
- Terminal-style contact form
- Scroll-triggered animations
- Fully responsive
