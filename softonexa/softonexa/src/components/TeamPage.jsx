import React from 'react'
import '../Team.css'
import heroBg from '../assets/hero-bg.webp'
import Footer from './Footer'
import TeamSection from './TeamSection'
import { ScrollReveal } from './ScrollReveal/ScrollReveal'
import {
  AnimatedHeading,
  AnimatedWord,
  AnimatedGradientWord,
  AnimatedParagraph,
  AnimatedBadge
} from './MotionTypography/MotionTypography'

// =============================================================================
// SOCIAL ICONS (Clean, lightweight inline SVG components)
// =============================================================================
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v7.6h2.8v-7.6h-2.8M7.86 6.5a1.63 1.63 0 0 0-1.63 1.62c0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.62-1.63-1.62Z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function DribbbleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 0 1 1.93 5.31c-.39-.08-2.38-.46-4.63-.16-.06-.14-.11-.28-.17-.42-1.32-3.08-2.79-5.17-2.92-5.36 2.37.1 4.41.67 5.79.63zm-7.61-2.42c.16.23 1.58 2.25 2.87 5.25-3.79 1.03-7.26 1.05-7.63 1.05a8.497 8.497 0 0 1 4.76-6.3zm-6.8 8.01c.42 0 3.32-.03 6.77-.95.27.56.52 1.13.74 1.7-2.58.78-5.06 2.45-6.42 4.29a8.48 8.48 0 0 1-1.09-5.04zm1.88 6.5c1.19-1.63 3.4-3.14 5.74-3.92 1.1 2.94 1.55 5.56 1.63 6.09-2.82.74-5.69-.14-7.37-2.17zm8.8 1.57c-.12-.66-.57-3.17-1.62-6.01 2.1-.34 4.17.02 4.54.09a8.528 8.528 0 0 1-2.92 5.92zm3.87-7.44c-.45-.09-2.27-.4-4.22-.09-.2-.5-.42-1-.66-1.5 2.14-.32 4.13.06 4.88.24v1.35z"
      />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

// =============================================================================
// TEAM MEMBER CARD COMPONENT
// Features:
// - Circular Profile Image with double gradient ring
// - Full Name
// - Designation / Role
// - Department tag
// - Bio summary
// - Social Media Links & prominent LinkedIn Profile
// =============================================================================
export function TeamMemberCard({ member }) {
  const {
    name,
    role,
    department,
    bio,
    avatar,
    linkedin,
    github,
    twitter,
    dribbble,
    email
  } = member

  // Fallback avatar if empty or broken
  const displayAvatar =
    avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      name || 'Member'
    )}&background=7900FF&color=fff&size=200`

  return (
    <div className="team-card">
      {/* 1. Circular Profile Image with double gradient ring */}
      <div className="team-avatar-wrapper">
        <img
          src={displayAvatar}
          alt={name}
          className="team-avatar-img"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
              name || 'Member'
            )}&background=7900FF&color=fff&size=200`
          }}
        />
      </div>

      {/* 2. Full Name */}
      <h3 className="team-card-name">{name}</h3>

      {/* 3. Designation / Role */}
      <div className="team-card-role">{role}</div>

      {/* Department badge tag */}
      {department && <div className="team-card-dept-badge">{department}</div>}

      {/* Bio excerpt */}
      {bio && <p className="team-card-bio">{bio}</p>}

      <div className="team-card-divider" />

      {/* 4. Social Media Links & LinkedIn Profile */}
      <div className="team-card-socials">
        {/* Prominent LinkedIn Profile Link */}
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="team-social-btn linkedin"
            title={`${name}'s LinkedIn Profile`}
            aria-label={`${name}'s LinkedIn Profile`}
          >
            <LinkedInIcon />
          </a>
        )}

        {/* GitHub Link */}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="team-social-btn github"
            title={`${name}'s GitHub Profile`}
            aria-label={`${name}'s GitHub Profile`}
          >
            <GitHubIcon />
          </a>
        )}

        {/* Twitter / X Link */}
        {twitter && (
          <a
            href={twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="team-social-btn twitter"
            title={`${name}'s X / Twitter Profile`}
            aria-label={`${name}'s X / Twitter Profile`}
          >
            <TwitterIcon />
          </a>
        )}

        {/* Dribbble Link */}
        {dribbble && (
          <a
            href={dribbble}
            target="_blank"
            rel="noopener noreferrer"
            className="team-social-btn dribbble"
            title={`${name}'s Dribbble Portfolio`}
            aria-label={`${name}'s Dribbble Portfolio`}
          >
            <DribbbleIcon />
          </a>
        )}

        {/* Direct Email Link */}
        {email && (
          <a
            href={`mailto:${email}`}
            className="team-social-btn email"
            title={`Email ${name}`}
            aria-label={`Email ${name}`}
          >
            <EmailIcon />
          </a>
        )}
      </div>
    </div>
  )
}

