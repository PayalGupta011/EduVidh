import React, { useEffect } from 'react'

/**
 * ProjectCaseStudyModal
 * In-depth technical and business case study for Softonexa software projects.
 * Contains:
 * - Executive Overview & Client Stats
 * - Problem & Engineering Challenges
 * - Softonexa Solution & Architecture
 * - Key Capabilities & Deep Dive Features
 * - Full Tech Stack & Rationale
 * - Measurable Business Results
 * - Direct Project Initiation CTA
 */
export default function ProjectCaseStudyModal({ project, onClose, onNavigate }) {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const isNexStore = project.id === '01'

  const caseStudyData = isNexStore
    ? {
        subtitle: 'Engineering a High-Throughput Cloud Commerce Engine for 50,000+ Daily Transactions',
        stats: [
          { value: '50,000+', label: 'Daily Orders Processed' },
          { value: '350ms', label: 'Average Global P95 Latency' },
          { value: '99.99%', label: 'Infrastructure Availability' },
          { value: '$42M+', label: 'Annual Gross Merchandise Value' }
        ],
        problem:
          'The client’s legacy monolithic e-commerce infrastructure struggled during flash-sale spikes and international peak seasons. Concurrency bottlenecks caused cart abandonment rates to surge above 42%, while manual currency conversions and un-synced inventory led to overselling across multi-regional distribution centers.',
        solution:
          'Softonexa re-architected the entire digital commerce pipeline into a decoupled headless commerce engine. By separating the high-speed React storefront from the distributed Node.js microservices backend, we deployed automated edge caching, transactional Redis queue telemetry, and fault-tolerant Stripe payment orchestration.',
        features: [
          {
            title: 'Sub-Second Edge Rendering',
            desc: 'Multi-region CDN caching combined with incremental static regeneration yields instantaneous page transitions globally.'
          },
          {
            title: 'Real-Time Inventory Telemetry',
            desc: 'Distributed Redis pub/sub clusters synchronize stock availability across 18 international warehouses with zero lock contention.'
          },
          {
            title: 'Localized Global Checkout',
            desc: 'Automated multi-currency rate calculation, localized VAT/GST compliance, and dynamic payment gateway routing across 40+ countries.'
          },
          {
            title: 'Automated Fraud Prevention',
            desc: 'Machine learning fraud detection rules running in-flight with sub-50ms decision latency to protect revenue.'
          }
        ],
        techStack: [
          { name: 'React.js', role: 'Frontend Storefront & Component System' },
          { name: 'Node.js & Express', role: 'High-Concurrency Order Processing Microservices' },
          { name: 'AWS Cloud (ECS & Lambda)', role: 'Auto-Scaling Serverless Compute & Elastic Containers' },
          { name: 'Redis Enterprise', role: 'In-Memory Caching & Distributed Job Queues' },
          { name: 'Stripe Orchestration', role: 'Multi-Currency Global Payment Gateways' },
          { name: 'PostgreSQL', role: 'ACID-Compliant Primary Transactional Ledger' }
        ],
        results: [
          'Decreased global cart abandonment by 34% within the first 60 days of deployment.',
          'Successfully handled Black Friday traffic spike of 12,000 requests per second with zero downtime.',
          'Reduced cloud infrastructure operational spend by 28% through elastic auto-scaling clusters.',
          'Consolidated 4 disparate regional store backends into a single unified administration console.'
        ]
      }
    : {
        subtitle: 'Building a HIPAA-Compliant Telemedicine & Diagnostics Cloud for 200+ Healthcare Providers',
        stats: [
          { value: '200+', label: 'Connected Clinics & Hospitals' },
          { value: '14,800+', label: 'Monthly Tele-Consultations' },
          { value: '< 2.8 min', label: 'Automated Triage Wait Time' },
          { value: '100%', label: 'HIPAA & HITECH Compliance' }
        ],
        problem:
          'Healthcare organizations faced severe bottlenecks with fragmented appointment scheduling, unsecured video communication tools, and disconnected electronic medical record (EMR) systems. Clinicians were overburdened with administrative overhead, and patient wait times for remote specialist consultations averaged over 28 minutes.',
        solution:
          'Softonexa engineered an enterprise-grade, HIPAA-compliant Telemedicine & Clinical Diagnostics Suite. Built with Next.js, TypeScript, and WebRTC encrypted peer-to-peer pipelines, the platform delivers automated triage scheduling, real-time vital sign telemetry, and seamless integration with existing hospital EMR databases.',
        features: [
          {
            title: 'End-to-End Encrypted Video Consultations',
            desc: 'High-definition WebRTC peer-to-peer video streams with AES-256 in-transit encryption and adaptive bandwidth compression.'
          },
          {
            title: 'Automated Patient Triage & Vitals',
            desc: 'AI-assisted symptom checker prioritizes critical consultations and records live Bluetooth patient vitals directly to health records.'
          },
          {
            title: 'Unified Clinic EMR Synchronization',
            desc: 'FHIR and HL7 compliant APIs synchronize patient clinical histories seamlessly across hospital networks.'
          },
          {
            title: 'Digital E-Prescriptions & Pharmacy Dispatch',
            desc: 'Certified e-script creation with real-time pharmaceutical interaction checking and automated local dispatch.'
          }
        ],
        techStack: [
          { name: 'Next.js & TypeScript', role: 'Secure SSR Clinician & Patient Portal Interface' },
          { name: 'WebRTC Protocol', role: 'Peer-to-Peer Low-Latency Encrypted Video & Audio' },
          { name: 'Python AI & FastAPI', role: 'Predictive Diagnostic Triage & Natural Language Processing' },
          { name: 'MongoDB Atlas', role: 'HIPAA-Compliant Encrypted Medical Record Datastore' },
          { name: 'AWS HealthLake & S3', role: 'HIPAA-Certified Cloud Infrastructure & Vitals Archival' },
          { name: 'Socket.io & WebSockets', role: 'Sub-10ms Real-Time Chat & Patient Queue State' }
        ],
        results: [
          'Cut patient pre-consultation wait times from 28 minutes down to an average of 2.8 minutes.',
          'Over 200 clinics onboarded with zero security breaches or compliance infractions.',
          'Improved clinician documentation efficiency by 45% using voice-assisted automated notes.',
          'Achieved 99.4% positive patient satisfaction score across 45,000+ completed appointments.'
        ]
      }

  return (
    <div className="case-study-modal-overlay" onClick={onClose}>
      <div
        className="case-study-dialog"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} Case Study`}
      >
        {/* Top Header */}
        <div className="case-study-top-bar">
          <div className="case-study-badge-wrap">
            <span className="case-study-pill">{project.category}</span>
          </div>
          <button className="case-study-close-btn" onClick={onClose} aria-label="Close case study">
            ✕
          </button>
        </div>

        {/* Hero Section */}
        <div className="case-study-hero">
          <h2 className="case-study-title">{project.title}</h2>
          <p className="case-study-subtitle">{caseStudyData.subtitle}</p>

          {/* Metric Stats Banner */}
          <div className="case-study-stats-grid">
            {caseStudyData.stats.map((stat, idx) => (
              <div key={idx} className="case-study-stat-card">
                <div className="case-study-stat-value">{stat.value}</div>
                <div className="case-study-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="case-study-body">
          {/* Challenge & Solution Grid */}
          <div className="case-study-section-grid">
            <div className="case-study-block challenge-block">
              <div className="block-header">
                <div className="block-icon challenge-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <h3>The Challenge & Bottlenecks</h3>
              </div>
              <p>{caseStudyData.problem}</p>
            </div>

            <div className="case-study-block solution-block">
              <div className="block-header">
                <div className="block-icon solution-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3>The Eduvidh Solution</h3>
              </div>
              <p>{caseStudyData.solution}</p>
            </div>
          </div>

          {/* Key Capabilities */}
          <div className="case-study-features-section">
            <h3 className="section-subheading">Key System Capabilities</h3>
            <div className="case-study-features-grid">
              {caseStudyData.features.map((feat, idx) => (
                <div key={idx} className="feature-item-card">
                  <div className="feature-item-indicator" />
                  <div>
                    <h4 className="feature-item-title">{feat.title}</h4>
                    <p className="feature-item-desc">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Architecture */}
          <div className="case-study-tech-section">
            <h3 className="section-subheading">Technology Architecture</h3>
            <div className="case-study-tech-grid">
              {caseStudyData.techStack.map((tech, idx) => (
                <div key={idx} className="tech-spec-card">
                  <div className="tech-spec-name">{tech.name}</div>
                  <div className="tech-spec-role">{tech.role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Measurable Results */}
          <div className="case-study-results-section">
            <h3 className="section-subheading">Measurable Business Impact</h3>
            <div className="results-list">
              {caseStudyData.results.map((res, idx) => (
                <div key={idx} className="result-row">
                  <div className="result-check">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span>{res}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Action CTA */}
          <div className="case-study-footer-cta">
            <div className="footer-cta-text">
              <h4>Ready to build high-performance software like this?</h4>
              <p>Let's collaborate to architect your custom enterprise digital solution.</p>
            </div>
            <button
              type="button"
              className="case-study-cta-btn"
              onClick={() => {
                onClose()
                if (onNavigate) {
                  onNavigate('contact')
                } else {
                  const el = document.getElementById('contact')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              <span>Start Your Project</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

