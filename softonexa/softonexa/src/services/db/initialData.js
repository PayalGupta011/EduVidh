/**
 * EDUVIDH Initial Data & Content Engine
 * Forest Green Brand Identity:
 * - Forest Green (Primary Brand): #064E3B
 * - Emerald (Buttons & Accents): #059669
 * - Mint Green (Highlights): #6EE7B7
 * - Soft Ivory (Background): #F7FAF7
 * - Charcoal (Body Text): #1F2937
 */

import laptopImg from '../../assets/service-laptop.webp'
import dashboardImg from '../../assets/service-dashboard.webp'
import mobileImg from '../../assets/service-mobile.webp'
import uiuxImg from '../../assets/service-uiux.webp'
import serverImg from '../../assets/service-server.webp'
import aiImg from '../../assets/service-ai.webp'

export const INITIAL_SERVICES = [
  {
    id: 'srv-1',
    title: 'IT Staffing and Recruitment',
    category: 'Staffing & Hiring',
    tagline: 'Find professionals whose skills match your business and project requirements.',
    description:
      'We support permanent hiring, contract staffing, and contract-to-hire requirements through candidate sourcing, screening, interview coordination, and onboarding support.',
    illustration: serverImg,
    featured: false,
    status: 'active',
    order: 1
  },
  {
    id: 'srv-2',
    title: 'Payroll and Workforce Support',
    category: 'Workforce Administration',
    tagline: 'Simplify the administration of your contractual workforce.',
    description:
      "Eduvidh supports employee onboarding, attendance and timesheet coordination, payroll processing, documentation, and employee queries. The scope of support is agreed around your organisation's processes and requirements.",
    illustration: dashboardImg,
    featured: true,
    status: 'active',
    order: 2
  },
  {
    id: 'srv-3',
    title: 'Vendor Partnerships',
    category: 'B2B Partnerships',
    tagline: 'Build a dependable partnership for your hiring and resource needs.',
    description:
      'We welcome opportunities to work with IT companies, recruitment firms, and staffing partners through vendor empanelment and resource fulfilment arrangements. We coordinate requirements, candidate submissions, interviews, onboarding, and ongoing engagement.',
    illustration: laptopImg,
    featured: false,
    status: 'active',
    order: 3
  },
  {
    id: 'srv-4',
    title: 'IT Training and Upskilling',
    category: 'Learning & Development',
    tagline: 'Build skills that translate into practical work.',
    description:
      'Our training offering focuses on technical learning, hands-on assignments, project exposure, and interview preparation. Training can be structured for students, graduates, working professionals, or corporate teams.',
    illustration: aiImg,
    featured: false,
    status: 'active',
    order: 4
  },
  {
    id: 'srv-5',
    title: 'Placement and Career Support',
    category: 'Career Guidance',
    tagline: 'Prepare for opportunities with a clear career direction.',
    description:
      'We support candidates with resume development, mock interviews, communication skills, technical preparation, and relevant job referrals. Placement opportunities depend on employer requirements, candidate suitability, and interview performance.',
    illustration: mobileImg,
    featured: false,
    status: 'active',
    order: 5
  },
  {
    id: 'srv-6',
    title: 'IT Projects and Development',
    category: 'Technology Solutions',
    tagline: 'Turn business requirements into practical technology solutions.',
    description:
      'Eduvidh supports website development, web applications, software projects, testing, maintenance, and project-based technical engagements. Each engagement begins with a discussion of scope, deliverables, timelines, and required expertise.',
    illustration: uiuxImg,
    featured: false,
    status: 'active',
    order: 6
  }
]

export const INITIAL_PROJECTS = []
export const INITIAL_TEAM = []
export const INITIAL_TESTIMONIALS = []
export const INITIAL_INQUIRIES = []

export const INITIAL_HOME_CONTENT = {
  badgeText: 'The Right Talent. The Right Skills. The Right Support.',
  headingLine1: 'The Right Talent.',
  headingHighlight: 'The Right Skills.',
  headingLine2: 'The Right Support.',
  subheading:
    'Eduvidh connects businesses with IT talent and helps professionals build industry-ready skills. From staffing and payroll support to vendor partnerships and project delivery, we help companies meet their workforce and technology needs.',
  ctaPrimaryText: 'Discuss Your Requirements',
  ctaSecondaryText: 'Explore Training & Careers',
  stats: [
    { id: 'stat-1', number: '100%', label: 'Verified IT Talent' },
    { id: 'stat-2', number: 'End-to-End', label: 'Workforce & Payroll Support' },
    { id: 'stat-3', number: 'Flexible', label: 'Vendor Partnerships' }
  ]
}

export const INITIAL_ABOUT_CONTENT = {
  badgeText: 'About Eduvidh',
  heading: 'Connecting Talent, Technology, and Opportunity',
  subheading:
    'Eduvidh brings recruitment, workforce support, professional training, and IT project services together under one roof.',
  mission: 'Deliver reliable workforce and IT services tailored to business priorities.',
  vision: 'Empower companies with top talent while helping professionals build meaningful careers.',
  values: 'Integrity • Agility • Reliability • Career Growth',
  storyHeading: 'Connecting Talent, Technology, and Opportunity',
  storyParagraph:
    'We work with companies seeking skilled professionals, staffing partners looking for collaboration, and candidates preparing for their next career opportunity. Our approach starts with understanding your requirements and building a practical solution around them. Whether you need resources for an ongoing project, support managing a contractual workforce, or training aligned with workplace expectations, Eduvidh is ready to connect.'
}

export const INITIAL_SETTINGS = {
  companyName: 'Eduvidh Software & IT Services',
  tagline: 'Connecting Talent, Technology, and Opportunity',
  supportEmail: 'contact@eduvidh.com',
  inquiryEmail: 'contact@eduvidh.com',
  careersEmail: 'careers@eduvidh.com',
  phone: '',
  whatsapp: '',
  officeAddress: '',
  businessHours: 'Monday - Friday: 9:30 AM - 6:30 PM IST',
  socials: {
    linkedin: 'https://linkedin.com/company/eduvidh',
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