// =============================================================================
// SECTION 1: TEAM HERO
// =============================================================================
export function TeamHero() {
  return (
    <main className="team-hero-section">
      <div className="team-hero-container">
        <div className="team-hero-header">
          {/* Pill Badge */}
          <AnimatedBadge className="team-badge" delay={0.06}>
            <span className="team-badge-dot" />
            <span>The People Behind Eduvidh</span>
          </AnimatedBadge>

          {/* Animated Heading */}
          <AnimatedHeading as="h1" className="team-hero-heading" delay={0.12} stagger={0.045}>
            <AnimatedWord>Crafting</AnimatedWord>
            <AnimatedWord>the</AnimatedWord>
            <AnimatedWord>Future</AnimatedWord>
            <AnimatedWord>with</AnimatedWord>
            <br />
            <AnimatedGradientWord className="highlight-text" space={false}>
              Passionate Innovators
            </AnimatedGradientWord>
          </AnimatedHeading>

          {/* Subtitle Description */}
          <AnimatedParagraph className="team-hero-description" delay={0.36} stagger={0.015}>
            A world-class collective of software architects, reactive frontend engineers, 
            product designers, and agile delivery leaders united by a relentless obsession for 
            speed, scalability, and transformative digital experiences.
          </AnimatedParagraph>

          {/* Key Metrics Ribbon */}
          <div className="team-hero-stats-grid">
            <div className="team-stat-card">
              <div className="team-stat-number">40+</div>
              <div className="team-stat-label">Engineers & Creators</div>
            </div>
            <div className="team-stat-card">
              <div className="team-stat-number">99.4%</div>
              <div className="team-stat-label">On-Time Sprint Cadence</div>
            </div>
            <div className="team-stat-card">
              <div className="team-stat-number">10+</div>
              <div className="team-stat-label">Core Tech Disciplines</div>
            </div>
            <div className="team-stat-card">
              <div className="team-stat-number">5+ Yrs</div>
              <div className="team-stat-label">Average Seniority</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

// =============================================================================
// SECTION 2: TEAM INTRODUCTION (Culture & Principles)
// =============================================================================
export function TeamIntroSection() {
  return (
    <section className="team-section team-intro-section" id="team-culture">
      <div className="team-section-container">
        <div className="team-section-header">
          <div className="team-section-badge">Our DNA & Culture</div>
          <h2 className="team-section-title">Engineering Rigor Meets Human Creativity</h2>
          <p className="team-section-subtitle">
            We don't just write code or ship pixels — we architect resilient digital ecosystems 
            designed to scale alongside category-defining global enterprises.
          </p>
        </div>

        <div className="team-culture-grid">
          {/* Principle 1 */}
          <div className="team-culture-card">
            <div className="team-culture-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <h3 className="team-culture-card-title">Radical Craftsmanship</h3>
            <p className="team-culture-card-desc">
              Every commit, database schema, and micro-interaction is refined until it performs at the 
              absolute frontier of speed, maintainability, and visual elegance.
            </p>
          </div>

          {/* Principle 2 */}
          <div className="team-culture-card">
            <div className="team-culture-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
            </div>
            <h3 className="team-culture-card-title">Human-Centric Design</h3>
            <p className="team-culture-card-desc">
              We eliminate friction with intuitive ergonomics, accessibility standards, and delightful 
              micro-interactions that users genuinely love engaging with.
            </p>
          </div>

          {/* Principle 3 */}
          <div className="team-culture-card">
            <div className="team-culture-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h3 className="team-culture-card-title">Radical Transparency</h3>
            <p className="team-culture-card-desc">
              Direct access to lead engineers, daily asynchronous standups, clear telemetry dashboards, 
              and zero hidden technical debt or surprises.
            </p>
          </div>

          {/* Principle 4 */}
          <div className="team-culture-card">
            <div className="team-culture-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <h3 className="team-culture-card-title">Continuous Evolution</h3>
            <p className="team-culture-card-desc">
              We continually challenge conventions, adopting cutting-edge reactive frameworks, cloud-native 
              mesh, and AI-accelerated workflows.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// =============================================================================
// SECTION 7: JOIN OUR TEAM CTA
// =============================================================================
export function JoinTeamCtaSection({ onNavigate }) {
  const handleOpenLead = () => {
    if (typeof window !== 'undefined' && window.openLeadPopup) {
      window.openLeadPopup()
    } else {
      const event = new CustomEvent('open_lead_popup')
      window.dispatchEvent(event)
    }
  }

  return (
    <section className="team-cta-section" id="team-join">
      <div className="team-cta-box">
        <div className="team-cta-glow-1" />
        <div className="team-cta-glow-2" />

        <div className="team-cta-content">
          <div className="team-cta-badge">● We're Growing Fast</div>
          <h2 className="team-cta-heading">
            Ready to Build the Future with <span className="cta-highlight">Eduvidh</span>?
          </h2>
          <p className="team-cta-subtitle">
            We are always looking for visionary engineers, passionate designers, and thoughtful 
            problem solvers to join our mission. Explore opportunities to do the best work of your career.
          </p>

          <div className="team-cta-actions">
            <button
              type="button"
              className="team-cta-primary-btn"
              onClick={handleOpenLead}
            >
              <span>Apply for Open Roles</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>

            <button
              type="button"
              className="team-cta-secondary-btn"
              onClick={() => {
                if (onNavigate) {
                  onNavigate('contact')
                } else {
                  window.location.hash = '#contact'
                }
              }}
            >
              <span>Get in Touch with Us</span>
            </button>
          </div>

          <div className="team-cta-perks">
            <div className="team-perk-pill">🚀 High-Impact Global Projects</div>
            <div className="team-perk-pill">⚡ Remote-First & Flexible Culture</div>
            <div className="team-perk-pill">💻 Modern Workstations & Hardware</div>
            <div className="team-perk-pill">📈 Learning & Conference Stipends</div>
          </div>
        </div>
      </div>
    </section>
  )
}

// =============================================================================
// SECTIONS WRAPPER (Rendered below Hero on the Team Page)
// =============================================================================
export function TeamSections({ onNavigate }) {
  return (
    <>
      {/* FEATURED: MEET THE PEOPLE BEHIND SOFTONEXA (Exact Reference Design) */}
      <TeamSection />

      {/* SECTION 2: TEAM INTRODUCTION (Culture & Values) */}
      <ScrollReveal direction="up" distance={30} delay={0.04}>
        <TeamIntroSection />
      </ScrollReveal>

      {/* SECTION 3: JOIN OUR TEAM CTA */}
      <ScrollReveal direction="up" distance={25} delay={0.04}>
        <JoinTeamCtaSection onNavigate={onNavigate} />
      </ScrollReveal>

      {/* SITE FOOTER */}
      <ScrollReveal direction="up" distance={20} delay={0.04}>
        <Footer onNavigate={onNavigate} />
      </ScrollReveal>
    </>
  )
}

// =============================================================================
// COMPLETE STANDALONE TEAM PAGE
// =============================================================================
export default function TeamPage({ onNavigate }) {
  return (
    <div className="team-page-root">
      <div className="landing-page" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="bg-glow" />
        <TeamHero />
      </div>
      <TeamSections onNavigate={onNavigate} />
    </div>
  )
}

