import React from 'react'
import Laptop3D from './Laptop3D'

export default function AboutSection({ onNavigate, onOpenContact }) {
  const handleDiscussClick = () => {
    if (onOpenContact) {
      onOpenContact('Hiring & Staffing')
    } else {
      const el = document.getElementById('contact')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleServicesClick = () => {
    const el = document.getElementById('services')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else if (onNavigate) onNavigate('services')
  }

  return (
    <section id="about" className="section-about">
      {/* Decorative ambient background glows */}
      <div className="about-bg-glow" aria-hidden="true" />

      <div className="section-container">
        <div className="about-grid">
          {/* Left Column: Content */}
          <div className="about-content">
            <div className="section-badge">
              <span className="badge-pulse" />
              <span>ABOUT EDUVIDH</span>
            </div>

            <h2 className="section-heading about-heading">
              Connecting Talent, Technology, and <span className="text-gradient">Opportunity</span>.
            </h2>

            <p className="about-text">
              Eduvidh brings recruitment, workforce support, professional training, and IT project services together under one roof.
            </p>
            <p className="about-text" style={{ marginTop: '12px' }}>
              We work with companies seeking skilled professionals, staffing partners looking for collaboration, and candidates preparing for their next career opportunity. Our approach starts with understanding your requirements and building a practical solution around them.
            </p>
            <p className="about-text" style={{ marginTop: '12px' }}>
              Whether you need resources for an ongoing project, support managing a contractual workforce, or training aligned with workplace expectations, Eduvidh is ready to connect.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="highlight-title">End-to-End Workforce Support</h4>
                  <p className="highlight-desc">From permanent hiring to contractual staffing and seamless payroll coordination.</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="highlight-title">Dependable B2B Partnerships</h4>
                  <p className="highlight-desc">Empanelled vendor collaboration with IT companies and recruitment agencies.</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="highlight-title">Workplace-Aligned Learning</h4>
                  <p className="highlight-desc">Hands-on technical upskilling and career support translating directly into real-world work.</p>
                </div>
              </div>
            </div>

            <div className="about-actions-row">
              <button 
                type="button"
                className="btn-brand"
                onClick={handleDiscussClick}
              >
                <span>Discuss Your Requirements</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              <button
                type="button"
                className="btn-watch-story"
                onClick={handleServicesClick}
              >
                <span>Explore Services →</span>
              </button>
            </div>
          </div>

          {/* Right Column: Realistic Interactive 3D Laptop Visual */}
          <div className="about-visual-column">
            <div className="about-laptop-wrapper">
              <Laptop3D />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
