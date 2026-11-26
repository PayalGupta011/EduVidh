import React, { useState } from 'react'
import { inquiriesService } from '../services/inquiriesService'

const ENQUIRY_OPTIONS = [
  'Hiring & Staffing',
  'Payroll Support',
  'Vendor Partnership',
  'Training',
  'Career Opportunities',
  'IT Projects'
]

export default function ContactSection({ selectedCategory, onSelectCategory }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    enquiryType: selectedCategory || 'Hiring & Staffing',
    message: ''
  })

  // Sync if parent updates selectedCategory
  React.useEffect(() => {
    if (selectedCategory) {
      setFormData((prev) => ({ ...prev, enquiryType: selectedCategory }))
    }
  }, [selectedCategory])

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' | 'error' | null

  const validate = () => {
    const errs = {}
    if (!formData.fullName.trim()) {
      errs.fullName = 'Full name is required'
    }
    if (!formData.email.trim()) {
      errs.email = 'Email address is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address'
    }
    if (!formData.enquiryType) {
      errs.enquiryType = 'Please select an enquiry type'
    }
    if (!formData.message.trim()) {
      errs.message = 'Please provide a message or requirements summary'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate() || isSubmitting) return

    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const res = await inquiriesService.create({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        company: formData.companyName.trim(),
        service: formData.enquiryType,
        message: formData.message.trim()
      })

      if (res && res.success !== false) {
        setSubmitStatus('success')
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          companyName: '',
          enquiryType: 'Hiring & Staffing',
          message: ''
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (err) {
      console.error('Inquiry submission error:', err)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="section-contact" style={{ padding: '90px 0', background: '#FFFFFF', position: 'relative' }}>
      <div className="section-container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 50px auto' }}>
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
              marginBottom: '16px'
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#059669' }} />
            <span>CONTACT US</span>
          </div>

          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, color: '#1F2937', marginBottom: '16px', letterSpacing: '-0.02em' }}>
            Let's Build Your <span style={{ color: '#059669' }}>Next Opportunity</span>
          </h2>

          <p style={{ fontSize: '16.5px', color: '#4B5563', lineHeight: 1.65 }}>
            Connect with Eduvidh for IT staffing, payroll support, vendor partnerships, training, placement assistance, or project enquiries.
          </p>
        </div>

        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'start'
          }}
        >
          {/* Left Column: Direct Contacts & Value Props */}
          <div 
            style={{
              background: '#F7FAF7',
              borderRadius: '24px',
              padding: '40px 32px',
              border: '1px solid #E5E7EB'
            }}
          >
            <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#064E3B', marginBottom: '16px' }}>
              Get in Touch with Eduvidh
            </h3>
            <p style={{ fontSize: '15px', color: '#4B5563', lineHeight: 1.6, marginBottom: '32px' }}>
              Whether you are an enterprise looking to hire top tech talent, an IT vendor seeking partnership, or a candidate preparing for the next step, our team is ready to assist.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#ECFDF5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase' }}>General & Business Enquiries</div>
                  <a href="mailto:contact@eduvidh.com" style={{ fontSize: '16px', fontWeight: 700, color: '#064E3B', textDecoration: 'none' }}>
                    contact@eduvidh.com
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#ECFDF5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase' }}>Careers & Resume Submissions</div>
                  <a href="mailto:careers@eduvidh.com?subject=Career%20enquiry%20-%20Eduvidh" style={{ fontSize: '16px', fontWeight: 700, color: '#059669', textDecoration: 'none' }}>
                    careers@eduvidh.com
                  </a>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '36px', padding: '20px', background: '#FFFFFF', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
              <div style={{ fontWeight: 600, color: '#064E3B', fontSize: '14.5px', marginBottom: '6px' }}>⚡ Fast Response SLA</div>
              <p style={{ fontSize: '13.5px', color: '#4B5563', lineHeight: 1.5, margin: 0 }}>
                Our corporate relations and recruitment leads respond to all verified inquiries within 24 business hours.
              </p>
            </div>
          </div>

          {/* Right Column: Working Enquiry Form */}
          <div 
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '36px 32px',
              border: '1px solid #E5E7EB',
              boxShadow: '0 10px 30px -10px rgba(6, 78, 59, 0.08)'
            }}
          >
            <form onSubmit={handleSubmit} noValidate>
              {/* Status Notifications */}
              {submitStatus === 'success' && (
                <div 
                  style={{
                    background: '#ECFDF5',
                    border: '1.5px solid #059669',
                    color: '#064E3B',
                    padding: '16px 20px',
                    borderRadius: '12px',
                    marginBottom: '24px',
                    fontWeight: 600,
                    fontSize: '15px'
                  }}
                >
                  ✓ Thank you. Your enquiry has been sent.
                </div>
              )}

              {submitStatus === 'error' && (
                <div 
                  style={{
                    background: '#FEF2F2',
                    border: '1.5px solid #EF4444',
                    color: '#991B1B',
                    padding: '16px 20px',
                    borderRadius: '12px',
                    marginBottom: '24px',
                    fontSize: '14.5px'
                  }}
                >
                  We could not send your enquiry. Please try again or email us directly at <a href="mailto:contact@eduvidh.com" style={{ textDecoration: 'underline', fontWeight: 700 }}>contact@eduvidh.com</a>.
                </div>
              )}

              {/* Form Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 600, color: '#1F2937', marginBottom: '6px' }}>
                    Full Name <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma"
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      border: errors.fullName ? '1.5px solid #EF4444' : '1px solid #D1D5DB',
                      fontSize: '14.5px',
                      outline: 'none',
                      fontFamily: 'inherit'
                    }}
                  />
                  {errors.fullName && <p style={{ color: '#EF4444', fontSize: '12px', marginTop: '4px' }}>{errors.fullName}</p>}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 600, color: '#1F2937', marginBottom: '6px' }}>
                    Email Address <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. rahul@company.com"
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      border: errors.email ? '1.5px solid #EF4444' : '1px solid #D1D5DB',
                      fontSize: '14.5px',
                      outline: 'none',
                      fontFamily: 'inherit'
                    }}
                  />
                  {errors.email && <p style={{ color: '#EF4444', fontSize: '12px', marginTop: '4px' }}>{errors.email}</p>}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 600, color: '#1F2937', marginBottom: '6px' }}>
                    Phone Number <span style={{ color: '#6B7280', fontSize: '12px', fontWeight: 400 }}>(Optional)</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98765 43210"
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      border: '1px solid #D1D5DB',
                      fontSize: '14.5px',
                      outline: 'none',
                      fontFamily: 'inherit'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 600, color: '#1F2937', marginBottom: '6px' }}>
                    Company / Organization <span style={{ color: '#6B7280', fontSize: '12px', fontWeight: 400 }}>(Optional)</span>
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="e.g. TechCorp Solutions"
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      border: '1px solid #D1D5DB',
                      fontSize: '14.5px',
                      outline: 'none',
                      fontFamily: 'inherit'
                    }}
                  />
                </div>
              </div>

              {/* Enquiry Type Selector */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 600, color: '#1F2937', marginBottom: '8px' }}>
                  Enquiry Type <span style={{ color: '#EF4444' }}>*</span>
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' }}>
                  {ENQUIRY_OPTIONS.map((opt) => {
                    const isSelected = formData.enquiryType === opt
                    return (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, enquiryType: opt }))
                          if (onSelectCategory) onSelectCategory(opt)
                        }}
                        style={{
                          padding: '10px 12px',
                          borderRadius: '8px',
                          border: isSelected ? '1.5px solid #059669' : '1px solid #E5E7EB',
                          background: isSelected ? '#ECFDF5' : '#FFFFFF',
                          color: isSelected ? '#064E3B' : '#374151',
                          fontSize: '13px',
                          fontWeight: isSelected ? 700 : 500,
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Message */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 600, color: '#1F2937', marginBottom: '6px' }}>
                  Message & Specific Requirements <span style={{ color: '#EF4444' }}>*</span>
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about the roles, skills, payroll scope, training needs, or project deliverables you are looking for..."
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: errors.message ? '1.5px solid #EF4444' : '1px solid #D1D5DB',
                    fontSize: '14.5px',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit'
                  }}
                />
                {errors.message && <p style={{ color: '#EF4444', fontSize: '12px', marginTop: '4px' }}>{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  width: '100%',
                  background: isSubmitting ? '#9CA3AF' : 'linear-gradient(135deg, #064E3B 0%, #059669 100%)',
                  color: '#FFFFFF',
                  fontSize: '16px',
                  fontWeight: 700,
                  padding: '14px',
                  borderRadius: '10px',
                  border: 'none',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  boxShadow: '0 6px 20px rgba(5, 150, 105, 0.25)',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                {isSubmitting ? 'Sending...' : 'Send Enquiry'}
              </button>

              {/* Form Footnote per PDF */}
              <p style={{ fontSize: '12.5px', color: '#6B7280', textAlign: 'center', marginTop: '12px', marginBottom: 0 }}>
                We will use the details you provide to respond to your enquiry.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
