import React, { useState } from 'react'
import MethodologyStage from './MethodologyStage'
import discoveryImg from '../../assets/method-discovery.webp'
import strategyImg from '../../assets/method-strategy.webp'
import uiuxImg from '../../assets/method-uiux.webp'
import devImg from '../../assets/method-dev.webp'
import testingImg from '../../assets/method-testing.webp'
import deployImg from '../../assets/method-deploy.webp'

/**
 * 6 Development Stages data with exact copy from user request:
 * 1. Discovery
 * 2. Strategy
 * 3. UI/UX Design
 * 4. Development
 * 5. Testing
 * 6. Deployment
 */
export const methodologyStagesData = [
  {
    id: 'discovery',
    number: '01',
    title: 'Discovery',
    subtitle: 'Research & Business Scoping',
    description:
      'Understand business goals, user personas, technical requirements, and define clear project KPIs.',
    illustration: discoveryImg,
    tag: 'Research & KPIs',
    nodeX: 100,
    nodeY: 395,
    percentX: 8.5,
    percentY: 18,
    cardPos: 'left'
  },
  {
    id: 'strategy',
    number: '02',
    title: 'Strategy',
    subtitle: 'Architecture & Tech Stacks',
    description:
      'Map system architecture, select optimal technology stacks, and establish agile sprint milestones.',
    illustration: strategyImg,
    tag: 'System Architecture',
    nodeX: 300,
    nodeY: 340,
    percentX: 25.0,
    percentY: 29,
    cardPos: 'left'
  },
  {
    id: 'uiux',
    number: '03',
    title: 'UI/UX Design',
    subtitle: 'Wireframes & Design Systems',
    description:
      'Create wireframes, user flows, design systems, and high-fidelity interactive prototypes.',
    illustration: uiuxImg,
    tag: 'Figma & Design Tokens',
    nodeX: 500,
    nodeY: 280,
    percentX: 41.5,
    percentY: 41,
    cardPos: 'center'
  },
  {
    id: 'development',
    number: '04',
    title: 'Development',
    subtitle: 'Full-Stack Modular Code',
    description:
      'Build scalable, modular, and performant software with clean code and modern development practices.',
    illustration: devImg,
    tag: 'CI/CD & Clean Code',
    nodeX: 700,
    nodeY: 220,
    percentX: 58.5,
    percentY: 53,
    cardPos: 'center'
  },
  {
    id: 'testing',
    number: '05',
    title: 'Testing',
    subtitle: 'Automated QA & Security',
    description:
      'Perform unit, integration, performance, and security testing to ensure reliability.',
    illustration: testingImg,
    tag: 'Zero-Defect QA',
    nodeX: 900,
    nodeY: 160,
    percentX: 75.0,
    percentY: 66,
    cardPos: 'right'
  },
  {
    id: 'deployment',
    number: '06',
    title: 'Deployment',
    subtitle: 'Cloud Provisioning & Launch',
    description:
      'Deploy production-ready applications with cloud infrastructure, monitoring, and seamless handover.',
    illustration: deployImg,
    tag: 'Cloud & Telemetry',
    nodeX: 1100,
    nodeY: 95,
    percentX: 91.5,
    percentY: 79,
    cardPos: 'right'
  }
]

/**
 * MethodologyTimeline Component
 * Renders the 3D interactive timeline experience:
 * - Desktop: Image-only ascending curve with hover/click information cards
 * - Tablet: 3-column balanced grid layout
 * - Mobile: Vertical interactive timeline with tap-to-reveal
 */
