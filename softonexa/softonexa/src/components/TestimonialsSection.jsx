import React, { useState, useEffect, useRef } from 'react'
import { useAdminTestimonials } from '../hooks/useAdminData'
import elenaAvatar from '../assets/testimonial-elena.webp'
import marcusAvatar from '../assets/testimonial-marcus.webp'
import priyaAvatar from '../assets/testimonial-priya.webp'
import stethBadge from '../assets/testimonial-steth.webp'
import strokeUnderline from '../assets/stroke_underline.webp'

/**
 * Client Testimonials Data
 */
const testimonialsData = [
  {
    id: 1,
    name: 'Elena Rostova',
    role: 'Head of Product',
    company: 'Novus MedTech Solutions',
    avatar: elenaAvatar,
    rating: 5,
    verified: true,
    hasSteth: true,
    content:
      'The level of engineering rigor and architectural insight the Eduvidh team brought to our telemedicine portal was extraordinary. They delivered 3 weeks ahead of schedule and passed all HIPAA security audits.'
  },
  {
    id: 2,
    name: 'Marcus Hill',
    role: 'CTO',
    company: 'Marketly AI',
    avatar: marcusAvatar,
    rating: 5,
    verified: true,
    hasSteth: false,
    content:
      'Eduvidh helped us scale our platform to 100K+ daily users. Their performance and reliability were outstanding.'
  },
  {
    id: 3,
    name: 'Priya Desai',
    role: 'Founder',
    company: 'HealthSync',
    avatar: priyaAvatar,
    rating: 5,
    verified: true,
    hasSteth: false,
    content:
      'A truly dependable tech partner. Their product thinking, clean execution, and proactive communication made a big difference.'
  }
]

/**
 * Bottom 3 Statistics Data
 */
const testimonialStats = [
  {
    id: 'clients',
    value: '500+',
    label: 'Happy Clients',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    id: 'rating',
    value: '4.9/5',
    label: 'Average Rating',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
      </svg>
    )
  },
  {
    id: 'delivery',
    value: '100%',
    label: 'On-Time Delivery',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    )
  }
]

