import React, { useState, useEffect, useRef } from 'react'
import rocketImg from '../assets/journey-rocket.webp'
import serversImg from '../assets/journey-servers.webp'
import mobileImg from '../assets/journey-mobile.webp'
import cloudImg from '../assets/journey-cloud.webp'
import strokeUnderline from '../assets/stroke_underline.webp'

/**
 * Animated number counter component
 */
function Counter({ end, suffix = '', decimals = 0 }) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const nodeRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const startTime = performance.now()
          const duration = 1600

          const step = (now) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            // Ease out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3)
            const current = easeOut * end
            setCount(current)

            if (progress < 1) {
              requestAnimationFrame(step)
            } else {
              setCount(end)
            }
          }

          requestAnimationFrame(step)
        }
      },
      { threshold: 0.3 }
    )

    if (nodeRef.current) {
      observer.observe(nodeRef.current)
    }

    return () => observer.disconnect()
  }, [end, hasAnimated])

  return (
    <span ref={nodeRef}>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  )
}

/**
 * 4 Evolution Milestones Data
 */
const milestonesData = [
  {
    id: '2021',
    year: '2021',
    isCurrent: false,
    title: 'Company Inception',
    description:
      'Established with a dedicated core team focused on modern web engineering and custom cloud solutions.',
    illustration: rocketImg,
    alt: '3D Launching Rocket'
  },
  {
    id: '2022',
    year: '2022',
    isCurrent: false,
    title: 'Enterprise Architecture Expansion',
    description:
      'Scaled our services into high-load microservices, distributed cloud backends, and multi-tenant architectures.',
    illustration: serversImg,
    alt: '3D Server Stack'
  },
  {
    id: '2023',
    year: '2023',
    isCurrent: false,
    title: 'Mobile Engineering & UI/UX Systems',
    description:
      'Formed dedicated cross-platform mobile squads (Flutter/React Native) and design sprint systems.',
    illustration: mobileImg,
    alt: '3D Mobile UI'
  },
  {
    id: 'today',
    year: 'TODAY',
    isCurrent: true,
    title: 'Global Digital Partner',
    description:
      'Powering software transformation, AI automation, and cloud ecosystems for leading global organizations.',
    illustration: cloudImg,
    alt: '3D Cloud Ecosystem'
  }
]

export default function JourneySection({ id = 'journey' }) {
  const [activeMilestone, setActiveMilestone] = useState('today')

  return (
    <section className="section-journey" id={id}>
      {/* Soft atmospheric ambient glow & dot matrix */}
      <div className="journey-bg-glow" aria-hidden="true" />
      <div className="journey-corner-dots top-right" aria-hidden="true" />

      <div className="section-container">
        <div className="journey-layout-grid">
          {/* =================================================================
              LEFT COLUMN: Company Introduction, Heading, Description & Stats
              ================================================================= */}
          <div className="journey-left-col">
            {/* Small Badge */}
            <div className="section-badge journey-badge">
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
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
              <span>OUR JOURNEY</span>
            </div>

            {/* Main Heading */}
            <h2 className="section-heading journey-heading">
              Engineering Tomorrow's Software,{' '}
              <span className="journey-highlight-word">
                <span className="text-gradient">Today</span>.
                <img
                  src={strokeUnderline}
                  alt=""
                  className="heading-stroke-underline"
                  aria-hidden="true"
                />
              </span>
            </h2>

            {/* Lead Description */}
            <p className="journey-lead-desc">
              Eduvidh was founded with a clear objective: to bring recruitment, workforce support,
              professional training, and IT project services together under one roof.
            </p>

            {/* Supporting Paragraph */}
            <p className="journey-support-desc">
              We believe that software should not only look stunning but must be architected with
              rock-solid stability, modular scalability, and measurable business performance. Our
              multidisciplinary team blends deep engineering expertise with human-centered product
              thinking to deliver software that companies rely on every single day.
            </p>

            {/* 3 Compact Statistics Cards */}
            <div className="journey-stats-row" role="region" aria-label="Company Statistics">
              {/* Card 1: 50+ Projects Delivered */}
              <div className="journey-stat-card">
                <div className="journey-stat-icon-box" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <div className="journey-stat-body">
                  <h3 className="journey-stat-num">
                    <Counter end={50} suffix="+" />
                  </h3>
                  <span className="journey-stat-label">Projects Delivered</span>
                </div>
              </div>

              {/* Card 2: 30+ Happy Clients */}
              <div className="journey-stat-card">
                <div className="journey-stat-icon-box" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div className="journey-stat-body">
                  <h3 className="journey-stat-num">
                    <Counter end={30} suffix="+" />
                  </h3>
                  <span className="journey-stat-label">Happy Clients</span>
                </div>
              </div>

              {/* Card 3: 99.4% On-Time Sprint SLA */}
              <div className="journey-stat-card">
                <div className="journey-stat-icon-box" aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <div className="journey-stat-body">
                  <h3 className="journey-stat-num">
                    <Counter end={99.4} decimals={1} suffix="%" />
                  </h3>
                  <span className="journey-stat-label">On-Time Sprint SLA</span>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================================
              RIGHT COLUMN: Large Company Growth Timeline Container
              ================================================================= */}
          <div className="journey-right-col">
            <div className="journey-timeline-container">
              {/* Header inside the Timeline Card */}
              <div className="timeline-header-row">
                <h3 className="timeline-container-title">Eduvidh Evolution</h3>
                <div className="timeline-container-badge">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                  <span>GROWTH MILESTONES</span>
                </div>
              </div>

              {/* Vertical Timeline Structure */}
              <div className="timeline-vertical-track" role="list">
                {/* Glowing Purple Vertical Connecting Line */}
                <div className="timeline-spine-line" aria-hidden="true" />

                {/* 4 Milestones */}
                {milestonesData.map((milestone) => {
                  const isCurrent = milestone.isCurrent
                  const isHovered = activeMilestone === milestone.id

                  return (
                    <div
                      key={milestone.id}
                      className={`timeline-step-row ${isCurrent ? 'is-current' : ''} ${
                        isHovered ? 'is-active' : ''
                      }`}
                      onMouseEnter={() => setActiveMilestone(milestone.id)}
                      role="listitem"
                    >
                      {/* Left: Year Badge Pill */}
                      <div className="timeline-year-col">
                        <span className={`timeline-year-pill ${isCurrent ? 'pill-current' : ''}`}>
                          {milestone.year}
                        </span>
                      </div>

                      {/* Center: Glowing Circular Node on the Spine */}
                      <div className="timeline-node-col" aria-hidden="true">
                        <div className={`timeline-node-circle ${isCurrent ? 'node-current' : ''}`}>
                          {isCurrent && <span className="node-pulse-halo" />}
                          <span className="node-inner-dot" />
                        </div>
                      </div>

                      {/* Right: Milestone Information Card */}
                      <div className="timeline-card-col">
                        <div
                          className={`milestone-content-card ${
                            isCurrent ? 'card-featured-purple' : 'card-standard-white'
                          }`}
                        >
                          <div className="milestone-text-wrap">
                            <h4 className="milestone-card-title">{milestone.title}</h4>
                            <p className="milestone-card-desc">{milestone.description}</p>
                          </div>

                          {/* 3D Illustration Graphic */}
                          <div className="milestone-illus-box" aria-hidden="true">
                            <img
                              src={milestone.illustration}
                              alt={milestone.alt}
                              className="milestone-illus-img"
                              loading="lazy" decoding="async"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

