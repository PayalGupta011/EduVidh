import React, { useState } from 'react'
import strokeUnderline from '../assets/stroke_underline.webp'

/**
 * 4 Engineering Discipline & Process Stages
 * Matches reference image: media_1793908469478_d7034d6d.jpg
 * Stage 03 (Agile Transparency) is prominently highlighted with a glowing deep purple gradient.
 */
const disciplineStages = [
  {
    id: 'architecture',
    number: '01',
    stageLabel: 'STAGE 01',
    title: 'Architectural Rigor',
    description:
      'We engineer scalable, clean architectures designed to handle exponential data and user growth without rewrites.',
    isHighlighted: false,
    tag: 'System Architecture'
  },
  {
    id: 'design',
    number: '02',
    stageLabel: 'STAGE 02',
    title: 'Obsessive Design',
    description:
      'From micro-interactions to information architecture, every screen is crafted for frictionless delight.',
    isHighlighted: false,
    tag: 'UI/UX Prototypes'
  },
  {
    id: 'agile',
    number: '03',
    stageLabel: 'STAGE 03',
    title: 'Agile Transparency',
    description:
      'Live staging links, weekly sprint reviews, and direct developer communication with no bureaucratic layers.',
    isHighlighted: true,
    tag: 'Sprint Delivery'
  },
  {
    id: 'security',
    number: '04',
    stageLabel: 'STAGE 04',
    title: 'Security by Default',
    description:
      'Enterprise security hardening, zero-trust protocols, and proactive vulnerability scanning baked into every build.',
    isHighlighted: false,
    tag: 'Enterprise SLA'
  }
]

function StageIcon({ id, isHighlighted }) {
  const strokeColor = isHighlighted ? '#FFFFFF' : '#059669'

  if (id === 'architecture') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    )
  }

  if (id === 'design') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <circle cx="7" cy="7" r="1" fill={strokeColor} />
        <circle cx="10" cy="7" r="1" fill={strokeColor} />
      </svg>
    )
  }

  if (id === 'agile') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    )
  }

  // Security
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <circle cx="12" cy="11" r="2" />
      <path d="M12 13v3" />
    </svg>
  )
}

export default function EngineeringDisciplineSection({
  id = 'engineering-discipline',
  badgeText = 'HOW WE WORK',
  headingLead = 'Built on Modern',
  headingAccent = 'Engineering Discipline.',
  subtitle = 'The collaborative principles that define how Eduvidh transforms ambitious requirements into finished products.'
}) {
  const [hoveredCard, setHoveredCard] = useState(null)

  return (
    <section className="section-discipline" id={id}>
      {/* Background Ambience: Flowing Corner Waves & Dot Matrices */}
      <div className="discipline-corner-shape top-left" aria-hidden="true" />
      <div className="discipline-corner-shape bottom-right" aria-hidden="true" />
      <div className="discipline-dots-matrix left" aria-hidden="true" />
      <div className="discipline-dots-matrix right" aria-hidden="true" />

      <div className="section-container">
        {/* =================================================================
            1. SECTION HEADER (Centered)
            ================================================================= */}
        <div className="section-header-center">
          <div className="section-badge discipline-badge">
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
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
            <span>{badgeText}</span>
          </div>

          <h2 className="section-heading discipline-heading">
            {headingLead}{' '}
            <span className="discipline-highlight-word">
              <span className="text-gradient">{headingAccent}</span>
              <img
                src={strokeUnderline}
                alt=""
                className="heading-stroke-underline"
                aria-hidden="true"
              />
            </span>
          </h2>

          <p className="section-subtitle discipline-subtitle">{subtitle}</p>
        </div>

        {/* =================================================================
            2. FOUR PROCESS CARDS (Equal Width, Stage 03 Highlighted)
            ================================================================= */}
        <div className="discipline-arena" role="region" aria-label="Engineering Process Stages">
          {/* Subtle Connecting Pipeline Arc in background */}
          <div className="discipline-pipeline-wrap" aria-hidden="true">
            <svg
              className="discipline-pipeline-svg"
              viewBox="0 0 1000 80"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="pipelineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#059669" stopOpacity="0.2" />
                  <stop offset="35%" stopColor="#059669" stopOpacity="0.75" />
                  <stop offset="65%" stopColor="#A020F0" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <path
                d="M 60 40 C 250 20, 400 60, 580 35 C 720 15, 850 50, 940 38"
                fill="none"
                stroke="url(#pipelineGrad)"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            </svg>
          </div>

          {/* Cards 4-Column Grid */}
          <div className="discipline-cards-grid">
            {disciplineStages.map((stage) => {
              const isHero = stage.isHighlighted
              const isHovered = hoveredCard === stage.id

              return (
                <div
                  key={stage.id}
                  className={`discipline-card ${isHero ? 'is-hero-card' : ''} ${
                    isHovered ? 'is-hovered' : ''
                  }`}
                  onMouseEnter={() => setHoveredCard(stage.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Top Row: Icon Box & Number Pill Badge */}
                  <div className="discipline-card-header">
                    <div className="discipline-icon-box" aria-hidden="true">
                      <StageIcon id={stage.id} isHighlighted={isHero} />
                    </div>
                    <span className="discipline-number-badge">{stage.number}</span>
                  </div>

                  {/* Stage Label */}
                  <div className="discipline-stage-tag">{stage.stageLabel}</div>

                  {/* Heading */}
                  <h3 className="discipline-card-title">{stage.title}</h3>

                  {/* Description */}
                  <p className="discipline-card-desc">{stage.description}</p>

                  {/* Bottom Accent Indicator */}
                  <div className="discipline-card-footer" aria-hidden="true">
                    <span className="discipline-footer-dot" />
                    <span className="discipline-footer-tag">{stage.tag}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

