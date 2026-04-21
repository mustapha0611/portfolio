<template>
  <div class="scanlines"></div>
  
  <header>
    <div class="logo">&lt;DEV/&gt;</div>
    <nav>
      <div class="nav-links" :class="{ 'is-open': isMobileMenuOpen }">
        <a href="#projects" @click="closeMobileMenu">Projects</a>
        <a href="#about" @click="closeMobileMenu">About</a>
        <a href="#contact" @click="closeMobileMenu">Contact</a>
      </div>
      <div class="nav-controls">
        <button class="theme-toggle" @click="toggleTheme" aria-label="Toggle theme">
          <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>
        <button class="mobile-menu-toggle" @click="toggleMobileMenu" aria-label="Toggle menu">
          <svg v-if="!isMobileMenuOpen" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
    </nav>
  </header>

  <section class="hero">
    <div class="hero-content">
      <h1 class="glitch" :data-text="profile?.name || 'Sunusi Almustapha'">
        {{ profile?.name || 'Sunusi Almustapha' }}
      </h1>
      <p class="subtitle">
        <span class="typing-text">{{ profile?.title || 'Full Stack Developer' }}</span>
      </p>
      <a href="#projects" class="cta-btn">View Work</a>
    </div>
  </section>

  <section id="projects">
    <h2 class="section-title">Projects</h2>
    
    <div class="filters">
      <button 
        v-for="filter in filters" 
        :key="filter"
        class="filter-btn"
        :class="{ active: activeFilter === filter }"
        @click="activeFilter = filter"
      >
        {{ filter }}
      </button>
    </div>

    <div class="projects-grid">
      <div 
        v-for="(project, index) in filteredProjects" 
        :key="project._id"
        class="project-card"
        :class="{ visible: visibleCards.includes(project._id) }"
        :style="{ transitionDelay: `${index * 0.1}s` }"
      >
        <img v-if="project.imageUrl" :src="project.imageUrl" :alt="project.title" class="project-image" />
        <div class="project-category">{{ project.category }}</div>
        <h3 class="project-title">{{ project.title }}</h3>
        <p class="project-desc">{{ project.description }}</p>
        <div class="project-tags">
          <span v-for="tag in project.tags" :key="tag" class="project-tag">
            {{ tag }}
          </span>
        </div>
        <div class="project-links">
          <a v-if="project.link" :href="project.link" target="_blank" class="project-link">Live →</a>
          <a v-if="project.github" :href="project.github" target="_blank" class="project-link">GitHub →</a>
        </div>
      </div>
    </div>

    <div v-if="filteredProjects.length === 0" class="no-projects">
      <p>No projects found in this category.</p>
    </div>
  </section>

  <section id="about">
    <h2 class="section-title">About</h2>
    
    <div class="about-content">
      <div class="bio">
        <p v-if="profile?.bio">
          <span class="bio-highlight">{{ profile.name }}</span> — {{ profile.bio }}
        </p>
        <p v-else>
          I'm a <span class="bio-highlight">full-stack developer</span> with 5+ years of experience building scalable web applications and intuitive user interfaces.
          <br><br>
          My journey started with Python and C++, then evolved into modern JavaScript frameworks. I love turning complex problems into elegant solutions.
          <br><br>
          When I'm not coding, you'll find me exploring new technologies or gaming.
        </p>
      </div>
      
      <div class="skills-section">
        <h3>Tech Stack</h3>
        <div class="skills-grid">
          <span 
            v-for="skill in skills" 
            :key="skill._id"
            class="skill-tag"
          >
            {{ skill.name }}
          </span>
          <span v-if="skills.length === 0" class="skill-tag">JavaScript</span>
          <span v-if="skills.length === 0" class="skill-tag">TypeScript</span>
          <span v-if="skills.length === 0" class="skill-tag">React</span>
          <span v-if="skills.length === 0" class="skill-tag">Vue.js</span>
          <span v-if="skills.length === 0" class="skill-tag">Node.js</span>
          <span v-if="skills.length === 0" class="skill-tag">Python</span>
          <span v-if="skills.length === 0" class="skill-tag">Go</span>
          <span v-if="skills.length === 0" class="skill-tag">PostgreSQL</span>
          <span v-if="skills.length === 0" class="skill-tag">Docker</span>
          <span v-if="skills.length === 0" class="skill-tag">AWS</span>
        </div>
      </div>
    </div>
  </section>

  <section id="contact">
    <h2 class="section-title">Contact</h2>
    
    <div class="contact-form">
      <div class="terminal">
        <div class="terminal-header">
          <span class="terminal-dot"></span>
          <span class="terminal-dot"></span>
          <span class="terminal-dot"></span>
        </div>
        <div class="terminal-body">
          <form action="https://api.web3forms.com/submit" method="POST" @submit.prevent="handleSubmit">
            
            <div class="form-group">
              <label class="form-label">Name</label>
              <input v-model="form.name" type="text" class="form-input" placeholder="Enter your name" required>
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <input v-model="form.email" type="email" class="form-input" placeholder="Enter your email" required>
            </div>
            <div class="form-group">
              <label class="form-label">Message</label>
              <textarea v-model="form.message" class="form-textarea" placeholder="Type your message..." required></textarea>
            </div>
            <button type="submit" class="submit-btn" :disabled="isSubmitting">
              {{ isSubmitting ? 'Sending...' : 'Send Message' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>

  <footer>
    <div class="social-links">
      <a v-if="profile?.socials?.github" :href="profile.socials.github" target="_blank" class="social-link" title="GitHub">GH</a>
      <a v-if="profile?.socials?.linkedin" :href="profile.socials.linkedin" target="_blank" class="social-link" title="LinkedIn">LI</a>
      <a v-if="profile?.socials?.twitter" :href="profile.socials.twitter" target="_blank" class="social-link" title="Twitter">TW</a>
      <a v-if="profile?.email" :href="`mailto:${profile.email}`" class="social-link" title="Email">@</a>
      <a v-if="!profile?.socials" href="#" class="social-link" title="GitHub">GH</a>
      <a v-if="!profile?.socials" href="#" class="social-link" title="LinkedIn">LI</a>
      <a v-if="!profile?.socials" href="#" class="social-link" title="Twitter">TW</a>
    </div>
    <p class="copyright">&copy; 2026 {{ profile?.name || 'John Doe' }}. Built with Vue + Sanity.</p>
  </footer>

  <!-- Toast Notification -->
  <div class="toast" :class="[toast.type, { show: toast.show }]">
    {{ toast.message }}
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getProjects, getSkills, getProfile } from './sanity'

const isDark = ref(true)
const isMobileMenuOpen = ref(false)
const projects = ref([])
const skills = ref([])
const profile = ref(null)
const activeFilter = ref('All')
const filters = ['All', 'Vue', 'Angular']
const visibleCards = ref([])
const isSubmitting = ref(false)
const toast = ref({ show: false, message: '', type: 'success' })
const form = ref({
  name: '',
  email: '',
  message: ''
})

function showToast(message, type = 'success') {
  toast.value = { show: true, message, type }
  setTimeout(() => {
    toast.value.show = false
  }, 3000)
}

const filteredProjects = computed(() => {
  if (activeFilter.value === 'All') return projects.value
  return projects.value.filter(p => p.category === activeFilter.value)
})

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
}

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}

