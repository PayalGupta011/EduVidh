import React, { useState } from 'react'
import discoveryImg from '../assets/process-discovery.webp'
import uiuxImg from '../assets/process-uiux.webp'
import agileImg from '../assets/process-agile.webp'
import deployImg from '../assets/process-deploy.webp'
import strokeUnderline from '../assets/stroke_underline.webp'

/**
 * 4 Engineering Process Stages
 * 100% matched to reference image: media_1793908906891_b2f8b9fe.jpg
 * - 3D Illustrations sitting on floating layered pedestals
 * - Flowing purple curved connecting pipeline with glowing connection nodes
 * - 4 Process Cards directly below, with Stage 03 prominently highlighted in deep purple gradient
 */
const engineeringStages = [
  {
    id: 'stage-01',
    stageNumber: '01',
    badge: 'STAGE 01',
    title: 'Discovery & Architecture',
    description:
      'We analyze your business model, audit existing infrastructure, and engineer a future-proof technical blueprint.',
    illustration: discoveryImg,
    alt: '3D Architectural wireframe cube with modular blocks',
    isHero: false,
    pedestalFloatDelay: '0s'
  },
  {
    id: 'stage-02',
    stageNumber: '02',
    badge: 'STAGE 02',
    title: 'UI/UX Prototyping',
    description:
      'We design intuitive wireframes and interactive prototypes in Figma with a focus on conversion and accessibility.',
    illustration: uiuxImg,
    alt: '3D Floating browser window with UI elements and cursor',
    isHero: false,
    pedestalFloatDelay: '-1.5s'
  },
  {
    id: 'stage-03',
    stageNumber: '03',
    badge: 'STAGE 03',
    title: 'Agile Development',
    description:
      'Sprint-based engineering using modern modular code, continuous integration, and weekly staging reviews.',
    illustration: agileImg,
    alt: '3D Floating purple code symbol </> with orbital ring and cubes',
    isHero: true,
    pedestalFloatDelay: '-3s'
  },
  {
    id: 'stage-04',
    stageNumber: '04',
    badge: 'STAGE 04',
    title: 'Deployment & SLA Support',
    description:
      'Zero-downtime production deployment, security hardening, performance telemetry, and ongoing SLA maintenance.',
    illustration: deployImg,
    alt: '3D Futuristic purple rocket launching above clouds with security shield',
    isHero: false,
    pedestalFloatDelay: '-4.5s'
  }
]

export default function EngineeringProcessSection({ id = 'engineering-process' }) {
  const [hoveredStage, setHoveredStage] = useState(null)

  return (
    <section className="section-process-pipe" id={id}>
      {/* Background Ambience: Subtle Lavender Glow, Flowing Waves & Dot Matrices */}
      <div className="proc-corner-shape top-left" aria-hidden="true" />
      <div className="proc-corner-shape bottom-right" aria-hidden="true" />
      <div className="proc-dots-matrix left" aria-hidden="true" />
      <div className="proc-dots-matrix right" aria-hidden="true" />

      <div className="section-container">
        {/* =================================================================
            1. SECTION HEADER (Center Aligned)
            ================================================================= */}
        <div className="section-header-center">
          <div className="section-badge proc-badge">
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
            <span>HOW WE DELIVER</span>
          </div>

          <h2 className="section-heading proc-heading">
            Our High-Velocity{' '}
            <span className="proc-highlight-word">
              <span className="text-gradient">Engineering Process.</span>
              <img
                src={strokeUnderline}
                alt=""
                className="heading-stroke-underline"
                aria-hidden="true"
              />
            </span>
          </h2>

          <p className="section-subtitle proc-subtitle">
            From whiteboard concept to enterprise scale, our structured methodology guarantees on-time delivery with zero surprises.
          </p>
        </div>

        {/* =================================================================
            2. MAIN VISUAL: 3D Illustrations + Connecting Pipeline + Cards
            ================================================================= */}
        <div className="proc-arena" role="region" aria-label="High-Velocity Engineering Process Pipeline">
          {/* Continuous Curved Purple Connecting Pipeline in background */}
          <div className="proc-pipeline-layer" aria-hidden="true">
            <svg
              className="proc-pipeline-svg"
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="pipelineStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#059669" stopOpacity="0.25" />
                  <stop offset="25%" stopColor="#059669" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#A020F0" stopOpacity="1" />
                  <stop offset="75%" stopColor="#059669" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0.25" />
                </linearGradient>
                <filter id="pipeGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="glow" />
                  <feMerge>
                    <feMergeNode in="glow" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Connecting Wave Line */}
              <path
                d="M 40 50 C 180 70, 240 30, 375 50 C 470 65, 540 32, 625 50 C 720 68, 800 32, 960 50"
                fill="none"
                stroke="url(#pipelineStrokeGrad)"
                strokeWidth="2.5"
                filter="url(#pipeGlow)"
              />
            </svg>
          </div>

          {/* 4 Stage Columns Grid */}
          <div className="proc-grid">
            {engineeringStages.map((stage) => {
              const isHero = stage.isHero
              const isHovered = hoveredStage === stage.id

              return (
                <div
                  key={stage.id}
                  className={`proc-column-unit ${isHero ? 'is-hero-unit' : ''} ${
                    isHovered ? 'is-hovered' : ''
                  }`}
                  onMouseEnter={() => setHoveredStage(stage.id)}
                  onMouseLeave={() => setHoveredStage(null)}
                >
                  {/* Floating 3D Illustration on Pedestal */}
                  <div
                    className="proc-pedestal-wrap"
                    style={{ animationDelay: stage.pedestalFloatDelay }}
                    aria-hidden="true"
                  >
                    {/* Ambient Glow behind the pedestal */}
                    <div className="proc-pedestal-glow" />

                    {/* 3D Asset */}
                    <img
                      src={stage.illustration}
                      alt={stage.alt}
                      className="proc-illus-img"
                      loading="lazy" decoding="async"
                    />

                    {/* Floating Contact Shadow */}
                    <div className="proc-contact-shadow" />
                  </div>

                  {/* Glowing Connection Node on the Pipeline */}
                  <div className="proc-node-anchor" aria-hidden="true">
                    <span className="proc-node-core" />
                    <span className="proc-node-ring" />
                  </div>

                  {/* Process Information Card */}
                  <div className={`proc-card ${isHero ? 'is-hero-card' : ''}`}>
                    {/* Stage Badge */}
                    <div className="proc-card-badge-wrap">
                      <span className="proc-stage-badge">{stage.badge}</span>
                    </div>

                    {/* Heading */}
                    <h3 className="proc-card-title">{stage.title}</h3>

                    {/* Description */}
                    <p className="proc-card-desc">{stage.description}</p>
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

