/**
 * SOFTONEXA Admin Initial Seed Data
 * Realistic, enterprise-grade demo datasets representing:
 * - Home Page Hero Content
 * - About Page Content
 * - Services
 * - Portfolio Projects
 * - Team Members
 * - Testimonials
 * - Contact Inquiries
 * - Website Settings
 */

import laptopImg from '../../assets/service-laptop.webp'
import dashboardImg from '../../assets/service-dashboard.webp'
import mobileImg from '../../assets/service-mobile.webp'
import uiuxImg from '../../assets/service-uiux.webp'
import serverImg from '../../assets/service-server.webp'
import aiImg from '../../assets/service-ai.webp'

import plotbechoImg from '../../assets/project-plotbecho.webp'
import nexoraatechImg from '../../assets/project-nexoraatech.webp'
import foodifyImg from '../../assets/project-foodify.webp'

export const INITIAL_SERVICES = [
  {
    id: 'srv-1',
    title: 'IT Staffing and Recruitment',
    category: 'Staffing & Talent',
    description:
      'Find professionals whose skills match your business and project requirements. We support permanent hiring, contract staffing, and contract-to-hire requirements through candidate sourcing, screening, interview coordination, and onboarding support.',
    illustration: laptopImg,
    featured: true,
    status: 'active',
    order: 1,
    createdAt: '2026-01-10T10:00:00Z'
  },
  {
    id: 'srv-2',
    title: 'Payroll and Workforce Support',
    category: 'Workforce Solutions',
    description:
      "Simplify the administration of your contractual workforce. Eduvidh supports employee onboarding, attendance and timesheet coordination, payroll processing, documentation, and employee queries. The scope of support is agreed around your organisation's processes and requirements.",
    illustration: dashboardImg,
    featured: false,
    status: 'active',
    order: 2,
    createdAt: '2026-01-12T11:30:00Z'
  },
  {
    id: 'srv-3',
    title: 'Vendor Partnerships',
    category: 'Enterprise Partnerships',
    description:
      'Build a dependable partnership for your hiring and resource needs. We welcome opportunities to work with IT companies, recruitment firms, and staffing partners through vendor empanelment and resource fulfilment arrangements. We coordinate requirements, candidate submissions, interviews, onboarding, and ongoing engagement.',
    illustration: mobileImg,
    featured: false,
    status: 'active',
    order: 3,
    createdAt: '2026-01-15T09:15:00Z'
  },
  {
    id: 'srv-4',
    title: 'IT Training and Upskilling',
    category: 'Training & Development',
    description:
      'Build skills that translate into practical work. Our training offering focuses on technical learning, hands-on assignments, project exposure, and interview preparation. Training can be structured for students, graduates, working professionals, or corporate teams.',
    illustration: uiuxImg,
    featured: false,
    status: 'active',
    order: 4,
    createdAt: '2026-01-18T14:20:00Z'
  },
  {
    id: 'srv-5',
    title: 'Placement and Career Support',
    category: 'Career Guidance',
    description:
      'Prepare for opportunities with a clear career direction. We support candidates with resume development, mock interviews, communication skills, technical preparation, and relevant job referrals. Placement opportunities depend on employer requirements, candidate suitability, and interview performance.',
    illustration: serverImg,
    featured: false,
    status: 'active',
    order: 5,
    createdAt: '2026-01-20T16:00:00Z'
  },
  {
    id: 'srv-6',
    title: 'IT Projects and Development',
    category: 'Technology & Delivery',
    description:
      'Turn business requirements into practical technology solutions. Eduvidh supports website development, web applications, software projects, testing, maintenance, and project-based technical engagements. Each engagement begins with a discussion of scope, deliverables, timelines, and required expertise.',
    illustration: aiImg,
    featured: false,
    status: 'active',
    order: 6,
    createdAt: '2026-01-22T13:45:00Z'
  }
]

