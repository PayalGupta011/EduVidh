import React, { useState } from 'react'
import strokeUnderline from '../assets/stroke_underline.webp'

/**
 * 4 Engineering Discipline & Process Stages
 * Matches reference image: media_1793908469478_d7034d6d.jpg
 * Stage 03 (Agile Transparency) is prominently highlighted with a glowing deep purple gradient.
 */
const disciplineStages = [
  {
    id: 'requirements',
    number: '01',
    stageLabel: 'STEP 01',
    title: 'Understand your requirements',
    description:
      'We discuss your goals, priorities, skills, and timelines to establish complete clarity.',
    isHighlighted: false,
    tag: 'Discovery & Goals'
  },
  {
    id: 'engagement',
    number: '02',
    stageLabel: 'STEP 02',
    title: 'Define the engagement',
    description:
      'We agree on the service scope, responsibilities, and next steps for seamless execution.',
    isHighlighted: false,
    tag: 'Scope & Alignment'
  },
  {
    id: 'delivery',
    number: '03',
    stageLabel: 'STEP 03',
    title: 'Coordinate delivery',
    description:
      'We manage the agreed recruitment, training, workforce, or project activities with rigor.',
    isHighlighted: true,
    tag: 'Active Coordination'
  },
  {
    id: 'connected',
    number: '04',
    stageLabel: 'STEP 04',
    title: 'Stay connected',
    description:
      'We maintain communication and review progress throughout the engagement for long-term success.',
    isHighlighted: false,
    tag: 'Ongoing Support'
  }
]

function StageIcon({ id, isHighlighted }) {
  const strokeColor = isHighlighted ? '#FFFFFF' : '#7600E8'

  if (id === 'requirements') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    )
  }

  if (id === 'engagement') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    )
  }

  if (id === 'delivery') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    )
  }

  // Connected
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

export default function EngineeringDisciplineSection({
  id = 'process',
  badgeText = 'HOW WE WORK',
  headingLead = 'A Structured Approach to',
  headingAccent = 'Seamless Collaboration.',
  subtitle = 'The collaborative principles that define how Eduvidh coordinates recruitment, training, workforce management, and project activities.'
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
                  <stop offset="0%" stopColor="#7600E8" stopOpacity="0.2" />
                  <stop offset="35%" stopColor="#7600E8" stopOpacity="0.75" />
                  <stop offset="65%" stopColor="#A020F0" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#7600E8" stopOpacity="0.2" />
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

