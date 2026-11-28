import React from 'react'
import strokeUnderline from '../assets/stroke_underline.webp'

export default function ForCompaniesSection({ onNavigate }) {
  return (
    <section id="companies" className="section-cta" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
      <div className="section-container">
        <div className="cta-banner-card">
          {/* Subtle Ambient Decorative Shapes */}
          <div className="cta-glow glow-1"></div>
          <div className="cta-glow glow-2"></div>
          <div className="cta-circle-art"></div>

          <div className="cta-inner-content">
            <div className="cta-badge">
              <span className="badge-pulse"></span>
              <span>FOR COMPANIES</span>
            </div>

            <h2 className="cta-title">
              Tell Us What Your{' '}
              <span className="text-gradient">Business Needs</span>.
            </h2>

            <p className="cta-description">
              Looking for skilled resources, a staffing vendor, payroll support, or a project delivery partner? 
              Share your requirements with Eduvidh. We'll discuss the skills, experience, engagement model, and timelines needed to move forward.
            </p>

            <div className="cta-btn-group">
              <button 
                type="button"
                className="btn-brand cta-btn-main"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate('contact', 'Hiring & Staffing')
                  }
                }}
              >
                <span>Share Your Requirements</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