async function loadData() {
  try {
    const [projectsData, skillsData, profileData] = await Promise.all([
      getProjects(),
      getSkills(),
      getProfile()
    ])
    
    projects.value = projectsData || []
    skills.value = skillsData || []
    profile.value = profileData || null
    
    setTimeout(() => {
      projects.value.forEach(p => visibleCards.value.push(p._id))
    }, 300)
  } catch (error) {
    console.error('Error loading data:', error)
    projects.value = [
      { _id: '1', title: 'E-Commerce Platform', description: 'Full-featured online store with payment integration', category: 'Vue', tags: ['Vue 3', 'Node.js'], link: 'https://example.com', github: 'https://github.com', imageUrl: 'https://picsum.photos/seed/project1/400/300' },
      { _id: '2', title: 'SaaS Dashboard', description: 'Analytics dashboard with real-time data', category: 'Vue', tags: ['Vue.js', 'D3.js'], link: 'https://example.com', imageUrl: 'https://picsum.photos/seed/project2/400/300' },
      { _id: '3', title: 'TaskMaster App', description: 'Productivity application with team collaboration', category: 'Angular', tags: ['Angular', 'TypeScript'], link: 'https://example.com', github: 'https://github.com', imageUrl: 'https://picsum.photos/seed/project3/400/300' },
      { _id: '4', title: 'FitTrack', description: 'Health and fitness tracking application', category: 'Angular', tags: ['Angular', 'Firebase'], link: 'https://example.com', imageUrl: 'https://picsum.photos/seed/project4/400/300' },
      { _id: '5', title: 'CRM System', description: 'Customer relationship management platform', category: 'Vue', tags: ['Vue 3', 'PostgreSQL'], link: 'https://example.com', github: 'https://github.com', imageUrl: 'https://picsum.photos/seed/project5/400/300' },
      { _id: '6', title: 'E-Learning Platform', description: 'Online learning management system', category: 'Angular', tags: ['Angular', 'NestJS'], link: 'https://example.com', imageUrl: 'https://picsum.photos/seed/project6/400/300' }
    ]
    setTimeout(() => {
      projects.value.forEach(p => visibleCards.value.push(p._id))
    }, 300)
  }
}

