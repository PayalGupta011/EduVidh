import React from 'react'

export default function ForCompaniesSection({ onOpenContact }) {
  const handleShareClick = () => {
    if (onOpenContact) {
      onOpenContact('Hiring & Staffing')
    } else {
      const el = document.getElementById('contact')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="companies" className="section-companies" style={{ padding: '90px 0', background: '#F7FAF7', position: 'relative' }}>
      <div className="section-container">
        <div 
          className="companies-banner-card"
          style={{
            background: 'linear-gradient(135deg, #064E3B 0%, #043d2e 60%, #022c21 100%)',
            borderRadius: '28px',
            padding: '64px 48px',
            color: '#FFFFFF',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 20px 50px -10px rgba(6, 78, 59, 0.25)',
            border: '1px solid rgba(110, 231, 183, 0.2)'
          }}
        >
          {/* Subtle decorative glowing background shapes */}
          <div 
            style={{
              position: 'absolute',
              top: '-80px',
              right: '-80px',
              width: '320px',
              height: '320px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(110, 231, 183, 0.25) 0%, transparent 70%)',
              pointerEvents: 'none'
            }} 
          />
          <div 
            style={{
              position: 'absolute',
              bottom: '-60px',
              left: '-60px',
              width: '240px',
              height: '240px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(5, 150, 105, 0.2) 0%, transparent 70%)',
              pointerEvents: 'none'
            }} 
          />

          <div style={{ maxWidth: '820px', position: 'relative', zIndex: 1 }}>
            <div 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: '9999px',
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(110, 231, 183, 0.35)',
                color: '#6EE7B7',
                fontSize: '13px',
                fontWeight: 600,
                marginBottom: '20px',
                backdropFilter: 'blur(10px)'
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6EE7B7' }} />
              <span>FOR ENTERPRISES & IT PARTNERS</span>
            </div>

            <h2 
              style={{
                fontSize: 'clamp(30px, 4vw, 46px)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#FFFFFF',
                marginBottom: '20px',
                letterSpacing: '-0.02em'
              }}
            >
              Tell Us What Your Business Needs
            </h2>

            <p 
              style={{
                fontSize: '17px',
                lineHeight: 1.7,
                color: '#E5E7EB',
                marginBottom: '16px',
                fontWeight: 400
              }}
            >
              Looking for skilled resources, a staffing vendor, payroll support, or a project delivery partner?
            </p>

            <p 
              style={{
                fontSize: '16px',
                lineHeight: 1.7,
                color: '#D1FAE5',
                marginBottom: '36px',
                fontWeight: 400
              }}
            >
              Share your requirements with Eduvidh. We'll discuss the skills, experience, engagement model, and timelines needed to move forward.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <button
                type="button"
                onClick={handleShareClick}
                style={{
                  background: '#059669',
                  color: '#FFFFFF',
                  fontSize: '16px',
                  fontWeight: 600,
                  padding: '15px 34px',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 8px 24px rgba(5, 150, 105, 0.35)',
                  transition: 'all 0.25s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#047857'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#059669'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <span>Share Your Requirements</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