export const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    title: 'PlotBecho.in',
    category: 'Web Application',
    client: 'PlotBecho Real Estate Group',
    description:
      'A real estate platform to buy, sell and explore verified properties with map coordinates, instant lead capture, and broker portals.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'AWS'],
    image: plotbechoImg,
    link: 'https://plotbecho.in',
    isFeatured: false,
    status: 'published',
    completionDate: '2025-11-20',
    order: 1
  },
  {
    id: 'proj-2',
    title: 'NexoraaTech',
    category: 'Corporate Website',
    client: 'Nexoraa Technologies LLC',
    description:
      'Official enterprise platform for NexoraaTech showcasing digital solutions, cloud migration workflows, and interactive case studies.',
    tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
    image: nexoraatechImg,
    link: 'https://nexoraatech.com',
    isFeatured: true,
    status: 'published',
    completionDate: '2026-01-15',
    order: 2
  },
  {
    id: 'proj-3',
    title: 'Foodify',
    category: 'Mobile Application',
    client: 'Foodify Delivery Network',
    description:
      'On-demand food delivery app with live GPS courier telemetry, dynamic menu inventory, and lightning-fast checkout flows.',
    tags: ['React Native', 'Firebase', 'Redux Toolkit', 'Stripe'],
    image: foodifyImg,
    link: 'https://foodifyapp.io',
    isFeatured: false,
    status: 'published',
    completionDate: '2026-02-05',
    order: 3
  }
]

export const INITIAL_TEAM = [
  // 1. CORE EXECUTIVE & LEADERSHIP TEAM (SOFTONEXA)
  {
    id: 'team-1',
    name: 'Aman Virurkar',
    role: 'Founder & Developer',
    department: 'Leadership & Architecture',
    bio: 'Software architect and founder specializing in high-concurrency cloud systems, distributed databases, and modern reactive web applications.',
    avatar: '/src/assets/team-aman.png',
    email: 'aman@softonexa.com',
    linkedin: 'https://linkedin.com/in/aman-virurkar',
    github: 'https://github.com/aman-virurkar',
    instagram: 'https://instagram.com/aman_virurkar',
    whatsapp: 'https://wa.me/919999999999',
    status: 'active',
    order: 1
  },
  {
    id: 'team-2',
    name: 'Saniya Khan',
    role: 'CEO & Business Head',
    department: 'Leadership & Strategy',
    bio: 'Leading strategic partnerships, enterprise business growth, and organizational scale for global technology solutions.',
    avatar: '/src/assets/team-saniya.png',
    email: 'saniya@softonexa.com',
    linkedin: 'https://linkedin.com/in/saniya-khan',
    github: 'https://github.com/softonexa',
    instagram: 'https://instagram.com/saniya_khan',
    whatsapp: 'https://wa.me/919999999999',
    status: 'active',
    order: 2
  },
  {
    id: 'team-3',
    name: 'Payal Gupta',
    role: 'CTO & Tech Lead',
    department: 'Leadership & Architecture',
    bio: 'Directing core technology vision, engineering discipline, modern framework adoption, and high-velocity sprint cadence.',
    avatar: '/src/assets/team-payal.png',
    email: 'payal@softonexa.com',
    linkedin: 'https://linkedin.com/in/payal-gupta',
    github: 'https://github.com/payal-gupta',
    instagram: 'https://instagram.com/payal_gupta',
    whatsapp: 'https://wa.me/919999999999',
    status: 'active',
    order: 3
  },
  {
    id: 'team-4',
    name: 'Mousam Bhamure',
    role: 'Project Manager',
    department: 'Management & Delivery',
    bio: 'Championing agile delivery, precision milestone orchestration, client communication, and zero-defect QA.',
    avatar: '/src/assets/team-mousam.png',
    email: 'mousam@softonexa.com',
    linkedin: 'https://linkedin.com/in/mousam-bhamure',
    github: 'https://github.com/mousam-bhamure',
    instagram: 'https://instagram.com/mousam_bhamure',
    whatsapp: 'https://wa.me/919999999999',
    status: 'active',
    order: 4
  }
]

