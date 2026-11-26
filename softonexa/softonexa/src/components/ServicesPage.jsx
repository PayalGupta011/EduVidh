import React from 'react'
import '../Services.css'
import heroBg from '../assets/hero-bg.webp'
import servicesVisual from '../assets/services-visual.webp'
import strokeUnderline from '../assets/stroke_underline.webp'
import EngineeringProcessSection from './EngineeringProcessSection'
import ServicesTechStackSection from './ServicesTechStackSection'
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
 * ServicesHero Component
 * Matches the reference image (media_1793886580768_97222716.jpg) 100%:
 * - Pill badge: "● Our Services"
 * - Heading: "What We Do" / "For Your Business" (with stroke underline)
 * - Description: "End-to-end digital solutions that help you build, grow..."
 * - Right visual: 3D laptop with </> screen, 4 floating cards & orbital loops
 * - 6 minimalist service cards in 3x2 grid with squircle icons & arrow buttons
 * - 4-item horizontal feature strip (Modern Technology, Secure & Scalable, Business Focused, Long-Term Support)
 */
export function ServicesHero({ onNavigate }) {
  const serviceCards = [
    {
      id: 'web-dev',
      title: 'Website Development',
      desc: 'Modern, responsive and high-performing websites for your business.',
      featured: true, // Card 1 highlighted in mockup
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="13" rx="2" ry="2"></rect>
          <line x1="1" y1="20" x2="23" y2="20"></line>
        </svg>
      )
    },
    {
      id: 'web-app',
      title: 'Web Application Development',
      desc: 'Scalable, secure and feature-rich web applications.',
      featured: false,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
          <polyline points="2 17 12 22 22 17"></polyline>
          <polyline points="2 12 12 17 22 12"></polyline>
        </svg>
      )
    },
    {
      id: 'mobile-app',
      title: 'Mobile App Development',
      desc: 'Engaging and high-performance Android & iOS applications.',
      featured: false,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="2" width="14" height="20" rx="3" ry="3"></rect>
          <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.8"></line>
        </svg>
      )
    },
    {
      id: 'ui-ux',
      title: 'UI/UX Design',
      desc: 'User-centric and modern designs that create seamless experiences.',
      featured: false,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="4" height="4" rx="1"></rect>
          <rect x="18" y="7" width="4" height="4" rx="1"></rect>
          <path d="M6 9a6 6 0 0 1 12 0"></path>
          <circle cx="12" cy="18" r="3"></circle>
          <line x1="12" y1="9" x2="12" y2="15"></line>
        </svg>
      )
    },
    {
      id: 'custom-software',
      title: 'Custom Software Development',
      desc: 'Tailored software solutions to solve your unique business needs.',
      featured: false,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      )
    },
    {
      id: 'ai-automation',
      title: 'AI & Automation',
      desc: 'Intelligent solutions that automate processes and boost productivity.',
      featured: false,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2"></rect>
          <text x="12" y="15" textAnchor="middle" fontSize="8" fontWeight="800" fill="currentColor" stroke="none">AI</text>
          <line x1="9" y1="1" x2="9" y2="4"></line>
          <line x1="15" y1="1" x2="15" y2="4"></line>
          <line x1="9" y1="20" x2="9" y2="23"></line>
          <line x1="15" y1="20" x2="15" y2="23"></line>
          <line x1="20" y1="9" x2="23" y2="9"></line>
          <line x1="20" y1="15" x2="23" y2="15"></line>
          <line x1="1" y1="9" x2="4" y2="9"></line>
          <line x1="1" y1="15" x2="4" y2="15"></line>
        </svg>
      )
    }
  ]

  return (
    <main className="services-hero-section">
      <div className="services-hero-container">
        {/* Top Area: Header on Left, 3D Laptop with Orbiting Cards on Right */}
        <div className="services-hero-top">
          {/* Left Column: Heading & Description */}
          <div className="services-hero-content">
            <AnimatedBadge className="company-badge" delay={0.06}>
              <span className="badge-dot"></span>
              <span className="badge-text">Our Services</span>
            </AnimatedBadge>

            <AnimatedHeading as="h1" className="services-hero-heading" delay={0.12} stagger={0.048}>
              <AnimatedWord>What</AnimatedWord>
              <AnimatedWord>We</AnimatedWord>
              <AnimatedWord space={false}>Do</AnimatedWord>
              <br />
              <AnimatedGradientWord className="highlight-text">For</AnimatedGradientWord>
              <AnimatedGradientWord className="highlight-text">Your</AnimatedGradientWord>{' '}
              <span className="business-word-wrapper">
                <AnimatedGradientWord className="highlight-text" space={false}>Business</AnimatedGradientWord>
                <AnimatedUnderline 
                  src={strokeUnderline} 
                  className="services-underline-img" 
                  delay={0.52}
                />
              </span>
            </AnimatedHeading>

            <AnimatedParagraph className="services-hero-description" delay={0.38} stagger={0.018}>
              End-to-end digital solutions that help you build, grow, and scale your business in the digital world.
            </AnimatedParagraph>
          </div>

          {/* Right Column: 3D Laptop Visual */}
          <div className="services-hero-visual">
            <div className="services-visual-stage">
              <img 
                src={servicesVisual} 
                alt="Eduvidh - Modern Development Laptop with Orbiting Digital Cards" 
                className="services-showcase-img" 
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>

        {/* Middle Area: The 6 Minimalist Service Cards */}
        <div className="services-cards-grid">
          {serviceCards.map((card) => (
            <div 
              key={card.id} 
              className={`service-mockup-card ${card.featured ? 'card-featured' : ''}`}
              onClick={() => onNavigate && onNavigate('contact')}
            >
              <div className="service-card-icon-wrap">
                {card.icon}
              </div>

              <div className="service-card-text">
                <h3 className="service-card-heading">{card.title}</h3>
                <p className="service-card-desc">{card.desc}</p>
              </div>

              <div className="service-card-arrow-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Area: 4 Core Advantages Feature Strip */}
        <div className="services-features-strip">
          {/* Advantage 1 */}
          <div className="feature-strip-item">
            <div className="feature-strip-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
              </svg>
            </div>
            <div className="feature-strip-info">
              <span className="feature-strip-title">Modern Technology</span>
              <span className="feature-strip-subtitle">Built with the latest tech stack</span>
            </div>
          </div>

          <div className="feature-strip-divider"></div>

          {/* Advantage 2 */}
          <div className="feature-strip-item">
            <div className="feature-strip-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 12 11 14 15 10"></polyline>
              </svg>
            </div>
            <div className="feature-strip-info">
              <span className="feature-strip-title">Secure & Scalable</span>
              <span className="feature-strip-subtitle">Reliable, scalable and future-ready</span>
            </div>
          </div>

          <div className="feature-strip-divider"></div>

          {/* Advantage 3 */}
          <div className="feature-strip-item">
            <div className="feature-strip-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div className="feature-strip-info">
              <span className="feature-strip-title">Business Focused</span>
              <span className="feature-strip-subtitle">Solutions that drive real results</span>
            </div>
          </div>

          <div className="feature-strip-divider"></div>

          {/* Advantage 4 */}
          <div className="feature-strip-item">
            <div className="feature-strip-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
                <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
                <path d="M9 12H4s.55-3.03 2-4.5c1.62-1.63 5-2 5-2"></path>
                <path d="M12 15v5s3.03-.55 4.5-2c1.63-1.62 2-5 2-5"></path>
              </svg>
            </div>
            <div className="feature-strip-info">
              <span className="feature-strip-title">Long-Term Support</span>
              <span className="feature-strip-subtitle">From launch to growth, we're with you</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

/**
 * ServicesSections Component
 * Full detailed sections below the Services Hero:
 * - 01: Service Delivery Lifecycle (4 Stages)
 * - 02: Technology Stack & Capabilities
 * - 03: Final CTA Banner (CtaSection)
 * - 04: Site Footer (Footer)
 */
export function ServicesSections({ onNavigate }) {
  return (
    <>
      {/* SECTION 01: HIGH-VELOCITY ENGINEERING PROCESS (100% MATCHING REFERENCE DESIGN) */}
      <ScrollReveal direction="up" distance={30} delay={0.04}>
        <EngineeringProcessSection id="services-process" />
      </ScrollReveal>

      {/* SECTION 02: TECHNOLOGY STACK & CAPABILITIES (100% MATCHING REFERENCE DESIGN) */}
      <ScrollReveal direction="up" distance={30} delay={0.04}>
        <ServicesTechStackSection />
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
 * Standalone ServicesPage (renders both Hero & Sections)
 */
export default function ServicesPage({ onNavigate }) {
  return (
    <div className="services-page-root">
      <div className="landing-page" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="bg-glow"></div>
        <ServicesHero onNavigate={onNavigate} />
      </div>
      <ServicesSections onNavigate={onNavigate} />
    </div>
  )
}

