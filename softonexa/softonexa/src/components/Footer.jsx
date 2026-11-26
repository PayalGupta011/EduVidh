import React from 'react'
import logoImg from '../assets/eduvidh-logo.png'

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="section-container">
        <div className="footer-top-grid">
          {/* Column 1: Brand & Bio */}
          <div className="footer-col col-brand">
            <div className="footer-logo-wrap">
              <img 
                src={logoImg} 
                alt="Eduvidh Software & IT Services" 
                className="footer-logo-img" 
                style={{ height: '46px', width: 'auto', background: '#FFFFFF', padding: '6px 14px', borderRadius: '8px' }}
              />
            </div>
            <p className="footer-bio">
              Eduvidh Software & IT Services connects businesses with IT talent and helps professionals build industry-ready skills. From staffing and payroll support to vendor partnerships and project delivery.
            </p>
            <div className="footer-social-links">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-icon-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a href="mailto:contact@eduvidh.com" aria-label="Email" className="social-icon-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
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
                  href="#portfolio"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('portfolio')
                    }
                  }}
                >
                  Portfolio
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

          {/* Column 3: Services */}
          <div className="footer-col">
            <h4 className="footer-heading">Our Services</h4>
            <ul className="footer-nav-list">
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
                  IT Staffing & Recruitment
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
                  Payroll & Workforce Support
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
                  Vendor Partnerships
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
                  IT Training & Upskilling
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
                  IT Projects & Development
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="footer-col">
            <h4 className="footer-heading">Get in Touch</h4>
            <ul className="footer-contact-list">
              <li className="contact-item">
                <div className="contact-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#928DA6', fontWeight: 600 }}>Enquiries</div>
                  <a href="mailto:contact@eduvidh.com">contact@eduvidh.com</a>
                </div>
              </li>
              <li className="contact-item">
                <div className="contact-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#928DA6', fontWeight: 600 }}>Careers</div>
                  <a href="mailto:careers@eduvidh.com?subject=Career%20enquiry%20-%20Eduvidh">careers@eduvidh.com</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="footer-bottom-row">
          <div>
            © {currentYear} Eduvidh Software & IT Services. All rights reserved.
          </div>
          <div className="footer-legal-links">
            <span style={{ color: '#059669', fontWeight: 500 }}>
              Connecting Talent. Building Skills. Supporting Business.
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
