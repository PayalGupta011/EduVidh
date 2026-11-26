import React from 'react'

export default function TrainingCareersSection({ onOpenContact }) {
  const handleTrainingClick = () => {
    if (onOpenContact) {
      onOpenContact('Training')
    } else {
      const el = document.getElementById('contact')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleResumeClick = () => {
    // Subject per developer handoff: Career enquiry - Eduvidh
    window.location.href = 'mailto:careers@eduvidh.com?subject=Career%20enquiry%20-%20Eduvidh'
  }

  const handleCareerFormClick = () => {
    if (onOpenContact) {
      onOpenContact('Career Opportunities')
    } else {
      const el = document.getElementById('contact')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="careers" className="section-careers" style={{ padding: '90px 0', background: '#FFFFFF', position: 'relative' }}>
      <div className="section-container">
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '48px',
            alignItems: 'center'
          }}
        >
          {/* Left Column: Information & Messaging */}
          <div>
            <div 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: '9999px',
                background: '#ECFDF5',
                border: '1px solid #D1FAE5',
                color: '#064E3B',
                fontSize: '13px',
                fontWeight: 600,
                marginBottom: '20px'
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#059669' }} />
              <span>FOR STUDENTS AND PROFESSIONALS</span>
            </div>

            <h2 
              style={{
                fontSize: 'clamp(30px, 3.8vw, 44px)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#1F2937',
                marginBottom: '20px',
                letterSpacing: '-0.02em'
              }}
            >
              Build Your Skills. Prepare for Your <span style={{ color: '#059669' }}>Next Opportunity</span>.
            </h2>

            <p 
              style={{
                fontSize: '17px',
                lineHeight: 1.7,
                color: '#4B5563',
                marginBottom: '16px'
              }}
            >
              Connect your learning with real workplace expectations through practical training, guided projects, and career preparation.
            </p>

            <p 
              style={{
                fontSize: '16px',
                lineHeight: 1.7,
                color: '#4B5563',
                marginBottom: '32px'
              }}
            >
              Whether you are starting your career or strengthening your existing skills, Eduvidh can help you plan your next step.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <button
                type="button"
                onClick={handleTrainingClick}
                style={{
                  background: 'linear-gradient(135deg, #064E3B 0%, #059669 100%)',
                  color: '#FFFFFF',
                  fontSize: '15.5px',
                  fontWeight: 600,
                  padding: '14px 28px',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 6px 20px rgba(5, 150, 105, 0.25)',
                  transition: 'all 0.25s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(5, 150, 105, 0.35)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(5, 150, 105, 0.25)'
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
                onClick={handleResumeClick}
                style={{
                  background: '#FFFFFF',
                  color: '#064E3B',
                  border: '1.5px solid #059669',
                  fontSize: '15.5px',
                  fontWeight: 600,
                  padding: '13px 26px',
                  borderRadius: '9999px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  transition: 'all 0.25s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#ECFDF5'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#FFFFFF'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <span>Submit Your Resume</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Column: 3 Strategic Pillars Card Box */}
          <div 
            style={{
              background: '#F7FAF7',
              borderRadius: '24px',
              padding: '36px',
              border: '1px solid #E5E7EB',
              boxShadow: '0 10px 30px -10px rgba(6, 78, 59, 0.08)'
            }}
          >
            <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#064E3B', marginBottom: '24px' }}>
              Why Choose Eduvidh Career & Learning Support?
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#059669' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#1F2937', marginBottom: '4px' }}>Practical Technical Curriculum</h4>
                  <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: 1.5 }}>Hands-on assignments and project exposure designed around current industry technology stacks.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#059669' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#1F2937', marginBottom: '4px' }}>Interview & Resume Coaching</h4>
                  <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: 1.5 }}>Mock interviews, resume optimization, and communication readiness tailored for IT job markets.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#059669' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#1F2937', marginBottom: '4px' }}>Placement Referrals & Employer Links</h4>
                  <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: 1.5 }}>Relevant employer job referrals based on individual candidate capability and employer needs.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
