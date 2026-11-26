import React from 'react'
import MethodologyTimeline from './Methodology/MethodologyTimeline'
import './Methodology/Methodology.css'
import strokeUnderline from '../assets/stroke_underline.webp'

/**
 * 4 Trust Badges:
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
 * Premium, image-first interactive 3D timeline experience for EDUVIDH Methodology.
 */
export default function ProcessSection() {
  return (
    <section className="section-process" id="process">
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
              Deployment
              <img src={strokeUnderline} alt="" className="stroke-underline-img" />
            </span>
          </h2>
          <p className="section-subtitle">
            A structured, disciplined workflow ensuring transparency, speed, and uncompromising quality.
          </p>
        </div>

        {/* 4 Trust Badges */}
        <div className="methodology-badges-row">
          {trustBadges.map((badge) => (
            <div key={badge.id} className="method-badge-card">
              <div className="method-badge-icon">{badge.icon}</div>
              <div className="method-badge-info">
                <div className="method-badge-title">{badge.title}</div>
                <div className="method-badge-sub">{badge.subtitle}</div>
              </div>
            </div>
          ))}
        </div>

        {/* 3D Interactive Timeline */}
        <MethodologyTimeline />
      </div>
    </section>
  )
}
