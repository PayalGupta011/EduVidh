import React from 'react'
import Laptop3D from './Laptop3D'

export default function AboutSection({ onNavigate, onWatchVideo }) {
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
              Eduvidh brings recruitment, workforce support, professional training, and IT project services together under one roof. We work with companies seeking skilled professionals, staffing partners looking for collaboration, and candidates preparing for their next career opportunity.
            </p>

            <p className="about-text" style={{ marginTop: '12px' }}>
              Whether you need resources for an ongoing project, support managing a contractual workforce, or training aligned with workplace expectations, Eduvidh is ready to connect.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="highlight-title">IT Staffing & Payroll Support</h4>
                  <p className="highlight-desc">Permanent hiring, contract staffing, and end-to-end contractual workforce administration.</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="highlight-title">Industry-Ready Training</h4>
                  <p className="highlight-desc">Hands-on practical learning, guided projects, and structured interview preparation.</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="highlight-title">IT Projects & Vendor Partnerships</h4>
                  <p className="highlight-desc">Dependable resource fulfillment arrangements and high-quality software development services.</p>
                </div>
              </div>
            </div>

            <div className="about-actions-row">
              <button 
                type="button"
                className="btn-brand"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate('contact', 'Hiring & Staffing')
                  }
                }}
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
                onClick={() => {
                  if (onWatchVideo) {
                    onWatchVideo()
                  } else if (onNavigate) {
                    onNavigate('services')
                  }
                }}
                title="Watch Eduvidh Video Ad"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px' }}>
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <span>Watch Video</span>
              </button>
            </div>
          </div>

          {/* Right Column: Realistic Interactive 3D Laptop Visual */}
          <div className="about-visual-col">
            <Laptop3D />
          </div>
        </div>
      </div>
    </section>
  )
}
