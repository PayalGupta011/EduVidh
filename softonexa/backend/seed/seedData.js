/**
 * SOFTONEXA - Database Seeder
 * Populates MongoDB Atlas with initial enterprise data.
 * Run with: npm run seed
 */

import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { connectDB, disconnectDB } from '../config/db.js'
import User from '../models/User.js'
import Service from '../models/Service.js'
import Project from '../models/Project.js'
import Team from '../models/Team.js'
import Testimonial from '../models/Testimonial.js'
import Setting from '../models/Setting.js'

dotenv.config()

const SEED_USERS = [
  {
    name: 'Aman Patel',
    email: 'admin@softonexa.com',
    password: 'admin123',
    role: 'superadmin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    status: 'active'
  }
]

const SEED_SERVICES = [
  {
    title: 'Website Development',
    slug: 'website-development',
    category: 'Web',
    description: 'High-converting, responsive corporate websites, high-speed landing pages, and interactive digital brand destinations.',
    longDescription: 'Engineered for sub-second Core Web Vitals, ultra-smooth 60fps animations, cross-device responsiveness, and high SEO search indexation.',
    icon: 'Globe',
    badge: 'Popular',
    features: ['Modern React & Next.js', 'Core Web Vitals Optimized', 'Fluid Mobile First Architecture', 'Search Engine Optimized'],
    deliverables: ['Custom UI Design System', 'Clean Component Architecture', 'Automated CI/CD Pipeline', 'Full Source Code & Deployment'],
    technologies: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    isFeatured: true,
    order: 1
  },
  {
    title: 'Web Application Development',
    slug: 'web-application-development',
    category: 'Web',
    description: 'Custom SaaS dashboards, real-time reactive enterprise portals, and distributed multi-tenant web applications.',
    longDescription: 'End-to-end full-stack architectures engineered for high concurrency, real-time state synchronization, and robust role-based access control.',
    icon: 'Layout',
    badge: 'Enterprise',
    features: ['High-Concurrency Architecture', 'Role-Based Access Control', 'Real-time WebSocket Push', 'Automated Test Suites'],
    deliverables: ['Database Schema & Migrations', 'Secured REST & GraphQL APIs', 'Admin Telemetry Dashboard', 'Docker Production Containers'],
    technologies: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker'],
    isFeatured: true,
    order: 2
  },
  {
    title: 'Mobile App Development',
    slug: 'mobile-app-development',
    category: 'Mobile',
    description: 'Native iOS and Android performance built with cross-platform React Native and Flutter frameworks.',
    longDescription: 'Delightful tactile mobile experiences with smooth 60fps touch gestures, offline data synchronization, and push notification pipelines.',
    icon: 'Smartphone',
    badge: 'High Demand',
    features: ['Cross-Platform Codebase', 'Biometric Authentication', 'Offline-First Local Storage', 'Over-the-Air Hot Updates'],
    deliverables: ['App Store & Play Store Submissions', 'Push Notification Pipeline', 'Deep Linking & Analytics', 'Ongoing Maintenance Package'],
    technologies: ['React Native', 'Expo', 'Flutter', 'Firebase', 'Redux Toolkit'],
    isFeatured: true,
    order: 3
  },
  {
    title: 'UI/UX Design & Prototyping',
    slug: 'ui-ux-design',
    category: 'Design',
    description: 'Human-centered interactive prototypes, complete Figma design systems, and delightful digital user journeys.',
    longDescription: 'Combining psychological UX principles with aesthetic visual polish, strict accessibility criteria, and design-to-code design token pipelines.',
    icon: 'Palette',
    badge: 'Creative',
    features: ['Comprehensive Design Systems', 'WCAG AAA Accessibility', 'Tactile Micro-Interactions', 'Interactive User Journeys'],
    deliverables: ['Organized Figma Source Files', 'Clickable Prototyping Links', 'Design Token JSON Specifications', 'Asset Export Packages'],
    technologies: ['Figma', 'Adobe Creative Cloud', 'Protopie', 'Design Tokens'],
    isFeatured: true,
    order: 4
  }
]

const SEED_TEAM = [
  {
    name: 'Aman Virurkar',
    role: 'Founder & Developer',
    department: 'Leadership & Architecture',
    bio: 'Software architect and founder specializing in high-concurrency cloud systems, distributed databases, and modern reactive web applications.',
    avatar: '/src/assets/team-aman.png',
    email: 'aman@softonexa.com',
    socials: {
      linkedin: 'https://linkedin.com/in/aman-virurkar',
      github: 'https://github.com/aman-virurkar',
      instagram: 'https://instagram.com/aman_virurkar',
      whatsapp: 'https://wa.me/919999999999'
    },
    order: 1,
    status: 'active'
  },
  {
    name: 'Saniya Khan',
    role: 'CEO & Business Head',
    department: 'Leadership & Strategy',
    bio: 'Leading strategic partnerships, enterprise business growth, and organizational scale for global technology solutions.',
    avatar: '/src/assets/team-saniya.png',
    email: 'saniya@softonexa.com',
    socials: {
      linkedin: 'https://linkedin.com/in/saniya-khan',
      github: 'https://github.com/softonexa',
      instagram: 'https://instagram.com/saniya_khan',
      whatsapp: 'https://wa.me/919999999999'
    },
    order: 2,
    status: 'active'
  },
  {
    name: 'Payal Gupta',
    role: 'CTO & Tech Lead',
    department: 'Leadership & Architecture',
    bio: 'Directing core technology vision, engineering discipline, modern framework adoption, and high-velocity sprint cadence.',
    avatar: '/src/assets/team-payal.png',
    email: 'payal@softonexa.com',
    socials: {
      linkedin: 'https://linkedin.com/in/payal-gupta',
      github: 'https://github.com/payal-gupta',
      instagram: 'https://instagram.com/payal_gupta',
      whatsapp: 'https://wa.me/919999999999'
    },
    order: 3,
    status: 'active'
  },
  {
    name: 'Mousam Bhamure',
    role: 'Project Manager',
    department: 'Management & Delivery',
    bio: 'Championing agile delivery, precision milestone orchestration, client communication, and zero-defect QA.',
    avatar: '/src/assets/team-mousam.png',
    email: 'mousam@softonexa.com',
    socials: {
      linkedin: 'https://linkedin.com/in/mousam-bhamure',
      github: 'https://github.com/mousam-bhamure',
      instagram: 'https://instagram.com/mousam_bhamure',
      whatsapp: 'https://wa.me/919999999999'
    },
    order: 4,
    status: 'active'
  }
]

