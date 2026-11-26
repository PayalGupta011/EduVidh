import React from 'react'

export default function CtaSection() {
  return (
    <section className="section-cta">
      <div className="section-container">
        <div className="cta-banner-card">
          {/* Subtle Ambient Decorative Shapes */}
          <div className="cta-glow glow-1"></div>
          <div className="cta-glow glow-2"></div>
          <div className="cta-circle-art"></div>

          <div className="cta-inner-content">
            <div className="cta-badge">
              <span className="badge-pulse"></span>
              <span>GET IN TOUCH</span>
            </div>

            <h2 className="cta-title">
              Have an Idea? Let’s Make It <span className="text-gradient">Happen</span>.
            </h2>

            <p className="cta-description">
              Let’s collaborate to transform your vision into a powerful digital solution. 
              Schedule a strategy call with our senior architects today.
            </p>

            <div className="cta-btn-group">
              <button className="btn-brand cta-btn-main">
                <span>Start Your Project</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>

              <button className="btn-brand-white cta-btn-secondary">
                <span>Contact Us</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