async function handleSubmit() {
  isSubmitting.value = true
  
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "7de34e6b-f0d5-4e96-ad3a-b9df87cc0a33",
        name: form.value.name,
        email: form.value.email,
        message: form.value.message
      })
    })

    const data = await response.json()

    if (response.ok) {
      showToast("Success! Your message has been sent.", "success")
      form.value = { name: '', email: '', message: '' }
    } else {
      showToast("Error: " + data.message, "error")
    }
  } catch (error) {
    showToast("Something went wrong. Please try again.", "error")
  } finally {
    isSubmitting.value = false
  }
}

onMounted(() => {
  loadData()
})
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Orbitron:wght@400;700;900&display=swap');

*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --bg-deep: #0a0a0f;
  --bg-card: #12121a;
  --bg-card-hover: #1a1a25;
  --accent-cyan: #00fff2;
  --accent-magenta: #ff00ff;
  --accent-yellow: #f0ff00;
  --text-primary: #e0e0e0;
  --text-muted: #888;
  --border-glow: rgba(0, 255, 242, 0.3);
  --scanline: rgba(0, 0, 0, 0.1);
}

[data-theme="light"] {
  --bg-deep: #f0f0f5;
  --bg-card: #ffffff;
  --bg-card-hover: #f8f8ff;
  --accent-cyan: #008B8B;
  --accent-magenta: #C71585;
  --accent-yellow: #B8860B;
  --text-primary: #1a1a2e;
  --text-muted: #666;
  --border-glow: rgba(0, 139, 139, 0.3);
  --scanline: rgba(0, 0, 0, 0.03);
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'JetBrains Mono', monospace;
  background-color: var(--bg-deep);
  color: var(--text-primary);
  line-height: 1.6;
  overflow-x: hidden;
  transition: background-color 0.3s, color 0.3s;
}

.scanlines {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9999;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    var(--scanline) 2px,
    var(--scanline) 4px
  );
}

header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 1rem 2rem;
  background: rgba(10, 10, 15, 0.8);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-glow);
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background 0.3s;
}

[data-theme="light"] header {
  background: rgba(240, 240, 245, 0.8);
}

.logo {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.5rem;
  font-weight: 900;
  color: var(--accent-cyan);
  text-shadow: 0 0 10px var(--accent-cyan);
}

nav {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  width: 100%;
}

.nav-links {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.mobile-menu-toggle {
  display: none;
  background: transparent;
  border: none;
  color: var(--accent-cyan);
  cursor: pointer;
  padding: 0.5rem;
}

nav a {
  color: var(--text-primary);
  text-decoration: none;
  font-size: 0.9rem;
  position: relative;
  transition: color 0.3s;
}

nav a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent-cyan);
  transition: width 0.3s;
}

nav a:hover {
  color: var(--accent-cyan);
}

nav a:hover::after {
  width: 100%;
}

.theme-toggle {
  background: transparent;
  border: 2px solid var(--accent-cyan);
  color: var(--accent-cyan);
  padding: 0.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.theme-toggle:hover {
  background: var(--accent-cyan);
  color: var(--bg-deep);
  box-shadow: 0 0 15px var(--accent-cyan);
}

.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, var(--accent-magenta) 0%, transparent 70%);
  opacity: 0.1;
  animation: pulse 4s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.1; }
  50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.15; }
}

.hero-content {
  position: relative;
  z-index: 1;
}

.glitch {
  font-family: 'Orbitron', sans-serif;
  font-size: 5rem;
  font-weight: 600;
  color: var(--text-primary);
  position: relative;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  animation: glitch-reveal 1s ease-out forwards;
  opacity: 0;
  transform: translateY(30px);
}

