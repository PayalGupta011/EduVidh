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
 * Enhanced with SOFTONEXA Premium Motion Typography.
 * Pure text motion enhancement. All visual assets & layouts 100% preserved.
 */
export default function HeroSection({ onNavigate, onOpenEnquiry, onWatchVideo }) {
  const homeContent = useAdminHomeContent()

  const badgeText = homeContent?.badgeText || 'IT Staffing, Payroll & Technology Services'
  const description =
    homeContent?.subheading ||
    'Eduvidh connects businesses with IT talent and helps professionals build industry-ready skills. From staffing and payroll support to vendor partnerships and project delivery, we help companies meet their workforce and technology needs.'
  const primaryCta = homeContent?.ctaPrimaryText || 'Discuss Your Requirements'
  const secondaryCta = homeContent?.ctaSecondaryText || 'Watch Video'

  const handleDiscussClick = () => {
    if (onOpenEnquiry) {
      onOpenEnquiry('Hiring & Staffing')
    } else if (onNavigate) {
      onNavigate('contact', 'Hiring & Staffing')
    }
  }

  const handleSecondaryClick = () => {
    if (onWatchVideo) {
      onWatchVideo()
    } else if (onNavigate) {
      onNavigate('careers')
    }
  }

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
              <AnimatedGradientWord className="highlight-text">Right</AnimatedGradientWord>{' '}
              <AnimatedGradientWord className="highlight-text" space={false}>Support.</AnimatedGradientWord>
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
              onClick={handleDiscussClick}
            >
              <AnimatedButtonText delay={0.55}>{primaryCta}</AnimatedButtonText>
              <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>

            <button 
              className="btn-secondary"
              onClick={handleSecondaryClick}
              title="Watch Eduvidh Video Ad"
            >
              <span className="play-circle">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="8 5 19 12 8 19 8 5"></polygon>
                </svg>
              </span>
              <AnimatedButtonText delay={0.6}>{secondaryCta}</AnimatedButtonText>
            </button>
          </div>

          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-icon-wrap">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="#9B00FB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <div className="stat-info">
                <div className="stat-number">IT Staffing</div>
                <div className="stat-label">Permanent & Contract</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrap">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="#9B00FB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <div className="stat-info">
                <div className="stat-number">Payroll Admin</div>
                <div className="stat-label">Workforce Support</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrap">
                <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="#9B00FB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
              <div className="stat-info">
                <div className="stat-number">IT Projects</div>
                <div className="stat-label">Reliable Solutions</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Desk Setup & Floating Cards (100% Static) */}
        <div className="hero-visual">
          <div className="visual-stage">
            <img 
              src={heroMonitor} 
              alt="Eduvidh Workspace Setup with Custom Code & Floating Cards" 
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
