import React, { useState } from 'react'
import strokeUnderline from '../assets/stroke_underline.webp'

/**
 * 3 Core Foundation Pillars Data
 */
const foundationPillars = [
  {
    id: 'mission',
    badge: 'PURPOSE-DRIVEN',
    title: 'Our Mission',
    iconType: 'target',
    description:
      'To build impactful, scalable, and resilient digital solutions that help businesses navigate modern complexity, accelerate market growth, and lead their industries.',
    isProminent: false,
    keyPoints: [
      'High-velocity product delivery',
      'Measurable business return on investment',
      'Fault-tolerant, elastic cloud engineering'
    ]
  },
  {
    id: 'vision',
    badge: 'FUTURE OUTLOOK',
    title: 'Our Vision',
    iconType: 'vision',
    description:
      'To be the world’s most trusted software engineering partner, recognized for exceptional technical excellence, ethical partnerships, and transformative digital experiences.',
    isProminent: true,
    keyPoints: [
      'Global technology benchmark',
      'Enduring, multi-year client trust',
      'Pioneering modern tech stacks'
    ]
  },
  {
    id: 'values',
    badge: 'OUR DNA',
    title: 'Our Values',
    iconType: 'diamond',
    description:
      'Quality, Innovation, and Trust form the unbreakable foundation of Eduvidh. We hold ourselves to rigorous standards with zero compromises.',
    isProminent: false,
    keyPoints: [
      'Uncompromising code craftsmanship',
      'Radical honesty & agile transparency',
      'Continuous learning & bold innovation'
    ]
  }
]

function PillarIcon({ type }) {
  if (type === 'target') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    )
  }
  if (type === 'vision') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    )
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h12l4 6-10 12L2 9z" />
      <path d="M11 3v18" />
      <path d="M2 9h20" />
    </svg>
  )
}

export default function CoreFoundationsSection({ id = 'foundations' }) {
  const [hoveredCard, setHoveredCard] = useState(null)

  return (
    <section className="section-foundations" id={id}>
      {/* Soft Ambient Background Glow & Decorative Corners */}
      <div className="foundations-corner-shape top-left" aria-hidden="true" />
      <div className="foundations-corner-shape bottom-right" aria-hidden="true" />
      <div className="foundations-dots-matrix left" aria-hidden="true" />
      <div className="foundations-dots-matrix right" aria-hidden="true" />

      <div className="section-container">
        {/* =================================================================
            1. SECTION HEADER (Center Aligned)
            ================================================================= */}
        <div className="section-header-center">
          <div className="section-badge foundations-badge">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
            <span>CORE FOUNDATIONS</span>
          </div>

          <h2 className="section-heading foundations-heading">
            The Principles That{' '}
            <span className="foundations-highlight-word">
              <span className="text-gradient">Guide Everything</span>
              <img
                src={strokeUnderline}
                alt=""
                className="heading-stroke-underline"
                aria-hidden="true"
              />
            </span>{' '}
            We Build.
          </h2>

          <p className="section-subtitle">
            Every line of code we write and every interface we design is grounded in these three pillars.
          </p>
        </div>

        {/* =================================================================
            2. CARDS GRID (Clean, Premium, Balanced)
            ================================================================= */}
        <div className="foundations-stage-arena" role="region" aria-label="Core Foundations Pillars">
          <div className="foundations-cards-grid">
            {foundationPillars.map((pillar) => {
              const isCenter = pillar.isProminent
              const isHovered = hoveredCard === pillar.id

              return (
                <div
                  key={pillar.id}
                  className={`foundation-glass-card ${isCenter ? 'is-prominent-center' : ''} ${
                    isHovered ? 'is-hovered' : ''
                  }`}
                  onMouseEnter={() => setHoveredCard(pillar.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Card Header with Icon Box & Pill Badge */}
                  <div className="foundation-card-header-row">
                    <div className="foundation-card-icon-box">
                      <PillarIcon type={pillar.iconType} />
                    </div>
                    <span className="foundation-pill-badge">{pillar.badge}</span>
                  </div>

                  {/* Heading */}
                  <h3 className="foundation-card-title">{pillar.title}</h3>

                  {/* Description */}
                  <p className="foundation-card-desc">{pillar.description}</p>

                  {/* Subtle Divider Line */}
                  <div className="foundation-card-divider" aria-hidden="true" />

                  {/* Key Points Checklist */}
                  <ul className="foundation-points-list">
                    {pillar.keyPoints.map((point, ptIdx) => (
                      <li key={ptIdx} className="foundation-point-item">
                        <span className="foundation-check-circle" aria-hidden="true">
                          <svg
                            width="11"
                            height="11"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span className="foundation-point-text">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