@keyframes glitch-reveal {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.glitch::before,
.glitch::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.glitch::before {
  color: var(--accent-cyan);
  animation: glitch-1 2s infinite linear alternate-reverse;
  clip-path: polygon(0 0, 100% 0, 100% 35%, 0 35%);
}

.glitch::after {
  color: var(--accent-magenta);
  animation: glitch-2 3s infinite linear alternate-reverse;
  clip-path: polygon(0 65%, 100% 65%, 100% 100%, 0 100%);
}

@keyframes glitch-1 {
  0%, 100% { transform: translate(0); }
  20% { transform: translate(-3px, 3px); }
  40% { transform: translate(-3px, -3px); }
  60% { transform: translate(3px, 3px); }
  80% { transform: translate(3px, -3px); }
}

@keyframes glitch-2 {
  0%, 100% { transform: translate(0); }
  20% { transform: translate(3px, -3px); }
  40% { transform: translate(3px, 3px); }
  60% { transform: translate(-3px, -3px); }
  80% { transform: translate(-3px, 3px); }
}

.subtitle {
  font-size: clamp(1rem, 3vw, 1.5rem);
  color: var(--accent-cyan);
  margin-top: 1rem;
  opacity: 0;
  animation: fade-up 0.8s ease-out 0.3s forwards;
}

.typing-text {
  border-right: 2px solid var(--accent-yellow);
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  50% { border-color: transparent; }
}

@keyframes fade-up {
  to {
    opacity: 1;
    transform: translateY(0);
  }
  from {
    opacity: 0;
    transform: translateY(20px);
  }
}

.cta-btn {
  display: inline-block;
  margin-top: 2rem;
  padding: 1rem 3rem;
  font-family: 'Orbitron', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--bg-deep);
  background: var(--accent-cyan);
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
  opacity: 0;
  animation: fade-up 0.8s ease-out 0.6s forwards;
  text-decoration: none;
}

.cta-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  transition: left 0.5s;
}

.cta-btn:hover {
  box-shadow: 0 0 30px var(--accent-cyan);
  transform: scale(1.05);
}

.cta-btn:hover::before {
  left: 100%;
}

section {
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  margin-bottom: 3rem;
  position: relative;
  display: inline-block;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 0;
  width: 60px;
  height: 4px;
  background: var(--accent-magenta);
  box-shadow: 0 0 10px var(--accent-magenta);
}

.filters {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}

.filter-btn {
  padding: 0.75rem 1.5rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  background: transparent;
  border: 2px solid var(--text-muted);
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.3s;
}

.filter-btn:hover,
.filter-btn.active {
  border-color: var(--accent-yellow);
  color: var(--accent-yellow);
  box-shadow: 0 0 15px rgba(240, 255, 0, 0.3);
  transform: scale(1.05);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
}

.project-card {
  background: var(--bg-card);
  border: 1px solid var(--border-glow);
  padding: 2rem;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
  opacity: 0;
  transform: translateY(30px);
}

.project-card.visible {
  opacity: 1;
  transform: translateY(0);
}

.project-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: var(--accent-cyan);
  transform: scaleY(0);
  transition: transform 0.3s;
}

.project-card:hover {
  background: var(--bg-card-hover);
  transform: translateY(-5px);
  box-shadow: 0 10px 40px rgba(0, 255, 242, 0.2);
}

.project-card:hover::before {
  transform: scaleY(1);
}

.project-image {
  width: 100%;
  /* height: 180px; */
  object-fit: contain;
  border-radius: 4px;
  margin-bottom: 1rem;
  border: 1px solid var(--border-glow);
}

.project-category {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--accent-magenta);
  margin-bottom: 0.5rem;
}

.project-title {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--text-primary);
}

