import React from 'react'
import { useAdminSettings } from '../hooks/useAdminData'
import logoImg from '../assets/eduvidh_logo_dark_footer.webp'

export default function Footer({ onNavigate }) {
  const settings = useAdminSettings()
  return (
    <footer className="site-footer">
      <div className="section-container">
        <div className="footer-top-grid">
          {/* Column 1: Brand & Bio */}
          <div className="footer-col col-brand">
            <div className="footer-logo-wrap">
              <img 
                src={logoImg} 
                alt="Eduvidh" 
                className="footer-logo-img" 
                style={{ height: '56px', width: 'auto', objectFit: 'contain' }}
              />
            </div>
            <p className="footer-bio">
              Eduvidh - Connecting Talent. Building Skills. Supporting Business.
              We provide comprehensive IT staffing, payroll support, vendor partnerships, professional training, and IT project services.
            </p>
            <div className="footer-services-summary" style={{ fontSize: '13px', color: '#6B7280', marginTop: '12px', lineHeight: '1.6' }}>
              IT Staffing • Payroll Support • Vendor Partnerships • Training • Placement Assistance • IT Projects
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-nav-list">
              <li>
                <a 
                  href="#home" 
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('home')
                    }
                  }}
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#about"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('about')
                    }
                  }}
                >
                  About Us
                </a>
              </li>
              <li>
                <a 
                  href="#services"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('services')
                    }
                  }}
                >
                  Our Services
                </a>
              </li>
              <li>
                <a 
                  href="#companies"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('companies')
                    }
                  }}
                >
                  For Companies
                </a>
              </li>
              <li>
                <a 
                  href="#careers"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('careers')
                    }
                  }}
                >
                  Training & Careers
                </a>
              </li>
              <li>
                <a 
                  href="#process"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('process')
                    }
                  }}
                >
                  How We Work
                </a>
              </li>
              <li>
                <a 
                  href="#contact"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('contact')
                    }
                  }}
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="footer-col">
            <h4 className="footer-heading">Our Services</h4>
            <ul className="footer-nav-list">
              <li><a href="#services" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('contact', 'IT Staffing and Recruitment') }}>IT Staffing & Recruitment</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('contact', 'Payroll and Workforce Support') }}>Payroll & Workforce Support</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('contact', 'Vendor Partnerships') }}>Vendor Partnerships</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('contact', 'IT Training and Upskilling') }}>IT Training & Upskilling</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('contact', 'Placement and Career Support') }}>Placement & Career Support</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('contact', 'IT Projects and Development') }}>IT Projects & Development</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="footer-col col-contact">
            <h4 className="footer-heading">Get in Touch</h4>
            <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '14px', lineHeight: '1.6' }}>
              Have requirements or inquiries? Connect with our team today.
            </p>
            <ul className="footer-contact-list">
              <li className="contact-item">
                <span className="contact-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="2.2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </span>
                <a href={`mailto:${settings?.inquiryEmail || 'info@eduvidh.com'}`}>
                  {settings?.inquiryEmail || 'info@eduvidh.com'}
                </a>
              </li>
              <li className="contact-item" style={{ alignItems: 'flex-start', marginTop: '10px' }}>
                <span className="contact-icon" style={{ marginTop: '2px' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <span style={{ fontSize: '13.5px', color: '#FFFFFF', fontWeight: 600 }}>
                    Bangalore, Karnataka
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '4px' }}>
                    {['Dubai', 'Singapore', 'Australia', 'USA', 'UK'].map((loc) => (
                      <span
                        key={loc}
                        style={{
                          fontSize: '11px',
                          color: '#C084FC',
                          background: 'rgba(192, 132, 252, 0.12)',
                          padding: '2px 8px',
                          borderRadius: '10px',
                          fontWeight: 500,
                          border: '1px solid rgba(192, 132, 252, 0.25)'
                        }}
                      >
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            </ul>
            <div style={{ marginTop: '16px' }}>
              <button
                type="button"
                className="btn-brand"
                style={{ padding: '8px 18px', fontSize: '13px' }}
                onClick={() => onNavigate && onNavigate('contact')}
              >
                <span>Send Enquiry</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-row">
          <div className="copyright-txt">
            © {new Date().getFullYear()} {settings?.companyName || 'Eduvidh'}. All rights reserved.
          </div>
          <div className="footer-legal-links" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
            <span style={{ color: '#E9D5FF', fontWeight: 500, fontSize: '13px' }}>
              Locations: Bangalore, Karnataka • Dubai • Singapore • Australia • USA • UK
            </span>
            <span style={{ fontSize: '12px', opacity: 0.8 }}>
              IT Staffing • Payroll Support • Vendor Partnerships • Training • Placement Assistance • IT Projects
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

