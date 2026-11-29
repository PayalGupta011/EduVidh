import React, { useState } from 'react'
import '../Contact.css'
import { useAdminSettings } from '../hooks/useAdminData'
import { inquiriesService } from '../services/inquiriesService'
import strokeUnderline from '../assets/stroke_underline.webp'
import contactOfficeImg from '../assets/contact-office.webp'
import CtaSection from './CtaSection'
import Footer from './Footer'
import { ScrollReveal } from './ScrollReveal/ScrollReveal'
import {
  AnimatedHeading,
  AnimatedWord,
  AnimatedGradientWord,
  AnimatedUnderline,
  AnimatedParagraph,
  AnimatedBadge
} from './MotionTypography/MotionTypography'

/**
 * ContactHero Component
 * Matches the reference image (media_1793889369683_8a448f55.jpg) 100%:
 * - Pill badge: "● Contact Us"
 * - Heading: "Get in Touch with Softonexa" with purple brush stroke underline
 * - Subtitle: "Have a project in mind? Let's discuss and build something great together."
 * - Left Card: Office wall mockup photo + 3 contact details + Follow Us socials
 * - Right Card: "Send Us a Message" interactive form with validation & submit feedback
 */
export function ContactHero({ onNavigate, initialEnquiryType = 'Hiring & Staffing' }) {
  const settings = useAdminSettings()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: initialEnquiryType || 'Hiring & Staffing',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Listen to external pre-select events
  React.useEffect(() => {
    if (initialEnquiryType) {
      setFormData((prev) => ({ ...prev, projectType: initialEnquiryType }))
    }
  }, [initialEnquiryType])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError(false)
    try {
      await inquiriesService.create({
        fullName: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        service: formData.projectType || 'Hiring & Staffing',
        message: formData.message,
        budget: ''
      })
      setSubmitted(true)
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        projectType: 'Hiring & Staffing',
        message: ''
      })
      setTimeout(() => setSubmitted(false), 7000)
    } catch (err) {
      console.error('Failed to submit inquiry:', err)
      setSubmitError(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="contact-hero-section">
      <div className="contact-hero-container">
        {/* Header Center: Pill + Heading with Underline + Subtitle */}
        <div className="contact-header-center">
          <AnimatedBadge className="company-badge" delay={0.06}>
            <span className="badge-dot"></span>
            <span className="badge-text">Contact Us</span>
          </AnimatedBadge>

          <AnimatedHeading as="h1" className="contact-heading" delay={0.12} stagger={0.05}>
            <AnimatedWord>Let's</AnimatedWord>
            <AnimatedWord>Build</AnimatedWord>
            <AnimatedWord>Your</AnimatedWord>{' '}
            <span className="contact-brand-wrapper">
              <AnimatedGradientWord className="contact-brand-highlight" space={false}>Next Opportunity</AnimatedGradientWord>
            </span>
          </AnimatedHeading>

          <AnimatedParagraph className="contact-subtitle" delay={0.36} stagger={0.018}>
            Connect with Eduvidh for IT staffing, payroll support, vendor partnerships, training, placement assistance, or project enquiries.
          </AnimatedParagraph>
        </div>

        {/* Two-Column Grid: Contact Information Card & Send Message Card */}
        <div className="contact-grid">
          {/* =============================================================
              LEFT CARD: CONTACT INFO
              ============================================================= */}
          <div className="contact-info-card">
            <div className="contact-office-wrap">
              <img
                src={contactOfficeImg}
                alt="Eduvidh Office"
                className="contact-office-img"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="contact-items-list">
              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div className="contact-item-text">
                  <span className="contact-item-label">Email Us</span>
                  <a href={`mailto:${settings?.inquiryEmail || 'info@eduvidh.com'}`} className="contact-item-val">
                    {settings?.inquiryEmail || 'info@eduvidh.com'}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="contact-item-text">
                  <span className="contact-item-label">Business Hours</span>
                  <span className="contact-item-val">Monday - Saturday: 9:30 AM - 6:30 PM IST</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="contact-item-text">
                  <span className="contact-item-label">Address & Global Presence</span>
                  <span className="contact-item-val" style={{ fontWeight: 600, color: '#17152B' }}>
                    Bangalore, Karnataka
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                    {['Dubai', 'Singapore', 'Australia', 'USA', 'UK'].map((loc) => (
                      <span
                        key={loc}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          fontSize: '11.5px',
                          fontWeight: 600,
                          padding: '2px 9px',
                          borderRadius: '12px',
                          backgroundColor: '#F3E8FF',
                          color: '#6B21A8',
                          border: '1px solid #E9D5FF'
                        }}
                      >
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-follow-row" style={{ marginTop: '24px' }}>
              <p style={{ fontSize: '13px', color: '#6B7280', lineHeight: '1.6' }}>
                We respond promptly to company workforce requests, partnership proposals, and professional enquiries.
              </p>
            </div>
          </div>

          {/* =============================================================
              RIGHT CARD: ENQUIRY FORM
              ============================================================= */}
          <div className="contact-form-card">
            <div className="contact-form-header">
              <div className="contact-form-icon-squircle">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </div>
              <div className="contact-form-titles">
                <h3 className="contact-form-title">Send Us an Enquiry</h3>
                <p className="contact-form-desc">
                  Fill out the form below and our team will get back to you shortly.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="contact-form-body">
              {/* Row 1: Full Name & Email */}
              <div className="contact-form-row">
                <div className="contact-field-group">
                  <label htmlFor="name" className="contact-field-label">
                    Full Name <span className="required-star">*</span>
                  </label>
                  <div className="contact-input-wrapper">
                    <span className="contact-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="contact-field-group">
                  <label htmlFor="email" className="contact-field-label">
                    Email Address <span className="required-star">*</span>
                  </label>
                  <div className="contact-input-wrapper">
                    <span className="contact-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Phone Number & Company Name */}
              <div className="contact-form-row">
                <div className="contact-field-group">
                  <label htmlFor="phone" className="contact-field-label">
                    Phone Number (Optional)
                  </label>
                  <div className="contact-input-wrapper">
                    <span className="contact-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="contact-field-group">
                  <label htmlFor="company" className="contact-field-label">
                    Company Name (Optional)
                  </label>
                  <div className="contact-input-wrapper">
                    <span className="contact-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 21h18" />
                        <path d="M9 8h1" />
                        <path d="M9 12h1" />
                        <path d="M9 16h1" />
                        <path d="M14 8h1" />
                        <path d="M14 12h1" />
                        <path d="M14 16h1" />
                        <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16" />
                      </svg>
                    </span>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      placeholder="Enter company name"
                      value={formData.company}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Enquiry Type */}
              <div className="contact-field-group">
                <label htmlFor="projectType" className="contact-field-label">
                  Enquiry Type <span className="required-star">*</span>
                </label>
                <div className="contact-input-wrapper">
                  <span className="contact-input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </span>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                  >
                    <option value="Hiring & Staffing">Hiring & Staffing</option>
                    <option value="Payroll Support">Payroll Support</option>
                    <option value="Vendor Partnership">Vendor Partnership</option>
                    <option value="Training">Training</option>
                    <option value="Career Opportunities">Career Opportunities</option>
                    <option value="IT Projects">IT Projects</option>
                  </select>
                  <span className="contact-select-chevron">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Row 4: Your Message */}
              <div className="contact-field-group">
                <label htmlFor="message" className="contact-field-label">
                  Your Message <span className="required-star">*</span>
                </label>
                <div className="contact-input-wrapper">
                  <span className="contact-input-icon icon-top">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </span>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Tell us about your requirements, hiring needs, or career inquiry..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
              </div>

              {/* Row 5: Notice */}
              <p className="contact-form-notice" style={{ fontSize: '13px', color: '#6B7280', margin: '4px 0 16px 0', lineHeight: '1.5' }}>
                We will use the details you provide to respond to your enquiry.
              </p>

              {/* Row 6: Submit Button & Feedback */}
              <div className="contact-submit-row">
                <button
                  type="submit"
                  className="contact-btn-submit"
                  disabled={isSubmitting}
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Enquiry'}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>

                {submitted && (
                  <div className="contact-submit-success">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>Thank you. Your enquiry has been sent.</span>
                  </div>
                )}

                {submitError && (
                  <div className="contact-submit-error" style={{ color: '#EF4444', fontSize: '14px', marginTop: '10px' }}>
                    We could not send your enquiry. Please try again or email us directly at {settings?.inquiryEmail || 'info@eduvidh.com'}.
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * ContactSections Component
 * Dedicated extended sections for the Contact page:
 * - 4 Support & Engagement Guarantees
 * - Contact & Consultation FAQ
 * - Final Call to Action
 * - Site Footer
 */
export function ContactSections({ onNavigate }) {
  const [activeFaq, setActiveFaq] = useState(null)

  const faqs = [
    {
      q: 'What happens after I submit the contact form?',
      a: 'Our technical director reviews your inquiry within 2 to 4 hours. We evaluate project scope, technical requirements, and assemble a preliminary roadmap before reaching out to schedule a discovery call.'
    },
    {
      q: 'Do you sign Non-Disclosure Agreements (NDAs) before discussion?',
      a: 'Yes, absolutely. We treat intellectual property with enterprise confidentiality. We are happy to execute mutual NDAs before any sensitive project specifications or proprietary data are shared.'
    },
    {
      q: 'How quickly can our project development kick off?',
      a: 'Depending on the project scope and team assembly requirements, most development sprints commence within 3 to 7 business days following requirement alignment and sprint milestone finalization.'
    },
    {
      q: 'What if I only have a business concept without technical wireframes?',
      a: 'That is completely normal. Our product strategists and UI/UX designers collaborate with you from initial idea ideation through system architecture, clickable prototypes, and full production deployment.'
    }
  ]

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index)
  }

  return (
    <div className="contact-page-root">
      {/* SECTION: 4 SUPPORT & ENGAGEMENT GUARANTEES */}
      <ScrollReveal direction="up" distance={30} delay={0.04}>
        <section className="contact-guarantee-section">
          <div className="contact-guarantee-container">
            <div className="contact-guarantee-grid">
              {/* Card 1 */}
              <div className="contact-guarantee-card">
                <div className="contact-guarantee-icon-wrap">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <h4 className="contact-guarantee-title">24h Fast Response</h4>
                <p className="contact-guarantee-desc">
                  Guaranteed response to every consultation within 24 business hours from our senior team.
                </p>
              </div>

              {/* Card 2 */}
              <div className="contact-guarantee-card">
                <div className="contact-guarantee-icon-wrap">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h4 className="contact-guarantee-title">Strict NDA Protection</h4>
                <p className="contact-guarantee-desc">
                  Your ideas, trade secrets, and codebases remain 100% safe, confidential, and legally protected.
                </p>
              </div>

              {/* Card 3 */}
              <div className="contact-guarantee-card">
                <div className="contact-guarantee-icon-wrap">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h4 className="contact-guarantee-title">Direct Tech Architects</h4>
                <p className="contact-guarantee-desc">
                  Communicate directly with technical leads and senior engineers without sales middleman filters.
                </p>
              </div>

              {/* Card 4 */}
              <div className="contact-guarantee-card">
                <div className="contact-guarantee-icon-wrap">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                </div>
                <h4 className="contact-guarantee-title">Transparent Roadmap</h4>
                <p className="contact-guarantee-desc">
                  Receive clear, itemized milestone timelines and transparent deliverable pricing proposals.
                </p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION: FREQUENTLY ASKED QUESTIONS */}
      <ScrollReveal direction="up" distance={30} delay={0.04}>
        <section className="contact-faq-section">
          <div className="contact-faq-container">
            <div className="contact-faq-header">
              <span className="contact-faq-badge">Got Questions?</span>
              <h2 className="contact-faq-heading">Frequently Asked Questions</h2>
              <p className="contact-faq-desc">
                Answers to the most common questions clients ask before starting their journey with Eduvidh.
              </p>
            </div>

            <div className="contact-faq-list">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx
                return (
                  <div key={idx} className={`contact-faq-item ${isOpen ? 'active' : ''}`}>
                    <button
                      className="contact-faq-question"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <span className="contact-faq-chevron">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </button>
                    {isOpen && (
                      <div className="contact-faq-answer">
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION: FINAL CALL TO ACTION */}
      <ScrollReveal direction="up" distance={25} delay={0.04}>
        <CtaSection onNavigate={onNavigate} />
      </ScrollReveal>

      {/* SECTION: FOOTER */}
      <ScrollReveal direction="up" distance={20} delay={0.04}>
        <Footer onNavigate={onNavigate} />
      </ScrollReveal>
    </div>
  )
}