.project-desc {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
  height: 200px;
overflow-y: scroll;

  line-height: 1.7;
}
.project-desc::-webkit-scrollbar {
  width: 2px;
}
.project-desc::-webkit-scrollbar-thumb {  background: var(--border-glow);
  border-radius: 3px;
}
.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.project-tag {
  font-size: 0.7rem;
  padding: 0.25rem 0.75rem;
  background: rgba(0, 255, 242, 0.1);
  border: 1px solid var(--accent-cyan);
  color: var(--accent-cyan);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.project-links {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.project-link {
  font-size: 0.85rem;
  color: var(--accent-yellow);
  text-decoration: none;
  transition: color 0.3s;
}

.project-link:hover {
  color: var(--accent-magenta);
}

.no-projects {
  text-align: center;
  padding: 3rem;
  color: var(--text-muted);
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

@media (max-width: 768px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.bio {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-primary);
}

.bio-highlight {
  color: var(--accent-cyan);
}

.skills-section h3 {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
  color: var(--accent-yellow);
}

.skills-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.skill-tag {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  background: var(--bg-card);
  border: 1px solid var(--border-glow);
  color: var(--text-primary);
  transition: all 0.3s;
}

.skill-tag:hover {
  border-color: var(--accent-magenta);
  color: var(--accent-magenta);
  box-shadow: 0 0 15px rgba(255, 0, 255, 0.2);
}

.contact-form {
  max-width: 600px;
  margin: 0 auto;
}

.terminal {
  background: var(--bg-card);
  border: 1px solid var(--border-glow);
  overflow: hidden;
}

.terminal-header {
  background: rgba(0, 255, 242, 0.1);
  padding: 0.75rem 1rem;
  display: flex;
  gap: 0.5rem;
}

.terminal-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.terminal-dot:nth-child(1) { background: #ff5f56; }
.terminal-dot:nth-child(2) { background: #ffbd2e; }
.terminal-dot:nth-child(3) { background: #27ca40; }

.terminal-body {
  padding: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--accent-cyan);
  margin-bottom: 0.5rem;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 1rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.9rem;
  background: var(--bg-deep);
  border: 2px solid var(--border-glow);
  color: var(--text-primary);
  transition: all 0.3s;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--accent-cyan);
  box-shadow: 0 0 20px rgba(0, 255, 242, 0.3);
}

.form-textarea {
  min-height: 150px;
  resize: vertical;
}

.submit-btn {
  width: 100%;
  padding: 1rem;
  font-family: 'Orbitron', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--bg-deep);
  background: var(--accent-magenta);
  border: none;
  cursor: pointer;
  transition: all 0.3s;
}

.submit-btn:hover:not(:disabled) {
  box-shadow: 0 0 30px var(--accent-magenta);
  transform: scale(1.02);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

footer {
  padding: 3rem 2rem;
  text-align: center;
  border-top: 1px solid var(--border-glow);
  margin-top: 4rem;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 1.5rem;
}

.social-link {
  color: var(--text-muted);
  font-size: 1.5rem;
  text-decoration: none;
  transition: all 0.3s;
}

.social-link:hover {
  color: var(--accent-cyan);
  transform: translateY(-3px);
}

.copyright {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.toast {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  padding: 1rem 2rem;
  border-radius: 4px;
  font-family: 'JetBrains Mono', monospace;
  font-weight: 500;
  color: #fff;
  transform: translateY(100px);
  opacity: 0;
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  z-index: 9999;
  border: 1px solid;
}

.toast.show {
  transform: translateY(0);
  opacity: 1;
}

.toast.success {
  background: rgba(39, 202, 64, 0.2);
  border-color: #27ca40;
  color: #27ca40;
  box-shadow: 0 0 20px rgba(39, 202, 64, 0.2);
}

.toast.error {
  background: rgba(255, 95, 86, 0.2);
  border-color: #ff5f56;
  color: #ff5f56;
  box-shadow: 0 0 20px rgba(255, 95, 86, 0.2);
}

@media (max-width: 768px) {
  nav {
    gap: 1rem;
    justify-content: flex-end;
  }
  
  .mobile-menu-toggle {
    display: flex;
  }

  .nav-links {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba(10, 10, 15, 0.95);
    backdrop-filter: blur(10px);
    flex-direction: column;
    padding: 2rem;
    gap: 1.5rem;
    border-bottom: 1px solid var(--border-glow);
    transform: translateY(-150%);
    opacity: 0;
    transition: all 0.3s ease-in-out;
    z-index: -1;
    pointer-events: none;
  }
  
  [data-theme="light"] .nav-links {
    background: rgba(240, 240, 245, 0.95);
  }

  .nav-links.is-open {
    transform: translateY(0);
    opacity: 1;
    pointer-events: auto;
  }
  
  .nav-links a {
    font-size: 1.2rem;
    width: 100%;
    text-align: center;
  }

  .hero {
    padding: 1rem;
  }
  .glitch {
    font-size: 2rem;
  }
  .projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
}
}
</style>
