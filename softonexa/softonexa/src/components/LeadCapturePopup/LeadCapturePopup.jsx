import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  User,
  Phone,
  Mail,
  Briefcase,
  MessageSquare,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ChevronDown,
  AlertCircle
} from 'lucide-react'
import { inquiriesService } from '../../services/inquiriesService'
import './LeadCapturePopup.css'

/**
 * Service options specified in requirements
 */
const SERVICE_OPTIONS = [
  'Hiring & Staffing',
  'Payroll Support',
  'Vendor Partnership',
  'Training',
  'Career Opportunities',
  'IT Projects'
]

/**
 * Validates 10-digit Indian mobile numbers (starting with 6, 7, 8, or 9)
 * Supports optional +91, 91, or 0 prefixes with or without spaces/dashes.
 */
export function validateIndianMobile(phone) {
  if (!phone) return false
  const clean = phone.replace(/[\s\-()]/g, '')
  const indianRegex = /^(?:(?:\+|0{0,2})91(\s*[\-]\s*)?|[0]?)?[6789]\d{9}$/
  return indianRegex.test(clean)
}

/**
 * Standard email validation
 */
export function validateEmail(email) {
  if (!email) return false
  const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/
  return emailRegex.test(email.trim())
}

export default function LeadCapturePopup({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  })

  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [serverError, setServerError] = useState('')

  const modalRef = useRef(null)

  // Listen for Escape key to close
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleDismiss()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Prevent background scrolling while modal is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = originalOverflow
      }
    }
  }, [isOpen])

  // Reset form when opened fresh
  useEffect(() => {
    if (isOpen) {
      setIsSuccess(false)
      setServerError('')
      setErrors({})
      setTouched({})
    }
  }, [isOpen])

  const handleDismiss = () => {
    // Record in sessionStorage so it doesn't show again this session
    try {
      sessionStorage.setItem('softonexa_lead_popup_seen', 'true')
    } catch (e) {}

    onClose()
  }

  const validateField = (field, value) => {
    let error = ''
    switch (field) {
      case 'fullName':
        if (!value.trim()) {
          error = 'Please enter your full name.'
        } else if (value.trim().length < 2) {
          error = 'Name must be at least 2 characters.'
        }
        break
      case 'phone':
        if (!value.trim()) {
          error = 'Please enter your mobile number.'
        } else if (!validateIndianMobile(value)) {
          error = 'Please enter a valid 10-digit Indian mobile number.'
        }
        break
      case 'email':
        if (!value.trim()) {
          error = 'Please enter your email address.'
        } else if (!validateEmail(value)) {
          error = 'Please enter a valid email address.'
        }
        break
      case 'service':
        if (!value) {
          error = 'Please select a service.'
        }
        break
      default:
        break
    }
    return error
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (touched[name]) {
      const err = validateField(name, value)
      setErrors((prev) => ({ ...prev, [name]: err }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const err = validateField(name, value)
    setErrors((prev) => ({ ...prev, [name]: err }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validate all required fields
    const newErrors = {
      fullName: validateField('fullName', formData.fullName),
      phone: validateField('phone', formData.phone),
      email: validateField('email', formData.email),
      service: validateField('service', formData.service)
    }

    setTouched({
      fullName: true,
      phone: true,
      email: true,
      service: true
    })

    const hasError = Object.values(newErrors).some(Boolean)
    if (hasError) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    setServerError('')

    try {
      // Direct integration with existing inquiries service
      const response = await inquiriesService.create({
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        service: formData.service,
        message: formData.message.trim(),
        source: 'Lead Capture Popup'
      })

      if (response && response.success) {
        setIsSuccess(true)
        // Mark session so popup never reopens automatically
        try {
          sessionStorage.setItem('softonexa_lead_popup_seen', 'true')
        } catch (e) {}

        // Reset fields
        setFormData({
          fullName: '',
          phone: '',
          email: '',
          service: '',
          message: ''
        })

        // Auto-dismiss after 4 seconds
        setTimeout(() => {
          onClose()
        }, 4000)
      } else {
        setServerError(response?.error || 'Failed to submit inquiry. Please try again.')
      }
    } catch (err) {
      console.error('Lead Capture Popup submission error:', err)
      setServerError('A network error occurred. Please try again or reach out directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="lead-popup-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleDismiss()
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-popup-title"
        >
          <motion.div
            ref={modalRef}
            className="lead-popup-modal"
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Close (X) Button */}
            <button
              type="button"
              className="lead-popup-close-btn"
              onClick={handleDismiss}
              aria-label="Close inquiry popup"
              title="Close (Esc)"
            >
              <X size={18} />
            </button>

            {/* Scrollable Modal Content */}
            <div className="lead-popup-body">
              {isSuccess ? (
                /* Success Message State */
                <motion.div
                  className="lead-success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="lead-success-icon-wrap">
                    <CheckCircle2 size={36} strokeWidth={2.4} />
                  </div>

                  <h3 className="lead-success-title">Thank You!</h3>

                  <p className="lead-success-message">
                    Thank You! Your inquiry has been received. Our team will contact you soon.
                  </p>

                  <button
                    type="button"
                    onClick={handleDismiss}
                    className="lead-success-btn"
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                /* Main Lead Generation Form */
                <>
                  <div className="lead-popup-header">
                    <div className="lead-popup-pill">
                      <Sparkles size={12} />
                      <span>Start Your Journey</span>
                    </div>

                    <h2 id="lead-popup-title" className="lead-popup-title">
                      Let’s Build Something Amazing!
                    </h2>

                    <p className="lead-popup-subtitle">
                      Tell us about your project. Our team will get in touch with you shortly.
                    </p>
                  </div>

                  {serverError && (
                    <div className="lead-server-error" role="alert">
                      <AlertCircle size={16} />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="lead-popup-form" noValidate>
                    {/* 1. Full Name */}
                    <div className="lead-form-group">
                      <label htmlFor="lead-fullName" className="lead-form-label">
                        <span>Full Name <span className="required-dot">*</span></span>
                      </label>
                      <div className="lead-input-wrapper">
                        <User size={16} className="lead-input-icon" />
                        <input
                          id="lead-fullName"
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Enter your full name"
                          className={`lead-input ${touched.fullName && errors.fullName ? 'has-error' : ''}`}
                          autoComplete="name"
                          required
                        />
                      </div>
                      {touched.fullName && errors.fullName && (
                        <div className="lead-form-error">
                          <AlertCircle size={12} />
                          <span>{errors.fullName}</span>
                        </div>
                      )}
                    </div>

                    {/* 2. Mobile Number */}
                    <div className="lead-form-group">
                      <label htmlFor="lead-phone" className="lead-form-label">
                        <span>Mobile Number <span className="required-dot">*</span></span>
                      </label>
                      <div className="lead-input-wrapper">
                        <Phone size={16} className="lead-input-icon" />
                        <input
                          id="lead-phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Enter your mobile number"
                          className={`lead-input ${touched.phone && errors.phone ? 'has-error' : ''}`}
                          autoComplete="tel"
                          required
                        />
                      </div>
                      {touched.phone && errors.phone && (
                        <div className="lead-form-error">
                          <AlertCircle size={12} />
                          <span>{errors.phone}</span>
                        </div>
                      )}
                    </div>

                    {/* 3. Email Address */}
                    <div className="lead-form-group">
                      <label htmlFor="lead-email" className="lead-form-label">
                        <span>Email Address <span className="required-dot">*</span></span>
                      </label>
                      <div className="lead-input-wrapper">
                        <Mail size={16} className="lead-input-icon" />
                        <input
                          id="lead-email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Enter your email address"
                          className={`lead-input ${touched.email && errors.email ? 'has-error' : ''}`}
                          autoComplete="email"
                          required
                        />
                      </div>
                      {touched.email && errors.email && (
                        <div className="lead-form-error">
                          <AlertCircle size={12} />
                          <span>{errors.email}</span>
                        </div>
                      )}
                    </div>

                    {/* 4. Select Your Service */}
                    <div className="lead-form-group">
                      <label htmlFor="lead-service" className="lead-form-label">
                        <span>Select Your Service <span className="required-dot">*</span></span>
                      </label>
                      <div className="lead-select-wrapper">
                        <Briefcase size={16} className="lead-input-icon" />
                        <select
                          id="lead-service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`lead-select ${touched.service && errors.service ? 'has-error' : ''}`}
                          required
                        >
                          <option value="" disabled>Select a service</option>
                          {SERVICE_OPTIONS.map((svc) => (
                            <option key={svc} value={svc}>
                              {svc}
                            </option>
                          ))}
                        </select>
                        <ChevronDown size={16} className="lead-select-chevron" />
                      </div>
                      {touched.service && errors.service && (
                        <div className="lead-form-error">
                          <AlertCircle size={12} />
                          <span>{errors.service}</span>
                        </div>
                      )}
                    </div>

                    {/* 5. Optional Project Details */}
                    <div className="lead-form-group">
                      <label htmlFor="lead-message" className="lead-form-label">
                        <span>Project Details</span>
                        <span className="optional-tag">Optional</span>
                      </label>
                      <div className="lead-textarea-wrapper">
                        <MessageSquare size={16} className="lead-textarea-icon" />
                        <textarea
                          id="lead-message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Briefly describe your requirements."
                          className="lead-textarea"
                          rows={3}
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="lead-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={17} className="lead-submit-spinner" />
                          <span>Submitting Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Your Inquiry</span>
                          <ArrowRight size={17} />
                        </>
                      )}
                    </button>

                    <div className="lead-form-privacy">
                      🔒 Your information is confidential. We will never share your details.
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