export const INITIAL_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Ananya Roy',
    role: 'Chief Product Officer',
    company: 'FinTrack Global',
    content:
      'Softonexa transformed our manual financial workflow into a blazing-fast SaaS product. Their engineering rigor, UI polish, and proactive communication set a new benchmark for software agencies.',
    rating: 5,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=300&q=80',
    status: 'approved',
    createdAt: '2026-02-14T08:00:00Z',
    order: 1
  },
  {
    id: 'test-2',
    name: 'Marcus Vance',
    role: 'VP of Engineering',
    company: 'CloudScale Logistics',
    content:
      'Softonexa helped us scale our platform to 100K+ daily orders with sub-second response times. Their deep understanding of cloud microservices and front-end performance is truly outstanding.',
    rating: 5,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    status: 'approved',
    createdAt: '2026-02-20T11:15:00Z',
    order: 2
  },
  {
    id: 'test-3',
    name: 'Priya Desai',
    role: 'Founder & CEO',
    company: 'HealthSync Innovations',
    content:
      'A truly dependable tech partner. Their product thinking, HIPAA compliance knowledge, clean code execution, and proactive milestone handovers made all the difference for our healthcare platform.',
    rating: 5,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    status: 'approved',
    createdAt: '2026-03-01T15:30:00Z',
    order: 3
  }
]

export const INITIAL_INQUIRIES = []

export const INITIAL_HOME_CONTENT = {
  badgeText: 'IT Staffing, Payroll & Technology Services',
  headingLine1: 'The Right Talent.',
  headingHighlight: 'The Right Skills.',
  headingLine2: 'The Right Support.',
  subheading:
    'Eduvidh connects businesses with IT talent and helps professionals build industry-ready skills. From staffing and payroll support to vendor partnerships and project delivery, we help companies meet their workforce and technology needs.',
  ctaPrimaryText: 'Discuss Your Requirements',
  ctaSecondaryText: 'Explore Training & Careers',
  stats: [
    { id: 'stat-1', number: '100%', label: 'Dedicated Support' },
    { id: 'stat-2', number: '6+', label: 'Core Services' },
    { id: 'stat-3', number: 'B2B', label: 'Partnership Focused' }
  ]
}

export const INITIAL_ABOUT_CONTENT = {
  badgeText: '● About Eduvidh',
  heading: 'Connecting Talent, Technology, and Opportunity',
  subheading:
    'Eduvidh brings recruitment, workforce support, professional training, and IT project services together under one roof.',
  mission: 'Empowering businesses with top-tier IT talent and professionals with job-ready skills.',
  vision: 'To be the most dependable workforce and technology solutions partner for modern businesses.',
  values: 'Reliability • Transparency • Professional Rigor • Partnership',
  storyHeading: 'Connecting Talent, Technology, and Opportunity',
  storyParagraph:
    'Eduvidh brings recruitment, workforce support, professional training, and IT project services together under one roof. We work with companies seeking skilled professionals, staffing partners looking for collaboration, and candidates preparing for their next career opportunity. Our approach starts with understanding your requirements and building a practical solution around them. Whether you need resources for an ongoing project, support managing a contractual workforce, or training aligned with workplace expectations, Eduvidh is ready to connect.'
}

export const INITIAL_SETTINGS = {
  companyName: 'Eduvidh',
  tagline: 'Connecting Talent. Building Skills. Supporting Business.',
  supportEmail: 'contact@eduvidh.com',
  inquiryEmail: 'info@eduvidh.com',
  phone: '',
  whatsapp: '',
  officeAddress: 'Bangalore, Karnataka',
  locations: ['Bangalore, Karnataka', 'Dubai', 'Singapore', 'Australia', 'USA', 'UK'],
  businessHours: 'Monday - Saturday: 9:30 AM - 6:30 PM IST',
  socials: {
    linkedin: '',
    twitter: '',
    github: '',
    instagram: ''
  },
  seo: {
    metaTitle: 'Eduvidh | IT Staffing, Payroll Support and Training',
    metaDescription:
      'Connect with Eduvidh for IT staffing, payroll support, vendor partnerships, professional training, placement assistance and IT project services.'
  }
}

