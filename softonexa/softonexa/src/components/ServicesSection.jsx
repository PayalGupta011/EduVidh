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
 * Implements the premium SaaS card design:
 * - Soft icon container
 * - Bold prominent service heading
 * - Minimal accent line
 * - Short readable description
 * - Creative visual illustration on the right side
 * - Pill-shaped "Explore Service →" button
 * - Featured dark card style for Payroll and Workforce Support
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
          loading="lazy"
          decoding="async"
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

        {/* Minimal Accent Line */}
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
              onNavigate('services')
            }
          }}
        >
          <span>Explore Service</span>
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
    'IT Staffing and Recruitment': serverImg,
    'Payroll and Workforce Support': dashboardImg,
    'Vendor Partnerships': laptopImg,
    'IT Training and Upskilling': aiImg,
    'Placement and Career Support': mobileImg,
    'IT Projects and Development': uiuxImg
  }

  const defaultIconMap = {
    'IT Staffing and Recruitment': (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    'Payroll and Workforce Support': (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    'Vendor Partnerships': (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1" />
        <path d="M18 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4" />
        <circle cx="8" cy="12" r="2" />
      </svg>
    ),
    'IT Training and Upskilling': (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
    'Placement and Career Support': (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        <line x1="12" y1="11" x2="12" y2="17" />
        <line x1="9" y1="14" x2="15" y2="14" />
      </svg>
    ),
    'IT Projects and Development': (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    )
  }

  const defaultServicesList = [
    {
      id: 'srv-1',
      title: 'IT Staffing and Recruitment',
      description:
        'Find professionals whose skills match your business and project requirements. Permanent hiring, contract staffing, and contract-to-hire support.',
      illustration: serverImg,
      featured: false,
      icon: defaultIconMap['IT Staffing and Recruitment']
    },
    {
      id: 'srv-2',
      title: 'Payroll and Workforce Support',
      description:
        'Simplify the administration of your contractual workforce. Onboarding, attendance, timesheet coordination, and compliant payroll processing.',
      illustration: dashboardImg,
      featured: true,
      icon: defaultIconMap['Payroll and Workforce Support']
    },
    {
      id: 'srv-3',
      title: 'Vendor Partnerships',
      description:
        'Build a dependable partnership for your hiring and resource needs through vendor empanelment and resource fulfilment arrangements.',
      illustration: laptopImg,
      featured: false,
      icon: defaultIconMap['Vendor Partnerships']
    },
    {
      id: 'srv-4',
      title: 'IT Training and Upskilling',
      description:
        'Build skills that translate into practical work. Technical learning, hands-on assignments, project exposure, and interview preparation.',
      illustration: aiImg,
      featured: false,
      icon: defaultIconMap['IT Training and Upskilling']
    },
    {
      id: 'srv-5',
      title: 'Placement and Career Support',
      description:
        'Prepare for opportunities with a clear career direction. Resume development, mock interviews, communication skills, and relevant job referrals.',
      illustration: mobileImg,
      featured: false,
      icon: defaultIconMap['Placement and Career Support']
    },
    {
      id: 'srv-6',
      title: 'IT Projects and Development',
      description:
        'Turn business requirements into practical technology solutions. Website development, web applications, software projects, testing, and maintenance.',
      illustration: uiuxImg,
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
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
            From talent acquisition to workforce administration, training, and software development, 
            we engineer solutions that deliver measurable impact.
          </p>
        </div>

        {/* 6 Modern SaaS Service Cards Grid */}
        <div className="services-grid">
          {displayServices.map((service) => (
            <ServiceCard
              key={service.id || service.title}
              service={service}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {/* Bottom Action: View All Services Button */}
        <div className="services-footer-action">
          <button
            type="button"
            className="btn-brand-outline"
            onClick={() => {
              if (onNavigate) {
                onNavigate('services')
              }
            }}
          >
            <span>View All Services</span>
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
