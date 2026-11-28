import React from 'react'
import MethodologyTimeline from './Methodology/MethodologyTimeline'
import './Methodology/Methodology.css'
import strokeUnderline from '../assets/stroke_underline.webp'

/**
 * 4 Trust Badges from the reference image:
 * ⚡ Agile & Flexible
 * 🛡️ Enterprise-Grade
 * 🥞 Transparent Process
 * 📊 Result Driven
 */
const trustBadges = [
  {
    id: 'agile',
    title: 'Agile & Flexible',
    subtitle: 'Adaptive sprint delivery',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    )
  },
  {
    id: 'enterprise',
    title: 'Enterprise-Grade',
    subtitle: 'Zero-trust security',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    )
  },
  {
    id: 'transparent',
    title: 'Transparent Process',
    subtitle: 'Weekly demos & roadmaps',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    )
  },
  {
    id: 'results',
    title: 'Result Driven',
    subtitle: 'Measurable business ROI',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    )
  }
]

/**
 * ProcessSection Component
 * Premium, image-first interactive 3D timeline experience for SOFTONEXA Methodology.
 * - Default State: Image-only view with 6 floating 3D illustrations along ascending purple curve
 * - Hover / Click: Reveals high-readability floating card with exact stage title, number & description
 */
export default function ProcessSection() {
  return (
    <section className="section-process" id="methodology">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header-center">
          <div className="section-badge">
            <span className="badge-pulse"></span>
            <span>OUR METHODOLOGY</span>
          </div>

          <h2 className="section-heading">
            From Concept to{' '}
            <span className="method-heading-highlight">
              <span className="text-gradient">Creation</span>
              <img
                src={strokeUnderline}
                alt=""
                className="heading-stroke-underline"
                aria-hidden="true"
              />
            </span>
            .
          </h2>

          <p className="section-subtitle">
            Our systematic, agile delivery framework guarantees transparency, momentum, and
            enterprise-grade reliability at every stage.
          </p>

          {/* Interactive Hint */}
          <div className="method-interactive-hint" aria-hidden="true">
            <span className="hint-pulse-dot"></span>
            <span>Hover or tap any 3D milestone along the timeline to explore each phase</span>
          </div>
        </div>

        {/* =========================================================================
            IMAGE-FIRST INTERACTIVE 3D TIMELINE EXPERIENCE
            ========================================================================= */}
        <MethodologyTimeline />

        {/* =========================================================================
            BOTTOM TRUST METRICS ROW (Agile, Enterprise, Transparent, Result Driven)
            ========================================================================= */}
        <div className="method-trust-row" role="region" aria-label="Methodology Guarantees">
          {trustBadges.map((badge, idx) => (
            <div key={badge.id} className="method-trust-item">
              <div className="method-trust-icon-box" aria-hidden="true">
                {badge.icon}
              </div>
              <div className="method-trust-text">
                <span className="method-trust-title">{badge.title}</span>
                <span className="method-trust-sub">{badge.subtitle}</span>
              </div>
              {idx < trustBadges.length - 1 && (
                <div className="method-trust-divider" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
