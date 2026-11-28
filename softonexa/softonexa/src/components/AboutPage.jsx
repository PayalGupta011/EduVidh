import React from 'react'
import '../About.css'
import heroBg from '../assets/hero-bg.webp'
import aboutVisual from '../assets/about-visual.webp'
import CtaSection from './CtaSection'
import Footer from './Footer'
import JourneySection from './JourneySection'
import CoreFoundationsSection from './CoreFoundationsSection'
import EngineeringDisciplineSection from './EngineeringDisciplineSection'
import { ScrollReveal } from './ScrollReveal/ScrollReveal'
import {
  AnimatedHeading,
  AnimatedWord,
  AnimatedGradientWord,
  AnimatedParagraph,
  AnimatedBadge
} from './MotionTypography/MotionTypography'

/**
 * AboutHero Component
 * Matches the user reference image (media_1793788336060_cbc696f1.jpg) 100%:
 * - Pill badge: "● About Us"
 * - Heading: "Get to Know Softonexa"
 * - Paragraph: "A technology-driven company..."
 * - Three pillars row: Mission (Bullseye), Vision (Eye), Values (Diamond) with dividers
 * - Right visual: 3D podium with frosted glass card, Softonexa logo, plant, code card, orbital ring
 */
export function AboutHero() {
  return (
    <main className="about-hero-section">
      <div className="about-hero-container">
        {/* Left Column: Text & Pillars */}
        <div className="about-hero-content">
          <AnimatedBadge className="company-badge" delay={0.06}>
            <span className="badge-dot"></span>
            <span className="badge-text">About Us</span>
          </AnimatedBadge>

          <AnimatedHeading as="h1" className="about-hero-heading" delay={0.12} stagger={0.05}>
            <AnimatedWord>Get</AnimatedWord>
            <AnimatedWord>to</AnimatedWord>
            <AnimatedWord space={false}>Know</AnimatedWord>
            <br />
            <AnimatedGradientWord className="highlight-text" space={false}>Eduvidh</AnimatedGradientWord>
          </AnimatedHeading>

          <AnimatedParagraph className="about-hero-description" delay={0.36} stagger={0.018}>
            A technology-driven company designing, developing, and delivering digital 
            solutions that help businesses grow, scale, and succeed in the digital world.
          </AnimatedParagraph>

          {/* Three Pillars Row with Vertical Dividers */}
          <div className="about-pillars-row">
            {/* Pillar 1: Mission */}
            <div className="about-pillar">
              <div className="pillar-icon-box">
                <svg className="pillar-icon" viewBox="0 0 24 24" fill="none" stroke="#7b05fa" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
              </div>
              <div className="pillar-info">
                <div className="pillar-title">Our Mission</div>
                <div className="pillar-desc">Build impactful solutions</div>
              </div>
            </div>

            <div className="pillar-divider"></div>

            {/* Pillar 2: Vision */}
            <div className="about-pillar">
              <div className="pillar-icon-box">
                <svg className="pillar-icon" viewBox="0 0 24 24" fill="none" stroke="#7b05fa" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </div>
              <div className="pillar-info">
                <div className="pillar-title">Our Vision</div>
                <div className="pillar-desc">Be a trusted tech partner</div>
              </div>
            </div>

            <div className="pillar-divider"></div>

            {/* Pillar 3: Values */}
            <div className="about-pillar">
              <div className="pillar-icon-box">
                <svg className="pillar-icon" viewBox="0 0 24 24" fill="none" stroke="#7b05fa" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 3h12l4 6-10 13L2 9z"></path>
                  <path d="M11 3v6l-4 3"></path>
                  <path d="M13 3v6l4 3"></path>
                  <path d="M2 9h20"></path>
                </svg>
              </div>
              <div className="pillar-info">
                <div className="pillar-title">Our Values</div>
                <div className="pillar-desc">Quality • Innovation • Trust</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual 3D Podium & Translucent Brand Showcase */}
        <div className="about-hero-visual">
          <div className="about-visual-stage">
            <img 
              src={aboutVisual} 
              alt="Eduvidh 3D Innovation Display with Eduvidh Logo and Glass Slab" 
              className="about-showcase-img" 
              loading="lazy"
              decoding="async"
            />
            {/* Movable Continuous Orbital Line & Revolving Satellite Orb */}
            <AboutHeroOrbitalMotion />
          </div>
        </div>
      </div>
    </main>
  )
}

/**
 * AboutHeroOrbitalMotion Component
 * Continuous 360-degree orbital motion around the 3D brand showcase glass slab.
 * Traces the authentic elliptical path with a glowing purple satellite orb,
 * animated flowing energy dashes, and particle light sparks.
 */
