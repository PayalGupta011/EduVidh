import React from 'react'
import './HeroSection.css'
import { useAdminHomeContent } from '../../hooks/useAdminData'
import heroMonitor from '../../assets/hero-monitor.webp'
import strokeUnderline from '../../assets/stroke_underline.webp'
import {
  AnimatedHeading,
  AnimatedWord,
  AnimatedGradientWord,
  AnimatedUnderline,
  AnimatedParagraph,
  AnimatedBadge,
  AnimatedButtonText
} from '../MotionTypography/MotionTypography'

/**
 * HeroSection Component
 * Enhanced with EDUVIDH Premium Motion Typography.
 * Pure text motion enhancement. All visual assets & layouts 100% preserved.
 */
export default function HeroSection({ onNavigate, triggerEntrance = true }) {
  const homeContent = useAdminHomeContent()

  const badgeText = homeContent?.badgeText || 'The Right Talent. The Right Skills. The Right Support.'
  const description =
    homeContent?.subheading ||
    'Eduvidh connects businesses with IT talent and helps professionals build industry-ready skills. From staffing and payroll support to vendor partnerships and project delivery, we help companies meet their workforce and technology needs.'
  const primaryCta = homeContent?.ctaPrimaryText || 'Discuss Your Requirements'

  return (
    <main className="hero-section">
      <div className="hero-container">
        {/* Left Column: Text Content */}
        <div className="hero-content">
          <AnimatedBadge className="company-badge" delay={0.06}>
            <span className="badge-dot"></span>
            <span className="badge-text">{badgeText}</span>
          </AnimatedBadge>

          <AnimatedHeading as="h1" className="hero-heading" delay={0.12} stagger={0.045}>
            <AnimatedWord>The</AnimatedWord>
            <AnimatedWord>Right</AnimatedWord>
            <AnimatedWord space={false}>Talent.</AnimatedWord>
            <br />
            <AnimatedWord>The</AnimatedWord>
            <AnimatedWord>Right</AnimatedWord>
            <AnimatedWord space={false}>Skills.</AnimatedWord>
            <br />
            <AnimatedGradientWord className="highlight-text">The</AnimatedGradientWord>{' '}
            <span className="businesses-word">
              <AnimatedGradientWord className="highlight-text" space={false}>Right Support.</AnimatedGradientWord>
              <AnimatedUnderline 
                src={strokeUnderline} 
                className="stroke-underline-img" 
                delay={0.52}
              />
            </span>
          </AnimatedHeading>

          <AnimatedParagraph className="hero-description" delay={0.38} stagger={0.018}>
            {description}
          </AnimatedParagraph>

          <div className="hero-actions">
            <button 
              className="btn-primary"
              onClick={() => onNavigate && onNavigate('contact')}
            >
              <AnimatedButtonText delay={0.55}>{primaryCta}</AnimatedButtonText>
              <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>

            <button 
              className="btn-secondary"
              onClick={() => onNavigate && onNavigate('about')}
            >
              <span className="play-circle">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="8 5 19 12 8 19 8 5"></polygon>
                </svg>
              </span>
              <AnimatedButtonText delay={0.6}>Our Story</AnimatedButtonText>
            </button>
          </div>

          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-icon-wrap">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
              <div className="stat-info">
                <div className="stat-number">100%</div>
                <div className="stat-label">Verified IT Talent</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrap">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <div className="stat-info">
                <div className="stat-number">End-to-End</div>
                <div className="stat-label">Workforce & Payroll</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrap">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
                  <path d="M4 22h16"></path>
                  <path d="M10 14.66V17c0 .55-.45 1-1 1H8c-.55 0-1 .45-1 1v1c0 .55.45 1 1 1h8c.55 0 1-.45 1-1v-1c0-.55-.45-1-1-1h-1c-.55 0-1-.45-1-1v-2.34"></path>
                  <path d="M18 4H6v7a6 6 0 0 0 12 0V4z"></path>
                </svg>
              </div>
              <div className="stat-info">
                <div className="stat-number">Flexible</div>
                <div className="stat-label">Vendor Partnerships</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Desk Setup & Floating Cards */}
        <div className="hero-visual">
          <div className="visual-stage">
            <img 
              src={heroMonitor} 
              alt="Eduvidh Setup with Custom Code & Floating Cards" 
              className="monitor-showcase-img"
              loading="eager"
              fetchpriority="high"
              decoding="sync"
            />
          </div>
        </div>
      </div>
    </main>
  )
}