const SEED_PROJECTS = [
  {
    title: 'Nexoraa Tech Global Portal',
    slug: 'nexoraa-tech',
    category: 'Enterprise Web',
    client: 'Nexoraa International',
    description: 'Enterprise consulting portal with real-time analytics dashboards, micro-interactions, and multi-region deployment.',
    image: '/src/assets/project-nexoraatech.webp',
    tags: ['React', 'Node.js', 'MongoDB', 'Cloudflare'],
    metrics: [
      { label: 'Uptime', value: '99.98%' },
      { label: 'Lighthouse Score', value: '99/100' }
    ],
    liveUrl: 'https://nexoraatech.com',
    isFeatured: true,
    order: 1,
    status: 'published'
  },
  {
    title: 'PlotBecho Real Estate Cloud',
    slug: 'plotbecho',
    category: 'Web App',
    client: 'PlotBecho Ventures',
    description: 'Map-integrated property listing engine with automated KYC workflows, lead CRM, and customer portal.',
    image: '/src/assets/project-plotbecho.webp',
    tags: ['React', 'Express', 'PostgreSQL', 'Mapbox'],
    metrics: [
      { label: 'Properties Listed', value: '14,000+' },
      { label: 'Lead Conversion', value: '+34%' }
    ],
    liveUrl: 'https://plotbecho.com',
    isFeatured: true,
    order: 2,
    status: 'published'
  },
  {
    title: 'Foodify On-Demand Delivery Suite',
    slug: 'foodify',
    category: 'Mobile & Cloud',
    client: 'Foodify Global',
    description: 'Hyperlocal food ordering and driver dispatch application with live geofencing and push notifications.',
    image: '/src/assets/project-foodify.webp',
    tags: ['React Native', 'Node.js', 'Redis', 'WebSockets'],
    metrics: [
      { label: 'Daily Orders', value: '25,000+' },
      { label: 'Dispatch Latency', value: '<800ms' }
    ],
    liveUrl: 'https://foodifyapp.io',
    isFeatured: true,
    order: 3,
    status: 'published'
  }
]

const SEED_TESTIMONIALS = [
  {
    name: 'Elena Rostova',
    role: 'VP of Engineering',
    company: 'FinPulse Systems',
    content: 'Softonexa transformed our manual workflow into an ultra-fast, reactive web application. Their code discipline and speed of execution are unmatched.',
    rating: 5,
    verified: true,
    order: 1,
    status: 'active'
  },
  {
    name: 'Marcus Vance',
    role: 'Founder & CEO',
    company: 'AuraScale Technologies',
    content: 'From the initial architecture sprint to production rollout, the Softonexa team delivered beyond our expectations. Truly a first-class engineering partner.',
    rating: 5,
    verified: true,
    order: 2,
    status: 'active'
  }
]

export const seedDatabase = async () => {
  console.log('🌱 [Seeder] Connecting to database...')
  const connected = await connectDB()

  if (!connected) {
    console.warn('⚠️  [Seeder] Cannot seed database: No active MongoDB connection.')
    process.exit(1)
  }

  try {
    console.log('🧹 [Seeder] Cleaning existing collections...')
    await User.deleteMany({})
    await Service.deleteMany({})
    await Project.deleteMany({})
    await Team.deleteMany({})
    await Testimonial.deleteMany({})

    console.log('👤 [Seeder] Seeding admin user...')
    for (const u of SEED_USERS) {
      await User.create(u)
    }

    console.log('🛠️  [Seeder] Seeding services...')
    await Service.insertMany(SEED_SERVICES)

    console.log('💼 [Seeder] Seeding projects...')
    await Project.insertMany(SEED_PROJECTS)

    console.log('👥 [Seeder] Seeding team members...')
    await Team.insertMany(SEED_TEAM)

    console.log('⭐ [Seeder] Seeding testimonials...')
    await Testimonial.insertMany(SEED_TESTIMONIALS)

    console.log('✅ [Seeder] Database seeded successfully with enterprise Softonexa data!')
  } catch (error) {
    console.error('❌ [Seeder Error]:', error)
  } finally {
    await disconnectDB()
    process.exit(0)
  }
}

// Execute if run directly
if (process.argv[1] && process.argv[1].endsWith('seedData.js')) {
  seedDatabase()
}