export function AboutHeroOrbitalMotion() {
  return (
    <svg
      className="about-orbital-motion-svg"
      viewBox="0 0 913 727"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="aboutOrbitLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7800E8" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#A855F7" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C084FC" stopOpacity="0.4" />
        </linearGradient>

        <linearGradient id="aboutOrbGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#7800E8" />
        </linearGradient>

        <filter id="aboutOrbGlowFilter" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
        </filter>

        <filter id="aboutParticleGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" />
        </filter>
      </defs>

      {/* Primary Mathematical Elliptical Path matching the 3D visual angle (-25 deg tilt) */}
      <path
        id="aboutHeroOrbitPath"
        d="M 903.1 283.9 C 925.3 331.5, 870.2 404.1, 780.1 446.1 C 690.1 488.1, 599.0 483.6, 576.9 436.1 C 554.7 388.5, 609.8 315.9, 699.9 273.9 C 789.9 231.9, 881.0 236.4, 903.1 283.9 Z"
        fill="none"
        stroke="url(#aboutOrbitLineGrad)"
        strokeWidth="1.8"
        className="about-orbit-base-line"
      />

      {/* Continuous glowing energy dash stream moving round and round along the line */}
      <path
        d="M 903.1 283.9 C 925.3 331.5, 870.2 404.1, 780.1 446.1 C 690.1 488.1, 599.0 483.6, 576.9 436.1 C 554.7 388.5, 609.8 315.9, 699.9 273.9 C 789.9 231.9, 881.0 236.4, 903.1 283.9 Z"
        fill="none"
        stroke="#A855F7"
        strokeWidth="2.2"
        strokeDasharray="24 38"
        className="about-orbit-stream-line"
      />

      {/* Trailing Energy Spark 2 */}
      <g className="about-spark-trail-2">
        <animateMotion dur="7.5s" repeatCount="indefinite" begin="-0.75s">
          <mpath href="#aboutHeroOrbitPath" />
        </animateMotion>
        <circle r="2.2" fill="#E9D5FF" opacity="0.6" filter="url(#aboutParticleGlow)" />
      </g>

      {/* Trailing Energy Spark 1 */}
      <g className="about-spark-trail-1">
        <animateMotion dur="7.5s" repeatCount="indefinite" begin="-0.35s">
          <mpath href="#aboutHeroOrbitPath" />
        </animateMotion>
        <circle r="3.2" fill="#C084FC" opacity="0.8" filter="url(#aboutParticleGlow)" />
      </g>

      {/* Revolving Purple Satellite Orb (matching cursor position in reference) */}
      <g className="about-satellite-orb">
        <animateMotion dur="7.5s" repeatCount="indefinite">
          <mpath href="#aboutHeroOrbitPath" />
        </animateMotion>
        {/* Soft Radial Ambient Glow */}
        <circle r="20" fill="rgba(120, 0, 232, 0.28)" filter="url(#aboutOrbGlowFilter)" />
        {/* Outer Glossy Ring */}
        <circle r="11" fill="rgba(255, 255, 255, 0.9)" stroke="#7800E8" strokeWidth="2.2" />
        {/* Inner Glowing Purple Core */}
        <circle r="4.8" fill="url(#aboutOrbGlowGrad)" />
        {/* Bright Specular Highlight */}
        <circle cx="-1.2" cy="-1.2" r="1.6" fill="#FFFFFF" opacity="0.95" />
      </g>
    </svg>
  )
}

/**
 * AboutSections Component
 * Complete, rich sections below the About Hero:
 * - 01: Our Story & Journey (with growth milestones)
 * - 02: Mission, Vision & Values Deep Dive
 * - 03: Engineering Culture & Core Principles
 * - 04: Final Call to Action (CtaSection)
 * - 05: Site Footer (Footer)
 */
export function AboutSections({ onNavigate }) {
  return (
    <>
      {/* SECTION 01: OUR STORY & JOURNEY (100% MATCHING REFERENCE DESIGN) */}
      <ScrollReveal direction="up" distance={30} delay={0.04}>
        <JourneySection id="about-journey" />
      </ScrollReveal>

      {/* SECTION 02: CORE FOUNDATIONS (100% MATCHING REFERENCE DESIGN) */}
      <ScrollReveal direction="up" distance={30} delay={0.04}>
        <CoreFoundationsSection id="about-foundations" />
      </ScrollReveal>

      {/* SECTION 03: ENGINEERING DISCIPLINE & HOW WE WORK (100% MATCHING REFERENCE DESIGN) */}
      <ScrollReveal direction="up" distance={30} delay={0.04}>
        <EngineeringDisciplineSection id="about-discipline" />
      </ScrollReveal>

      {/* FINAL CTA SECTION */}
      <ScrollReveal direction="up" distance={25} delay={0.04}>
        <CtaSection />
      </ScrollReveal>

      {/* SITE FOOTER */}
      <ScrollReveal direction="up" distance={20} delay={0.04}>
        <Footer onNavigate={onNavigate} />
      </ScrollReveal>
    </>
  )
}

/**
 * Standalone AboutPage (renders both Hero & Sections)
 */
export default function AboutPage({ onNavigate }) {
  return (
    <div className="about-page-root">
      <div className="landing-page" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="bg-glow"></div>
        <AboutHero />
      </div>
      <AboutSections onNavigate={onNavigate} />
    </div>
  )
}