export default function MethodologyTimeline() {
  const [hoveredStage, setHoveredStage] = useState(null)
  const [pinnedStage, setPinnedStage] = useState(null)

  // Hover takes priority, fallback to pinned stage
  const activeStage = hoveredStage !== null ? hoveredStage : pinnedStage

  const handleStageClick = (index) => {
    if (pinnedStage === index) {
      setPinnedStage(null)
    } else {
      setPinnedStage(index)
    }
  }

  return (
    <div className="methodology-timeline-wrapper">
      {/* =====================================================================
         DESKTOP TIMELINE: Image-First 3D Ascending Curve
         ===================================================================== */}
      <div className="methodology-desktop-view" role="region" aria-label="Development Process Timeline">
        {/* Subtle Ambient Glow Behind Timeline */}
        <div className="method-ambient-aura" aria-hidden="true" />
        <div className="method-dot-grid grid-top-right" aria-hidden="true" />
        <div className="method-dot-grid grid-bottom-left" aria-hidden="true" />

        {/* Connecting Ascending Purple SVG Curve */}
        <svg
          className="methodology-svg-curve"
          viewBox="0 0 1200 480"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="curveGradientMethod" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#064E3B" stopOpacity="0.4" />
              <stop offset="35%" stopColor="#059669" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#10B981" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#6EE7B7" stopOpacity="1" />
            </linearGradient>

            <filter id="curveGlowMethod" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="glow" />
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <marker
              id="curveArrowMethod"
              viewBox="0 0 12 12"
              refX="8"
              refY="6"
              markerWidth="8"
              markerHeight="8"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 6 L 0 11 z" fill="#059669" />
            </marker>
          </defs>

          {/* Ascending Smooth Bezier Curve Path */}
          <path
            d="M 50,420 C 180,410 220,355 300,340 C 380,325 420,295 500,280 C 580,265 620,235 700,220 C 780,205 820,175 900,160 C 980,145 1020,110 1100,95 L 1150,78"
            fill="none"
            stroke="url(#curveGradientMethod)"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#curveGlowMethod)"
            markerEnd="url(#curveArrowMethod)"
            className="methodology-svg-path"
          />

          {/* Illuminated Nodes along the SVG Curve */}
          {methodologyStagesData.map((stage, idx) => {
            const isActive = activeStage === idx
            return (
              <g
                key={stage.id}
                className={`method-svg-node ${isActive ? 'is-active' : ''}`}
                onClick={() => handleStageClick(idx)}
                style={{ cursor: 'pointer' }}
              >
                {/* Vertical Connector Line to 3D Pedestal */}
                <line
                  x1={stage.nodeX}
                  y1={stage.nodeY}
                  x2={stage.nodeX}
                  y2={stage.nodeY - 55}
                  stroke={isActive ? '#059669' : 'rgba(5, 150, 105, 0.25)'}
                  strokeWidth={isActive ? '2' : '1.5'}
                  strokeDasharray={isActive ? 'none' : '3 3'}
                  className="method-node-connector"
                />

                {/* Pulsing Outer Glow on Active */}
                {isActive && (
                  <circle
                    cx={stage.nodeX}
                    cy={stage.nodeY}
                    r="16"
                    className="method-node-pulse-ring"
                    fill="rgba(5, 150, 105, 0.18)"
                    stroke="rgba(5, 150, 105, 0.5)"
                    strokeWidth="1.5"
                  />
                )}

                {/* Main Node Dot */}
                <circle
                  cx={stage.nodeX}
                  cy={stage.nodeY}
                  r={isActive ? '8.5' : '6'}
                  fill={isActive ? '#059669' : '#FFFFFF'}
                  stroke="#059669"
                  strokeWidth="3"
                  className="method-node-core"
                />
              </g>
            )
          })}
        </svg>

        {/* 6 Interactive 3D Stages (Image Only in Default State) */}
        <div className="methodology-stages-track">
          {methodologyStagesData.map((stage, idx) => {
            const isActive = activeStage === idx
            const hasAnyActive = activeStage !== null
            const isSubdued = hasAnyActive && !isActive

            return (
              <MethodologyStage
                key={stage.id}
                stage={stage}
                index={idx}
                isActive={isActive}
                isSubdued={isSubdued}
                onHover={(index) => setHoveredStage(index)}
                onLeave={() => setHoveredStage(null)}
                onClick={(index) => handleStageClick(index)}
                position={stage.cardPos}
              />
            )
          })}
        </div>
      </div>

      {/* =====================================================================
         TABLET & MOBILE VIEW: Responsive Interactive Timeline
         ===================================================================== */}
      <div className="methodology-responsive-view" role="region" aria-label="Development Process Responsive Timeline">
        <div className="method-responsive-grid">
          {methodologyStagesData.map((stage, idx) => {
            const isActive = activeStage === idx

            return (
              <div
                key={stage.id}
                className={`method-responsive-card ${isActive ? 'is-expanded' : ''}`}
                onClick={() => handleStageClick(idx)}
                role="button"
                tabIndex={0}
              >
                {/* Top Badge & Node */}
                <div className="responsive-header">
                  <div className="responsive-node">
                    <span>{stage.number}</span>
                  </div>
                  <span className="responsive-stage-label">STAGE {stage.number}</span>
                </div>

                {/* 3D Illustration */}
                <div className="responsive-visual-wrap">
                  <img
                    src={stage.illustration}
                    alt={stage.title}
                    className="responsive-illus-img"
                    loading="lazy" decoding="async"
                  />
                  <div className="responsive-contact-shadow" aria-hidden="true" />
                </div>

                {/* Title */}
                <h3 className="responsive-title">{stage.title}</h3>

                {/* Tap to Reveal / Description */}
                <p className="responsive-description">{stage.description}</p>

                {/* Tap Indicator Hint */}
                <div className="responsive-tap-hint">
                  <span>{isActive ? 'Tap to close' : 'Tap to explore'}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