export default function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartXRef = useRef(null)

  const dynamicTestimonials = useAdminTestimonials()

  const fallbackAvatarMap = {
    'Elena Rostova': elenaAvatar,
    'Marcus Hill': marcusAvatar,
    'Priya Desai': priyaAvatar
  }

  const testimonials =
    dynamicTestimonials && dynamicTestimonials.length > 0
      ? dynamicTestimonials.map((t, idx) => ({
          ...t,
          avatar: t.avatar || fallbackAvatarMap[t.name] || elenaAvatar,
          hasSteth: idx === 0
        }))
      : testimonialsData

  const total = testimonials.length

  // Autoplay functionality: switches every 5 seconds, pauses on hover
  useEffect(() => {
    if (isPaused || total <= 1) return
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total)
    }, 5000)
    return () => clearInterval(timer)
  }, [isPaused, total])

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? total - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % total)
  }

  // Touch Swipe Handlers for Mobile
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return
    const touchEndX = e.changedTouches[0].clientX
    const diff = touchStartXRef.current - touchEndX
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext()
      } else {
        handlePrev()
      }
    }
    touchStartXRef.current = null
  }

  /**
   * Determine 3D card slot: 'center', 'left', or 'right'
   */
  const getCardSlot = (idx) => {
    if (idx === activeIdx) return 'center'
    if (idx === (activeIdx - 1 + total) % total) return 'left'
    if (idx === (activeIdx + 1) % total) return 'right'
    return 'hidden'
  }

  return (
    <section className="section-testimonials" id="testimonials">
      {/* Curved lavender ambient shapes in corners */}
      <div className="test-corner-shape top-left" aria-hidden="true" />
      <div className="test-corner-shape bottom-right" aria-hidden="true" />
      <div className="test-dot-grid" aria-hidden="true" />

      <div className="section-container">
        {/* Centered Section Header */}
        <div className="section-header-center">
          <div className="section-badge">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>TESTIMONIALS</span>
          </div>

          <h2 className="section-heading">
            Trusted Through{' '}
            <span className="test-heading-highlight">
              <span className="text-gradient">Experience</span>
              <img
                src={strokeUnderline}
                alt=""
                className="heading-stroke-underline"
                aria-hidden="true"
              />
            </span>
            .
          </h2>

          <p className="section-subtitle">
            Hear from founders, directors, and technology leaders who rely on Eduvidh for
            mission-critical software.
          </p>
        </div>

        {/* 3D Interactive Carousel Arena */}
        <div
          className="test-carousel-stage"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="region"
          aria-label="3D Client Testimonials Carousel"
        >
          {/* Navigation Arrows: Left & Right */}
          <button
            type="button"
            className="test-nav-arrow left"
            onClick={handlePrev}
            aria-label="Previous Testimonial"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            type="button"
            className="test-nav-arrow right"
            onClick={handleNext}
            aria-label="Next Testimonial"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* 3D Cards Track */}
          <div className="test-cards-track">
            {testimonials.map((item, idx) => {
              const slot = getCardSlot(idx)
              const isCenter = slot === 'center'

              return (
                <div
                  key={item.id}
                  className={`test-3d-card slot-${slot}`}
                  onClick={() => {
                    if (!isCenter) setActiveIdx(idx)
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${item.name} Testimonial`}
                  aria-hidden={!isCenter}
                >
                  {/* Floating Purple Quotation Mark Icon at Top Center */}
                  {isCenter && (
                    <div className="test-quote-pill" aria-hidden="true">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>
                  )}

                  {/* Top Rating Row: 5 Golden Stars + Verified Client Badge */}
                  <div className="test-card-top-row">
                    <div className="test-stars-row" aria-label={`${item.rating} out of 5 stars`}>
                      {[...Array(item.rating)].map((_, starI) => (
                        <svg
                          key={starI}
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="#FFB800"
                          stroke="#FFB800"
                          strokeWidth="1"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </div>

                    {item.verified && (
                      <span className="test-verified-badge">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>Verified Client</span>
                      </span>
                    )}
                  </div>

                  {/* Main Italic Testimonial Quote */}
                  <blockquote className="test-card-quote">
                    “{item.content}”
                  </blockquote>

                  {/* Author Row & Optional 3D Stethoscope / Health Badge */}
                  <div className="test-card-bottom-row">
                    <div className="test-author-info">
                      <div className="test-avatar-ring">
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="test-avatar-img"
                          loading="lazy" decoding="async"
                        />
                      </div>
                      <div className="test-author-details">
                        <h3 className="test-author-name">{item.name}</h3>
                        <p className="test-author-role">
                          {item.role} •{' '}
                          <span className="test-author-company">{item.company}</span>
                        </p>
                      </div>
                    </div>

                    {/* 3D Stethoscope Badge on Main Card */}
                    {isCenter && item.hasSteth && (
                      <div className="test-steth-badge-wrap" aria-hidden="true">
                        <img
                          src={stethBadge}
                          alt=""
                          className="test-steth-img"
                          loading="lazy" decoding="async"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Clickable Pagination Indicators Below Carousel */}
          <div className="test-pagination-row" role="tablist" aria-label="Testimonial slides">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`test-page-pill ${i === activeIdx ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(i)}
                role="tab"
                aria-selected={i === activeIdx}
                aria-label={`Jump to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* =========================================================================
            BOTTOM 3 HORIZONTAL STATISTICS
            500+ Happy Clients | 4.9/5 Average Rating | 100% On-Time Delivery
            ========================================================================= */}
        <div className="test-stats-row" role="region" aria-label="Client Trust Metrics">
          {testimonialStats.map((stat, idx) => (
            <div key={stat.id} className="test-stat-item">
              <div className="test-stat-icon-box" aria-hidden="true">
                {stat.icon}
              </div>
              <div className="test-stat-text-box">
                <span className="test-stat-value">{stat.value}</span>
                <span className="test-stat-label">{stat.label}</span>
              </div>
              {idx < testimonialStats.length - 1 && (
                <div className="test-stat-divider" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
