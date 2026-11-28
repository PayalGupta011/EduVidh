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
          <div className="footer-legal-links">
            <span>IT Staffing • Payroll Support • Vendor Partnerships • Training • Placement Assistance • IT Projects</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

