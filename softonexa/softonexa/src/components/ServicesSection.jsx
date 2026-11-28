import React from 'react'
import { useAdminServices } from '../hooks/useAdminData'
import laptopImg from '../assets/service-laptop.webp'
import dashboardImg from '../assets/service-dashboard.webp'
import mobileImg from '../assets/service-mobile.webp'
import uiuxImg from '../assets/service-uiux.webp'
import serverImg from '../assets/service-server.webp'
import aiImg from '../assets/service-ai.webp'

/**
 * Reusable ServiceCard Component
 * Implements the premium SaaS card design from the reference image:
 * - Soft lavender icon container
 * - Bold prominent service heading
 * - Minimal purple accent line
 * - Short readable description
 * - Creative visual illustration on the right side
 * - Pill-shaped "Explore Service →" button
 * - Featured dark card style for Web Application Development
 */
function ServiceCard({ service, onNavigate }) {
  const isFeatured = service.featured

  return (
    <div className={`service-card-new ${isFeatured ? 'featured-card' : ''}`}>
      {/* Soft Ambient Background Glow */}
      <div className="service-card-glow" aria-hidden="true" />

      {/* Creative 3D Visual Illustration on the Right */}
      <div className="service-card-illus-wrap">
        <img
          src={service.illustration}
          alt={service.title}
          className="service-card-illus-img"
          loading="lazy" decoding="async"
        />
      </div>

      {/* Main Content Area */}
      <div className="service-card-body">
        {/* Service Icon in Soft Container */}
        <div className="service-card-icon-box">
          {service.icon}
        </div>

        {/* Prominent Service Heading */}
        <h3 className="service-card-title">{service.title}</h3>

        {/* Minimal Purple Accent Line */}
        <div className="service-card-accent-line" aria-hidden="true" />

        {/* Short Readable Service Description */}
        <p className="service-card-desc">{service.description}</p>
      </div>

      {/* Bottom Pill-Shaped CTA Button */}
      <div className="service-card-action">
        <button
          type="button"
          className="service-explore-btn"
          onClick={() => {
            if (onNavigate) {
              onNavigate('contact', service.title)
            }
          }}
        >
          <span>Enquire Now</span>
          <svg
            className="service-btn-arrow"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default function ServicesSection({ onNavigate }) {
  const dynamicServices = useAdminServices()

  const defaultIllustrationMap = {
    'IT Staffing and Recruitment': laptopImg,
    'Payroll and Workforce Support': dashboardImg,
    'Vendor Partnerships': mobileImg,
    'IT Training and Upskilling': uiuxImg,
    'Placement and Career Support': serverImg,
    'IT Projects and Development': aiImg
  }

  const defaultIconMap = {
    'IT Staffing and Recruitment': (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    'Payroll and Workforce Support': (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    'Vendor Partnerships': (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
    'IT Training and Upskilling': (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    'Placement and Career Support': (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    'IT Projects and Development': (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    )
  }

  const defaultServicesList = [
    {
      id: 'staffing',
      title: 'IT Staffing and Recruitment',
      description:
        'Find professionals whose skills match your business and project requirements. We support permanent hiring, contract staffing, and contract-to-hire requirements through candidate sourcing, screening, interview coordination, and onboarding support.',
      illustration: laptopImg,
      featured: true,
      icon: defaultIconMap['IT Staffing and Recruitment']
    },
    {
      id: 'payroll',
      title: 'Payroll and Workforce Support',
      description:
        "Simplify the administration of your contractual workforce. Eduvidh supports employee onboarding, attendance and timesheet coordination, payroll processing, documentation, and employee queries. The scope of support is agreed around your organisation's processes and requirements.",
      illustration: dashboardImg,
      featured: false,
      icon: defaultIconMap['Payroll and Workforce Support']
    },
    {
      id: 'vendor',
      title: 'Vendor Partnerships',
      description:
        'Build a dependable partnership for your hiring and resource needs. We welcome opportunities to work with IT companies, recruitment firms, and staffing partners through vendor empanelment and resource fulfilment arrangements. We coordinate requirements, candidate submissions, interviews, onboarding, and ongoing engagement.',
      illustration: mobileImg,
      featured: false,
      icon: defaultIconMap['Vendor Partnerships']
    },
    {
      id: 'training',
      title: 'IT Training and Upskilling',
      description:
        'Build skills that translate into practical work. Our training offering focuses on technical learning, hands-on assignments, project exposure, and interview preparation. Training can be structured for students, graduates, working professionals, or corporate teams.',
      illustration: uiuxImg,
      featured: false,
      icon: defaultIconMap['IT Training and Upskilling']
    },
    {
      id: 'placement',
      title: 'Placement and Career Support',
      description:
        'Prepare for opportunities with a clear career direction. We support candidates with resume development, mock interviews, communication skills, technical preparation, and relevant job referrals. Placement opportunities depend on employer requirements, candidate suitability, and interview performance.',
      illustration: serverImg,
      featured: false,
      icon: defaultIconMap['Placement and Career Support']
    },
    {
      id: 'projects',
      title: 'IT Projects and Development',
      description:
        'Turn business requirements into practical technology solutions. Eduvidh supports website development, web applications, software projects, testing, maintenance, and project-based technical engagements. Each engagement begins with a discussion of scope, deliverables, timelines, and required expertise.',
      illustration: aiImg,
      featured: false,
      icon: defaultIconMap['IT Projects and Development']
    }
  ]

  const displayServices =
    dynamicServices && dynamicServices.length > 0
      ? dynamicServices.map((s) => ({
          ...s,
          illustration: s.illustration || defaultIllustrationMap[s.title] || laptopImg,
          icon:
            defaultIconMap[s.title] || (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            )
        }))
      : defaultServicesList

  return (
    <section id="services" className="section-services">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header-center">
          <div className="section-badge">
            <span className="badge-pulse" />
            <span>OUR SERVICES</span>
          </div>
          <h2 className="section-heading">
            Solutions That Move Your <span className="text-gradient">Business Forward</span>.
          </h2>
          <p className="section-subtitle">
            Comprehensive IT staffing, payroll support, vendor partnerships, industry training, and software development solutions.
          </p>
        </div>

        {/* 6 Modern SaaS Service Cards Grid */}
        <div className="services-grid">
          {displayServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {/* Bottom Action: Discuss Requirements Button */}
        <div className="services-footer-action">
          <button
            type="button"
            className="btn-brand-outline"
            onClick={() => {
              if (onNavigate) {
                onNavigate('contact', 'Hiring & Staffing')
              }
            }}
          >
            <span>Discuss Your Requirements</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
