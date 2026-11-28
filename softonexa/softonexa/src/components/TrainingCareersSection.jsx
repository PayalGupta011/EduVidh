import React from 'react'
import aboutVisual from '../assets/about-visual.webp'
import { AboutHeroOrbitalMotion } from './AboutPage'

export default function TrainingCareersSection({ onNavigate }) {
  return (
    <section id="careers" className="section-about" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
      <div className="about-bg-glow" aria-hidden="true" />

      <div className="section-container">
        <div className="about-grid" style={{ alignItems: 'center' }}>
          {/* Left Column: Content */}
          <div className="about-content">
            <div className="section-badge">
              <span className="badge-pulse" />
              <span>FOR STUDENTS AND PROFESSIONALS</span>
            </div>

            <h2 className="section-heading about-heading">
              Build Your Skills. Prepare for Your{' '}
              <span className="text-gradient">Next Opportunity</span>.
            </h2>

            <p className="about-text">
              Connect your learning with real workplace expectations through practical training, guided projects, and career preparation.
            </p>

            <p className="about-text" style={{ marginTop: '14px' }}>
              Whether you are starting your career or strengthening your existing skills, Eduvidh can help you plan your next step.
            </p>

            <div className="about-highlights" style={{ marginTop: '24px' }}>
              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="highlight-title">Practical Technical Learning</h4>
                  <p className="highlight-desc">Hands-on assignments, project exposure, and real-world tools that employers expect.</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="highlight-title">Placement & Career Preparation</h4>
                  <p className="highlight-desc">Resume development, mock interviews, communication coaching, and relevant job referrals.</p>
                </div>
              </div>
            </div>

            <div className="about-actions-row" style={{ marginTop: '32px' }}>
              <button 
                type="button"
                className="btn-brand"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate('contact', 'Training')
                  }
                }}
              >
                <span>Enquire About Training</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              <button
                type="button"
                className="btn-watch-story"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate('contact', 'Career Opportunities')
                  }
                }}
              >
                <span>Send a Career Enquiry</span>
              </button>
            </div>
          </div>

          {/* Right Column: Visual Stage with 3D Display & Orbital Energy Rings */}
          <div className="about-hero-visual">
            <div className="about-visual-stage">
              <img 
                src={aboutVisual} 
                alt="Eduvidh Technical Training and Career Upskilling Visual" 
                className="about-showcase-img" 
                loading="lazy"
                decoding="async"
              />
              <AboutHeroOrbitalMotion />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
