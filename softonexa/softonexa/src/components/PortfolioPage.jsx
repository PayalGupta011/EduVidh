import React, { useState } from 'react'
import '../Portfolio.css'
import { useAdminProjects } from '../hooks/useAdminData'
import strokeUnderline from '../assets/stroke_underline.webp'
import plotbechoImg from '../assets/project-plotbecho.webp'
import nexoraatechImg from '../assets/project-nexoraatech.webp'
import foodifyImg from '../assets/project-foodify.webp'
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
 * PortfolioHero Component
 * 2D Modern Website UI Design (100% matched to requirements):
 * - Left: Badge "Our Portfolio", Bold Heading "Some Things We've Built" with purple gradient & underline, Subtitle
 * - Right: 2D Modern Laptop with purple IDE, minimal desk plant, soft gradient backdrop, 3 floating stat cards
 * - Filter Tabs: All Projects, Web Development, Web Application, Mobile App, UI/UX Design
 * - 3 Project Cards: PlotBecho.in, NexoraaTech (highlighted), Foodify
 */
export function PortfolioHero({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState('All Projects')
  const dynamicProjects = useAdminProjects()

  const filterTabs = [
    'All Projects',
    'Web Development',
    'Web Application',
    'Mobile App',
    'UI/UX Design'
  ]

  const defaultProjects = [
    {
      id: 'plotbecho',
      title: 'PlotBecho.in',
      category: 'Web Application',
      filterTags: ['All Projects', 'Web Application', 'Web Development'],
      description: 'A real estate platform to buy, sell and explore verified properties in Balaghat.',
      tags: ['React.js', 'Node.js', 'MongoDB'],
      image: plotbechoImg,
      link: 'https://plotbecho.in',
      isFeatured: false
    },
    {
      id: 'nexoraatech',
      title: 'NexoraaTech',
      category: 'Corporate Website',
      filterTags: ['All Projects', 'Web Development', 'UI/UX Design'],
      description: 'Official website for NexoraaTech – a digital solutions and IT services company.',
      tags: ['React.js', 'Tailwind CSS', 'Framer Motion'],
      image: nexoraatechImg,
      link: 'https://nexoraatech.com',
      isFeatured: true
    },
    {
      id: 'foodify',
      title: 'Foodify',
      category: 'Mobile App',
      filterTags: ['All Projects', 'Mobile App', 'UI/UX Design'],
      description: 'A modern food ordering app with a seamless and user-friendly experience.',
      tags: ['Flutter', 'Firebase', 'Real-time'],
      image: foodifyImg,
      link: 'https://foodify.app',
      isFeatured: false
    }
  ]

  const fallbackImageMap = {
    'PlotBecho.in': plotbechoImg,
    NexoraaTech: nexoraatechImg,
    Foodify: foodifyImg
  }

  const projects =
    dynamicProjects && dynamicProjects.length > 0
      ? dynamicProjects.map((p) => ({
          ...p,
          image: p.image || fallbackImageMap[p.title] || plotbechoImg,
          filterTags: [
            'All Projects',
            p.category || 'Web Development',
            ...(Array.isArray(p.tags) ? p.tags : [])
          ]
        }))
      : defaultProjects

  const filteredProjects = projects.filter((item) => {
    if (activeFilter === 'All Projects') return true
    if (item.category && item.category.toLowerCase().includes(activeFilter.toLowerCase())) return true
    if (item.filterTags && item.filterTags.some((t) => t.toLowerCase() === activeFilter.toLowerCase())) return true
    return false
  })

  return (
    <main className="portfolio-hero-section">
      {/* Decorative background shapes & accents */}
      <div className="portfolio-curve-tl" aria-hidden="true" />
      <div className="portfolio-curve-br" aria-hidden="true" />
      <div className="portfolio-dots-accent" aria-hidden="true" />

      <div className="portfolio-hero-container">
        {/* Two-Column Hero Row */}
        <div className="portfolio-hero-row">
          {/* Left Column: Badge, Heading, Description */}
          <div className="portfolio-hero-left">
            <AnimatedBadge className="portfolio-pill-badge" delay={0.06}>
              <span className="portfolio-badge-dot" />
              <span className="portfolio-badge-text">Our Portfolio</span>
            </AnimatedBadge>

            <AnimatedHeading as="h1" className="portfolio-main-heading" delay={0.12} stagger={0.05}>
              <AnimatedWord>Some</AnimatedWord>
              <AnimatedWord>Things</AnimatedWord>{' '}
              <span className="portfolio-built-wrap">
                <AnimatedGradientWord className="portfolio-gradient-text" space={false}>We’ve Built</AnimatedGradientWord>
                <AnimatedUnderline
                  src={strokeUnderline}
                  alt=""
                  className="portfolio-stroke-underline"
                  delay={0.48}
                />
              </span>
            </AnimatedHeading>

            <AnimatedParagraph className="portfolio-hero-description" delay={0.36} stagger={0.018}>
              A collection of our recent work, where ideas turned into powerful digital solutions.
            </AnimatedParagraph>
          </div>

          {/* Right Column: 2D Modern Workspace Composition */}
          <div className="portfolio-hero-visual-col">
            <div className="portfolio-hero-glow-shape" aria-hidden="true" />

            {/* Floating Card 01 - Top Right */}
            <div className="portfolio-stat-pill pill-top-right">
              <div className="stat-pill-icon-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div className="stat-pill-text">
                <span className="stat-pill-value">10+</span>
                <span className="stat-pill-label">Projects Completed</span>
              </div>
            </div>

            {/* 2D Modern Laptop Mockup */}
            <div className="portfolio-laptop-container">
              {/* Screen Frame */}
              <div className="portfolio-laptop-screen">
                <div className="laptop-top-bar">
                  <div className="laptop-dots">
                    <span className="dot dot-red" />
                    <span className="dot dot-yellow" />
                    <span className="dot dot-green" />
                  </div>
                  <span className="laptop-tab-title">portfolio-core.tsx</span>
                  <span className="laptop-tech-badge">TypeScript</span>
                </div>

                <div className="laptop-editor-body">
                  <div className="editor-line-numbers" aria-hidden="true">
                    <span>1</span>
                    <span>2</span>
                    <span>3</span>
                    <span>4</span>
                    <span>5</span>
                    <span>6</span>
                    <span>7</span>
                  </div>
                  <div className="editor-code-lines">
                    <p><span className="c-purple">import</span> {'{'} <span className="c-cyan">Showcase</span> {'}'} <span className="c-purple">from</span> <span className="c-green">'@eduvidh/work'</span></p>
                    <p><span className="c-purple">export const</span> <span className="c-yellow">Portfolio</span> = {'{'}</p>
                    <p className="code-indent"><span className="c-cyan">standard</span>: <span className="c-green">"Production-Grade"</span>,</p>
                    <p className="code-indent"><span className="c-cyan">performance</span>: <span className="c-green">"99.98% SLA"</span>,</p>
                    <p className="code-indent"><span className="c-cyan">techStack</span>: [<span className="c-green">"React"</span>, <span className="c-green">"Flutter"</span>, <span className="c-green">"Cloud"</span>],</p>
                    <p className="code-indent"><span className="c-cyan">clientImpact</span>: <span className="c-green">"Measurable ROI"</span></p>
                    <p>{'}'}</p>
                  </div>
                </div>
              </div>

              {/* Laptop Keyboard Base */}
              <div className="portfolio-laptop-base">
                <div className="laptop-notch" />
              </div>

              {/* Decorative Minimal 2D Desk Plant */}
              <div className="portfolio-desk-plant" aria-hidden="true">
                <svg viewBox="0 0 54 74" width="46" height="62" fill="none">
                  {/* Pot */}
                  <path d="M12 44 L16 70 C16.5 72 18 73 20 73 L34 73 C36 73 37.5 72 38 70 L42 44 Z" fill="#F0E8FA" stroke="#D8C3F5" strokeWidth="1.5" />
                  <ellipse cx="27" cy="44" rx="15" ry="4" fill="#E2D4F7" stroke="#D8C3F5" strokeWidth="1.5" />
                  {/* Plant Leaves */}
                  <path d="M27 44 Q25 24 18 10 Q14 26 25 43" fill="#A875F5" opacity="0.85" />
                  <path d="M27 44 Q31 20 38 6 Q39 24 29 43" fill="#059669" opacity="0.9" />
                  <path d="M27 44 Q18 32 8 28 Q14 38 26 44" fill="#34D399" opacity="0.8" />
                  <path d="M27 44 Q36 34 47 30 Q40 40 28 44" fill="#7500DA" opacity="0.85" />
                </svg>
              </div>
            </div>

            {/* Floating Card 02 - Bottom Left */}
            <div className="portfolio-stat-pill pill-bottom-left">
              <div className="stat-pill-icon-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              <div className="stat-pill-text">
                <span className="stat-pill-value">5+</span>
                <span className="stat-pill-label">Industries Served</span>
              </div>
            </div>

            {/* Floating Card 03 - Bottom Right */}
            <div className="portfolio-stat-pill pill-bottom-right">
              <div className="stat-pill-icon-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div className="stat-pill-text">
                <span className="stat-pill-value">98%</span>
                <span className="stat-pill-label">Client Satisfaction</span>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Category Filters */}
        <div className="portfolio-filters-container">
          <div className="portfolio-filters-row">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`portfolio-filter-btn ${activeFilter === tab ? 'active' : ''}`}
                onClick={() => setActiveFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Project Cards Grid */}
        <div className="portfolio-cards-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`portfolio-card ${project.isFeatured ? 'is-featured' : ''}`}
            >
              {/* Large Project Preview Image with Overlay Category Badge */}
              <div className="portfolio-card-preview">
                <span className="portfolio-category-badge">{project.category}</span>
                <img
                  src={project.image}
                  alt={project.title}
                  className="portfolio-preview-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Bottom Card Info */}
              <div className="portfolio-card-info">
                <div className="portfolio-title-row">
                  <h3 className="portfolio-card-title">{project.title}</h3>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="portfolio-ext-link"
                    aria-label={`Visit ${project.title}`}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                </div>

                <p className="portfolio-card-desc">{project.description}</p>

                {/* Thin Horizontal Divider */}
                <div className="portfolio-card-divider" aria-hidden="true" />

                {/* Technology Badges */}
                <div className="portfolio-tech-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="portfolio-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Action CTA */}
        <div className="portfolio-bottom-action">
          <button
            type="button"
            className="portfolio-view-all-btn"
            onClick={() => onNavigate && onNavigate('contact')}
          >
            <span>Start Your Project With Us</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </main>
  )
}

/**
 * PortfolioSections Component
 * Full extended sections below the Showcase:
 * - 01: Proven Impact & Engineering Metrics
 * - 02: Final CTA Banner (CtaSection)
 * - 03: Site Footer (Footer)
 */
export function PortfolioSections({ onNavigate }) {
  const stats = [
    {
      num: '50+',
      label: 'Projects Delivered',
      desc: 'High-performance web, mobile, and SaaS systems launched successfully.'
    },
    {
      num: '30+',
      label: 'Happy Global Clients',
      desc: 'Startups, SMEs, and enterprise leaders scaling with our software.'
    },
    {
      num: '99.4%',
      label: 'On-Time Sprint SLA',
      desc: 'Predictable agile delivery with zero unexpected delays.'
    },
    {
      num: '5+',
      label: 'Years of Excellence',
      desc: 'Engineering resilient, scalable architectures that stand the test of time.'
    }
  ]

  return (
    <>
      {/* SECTION 01: ENGINEERING IMPACT STATS */}
      <ScrollReveal direction="up" distance={30} delay={0.04}>
        <section className="portfolio-stats-section">
          <div className="section-container">
            <div className="section-header text-center">
              <div className="section-badge">
                <span className="badge-pulse" />
                <span>MEASURABLE IMPACT</span>
              </div>
              <h2 className="section-heading">
                Proven Results Across <span className="text-gradient">Every Project</span>.
              </h2>
              <p className="section-subtitle">
                We judge our engineering success by the tangible business value delivered to our partners.
              </p>
            </div>

            <div className="portfolio-stats-grid">
              {stats.map((s, idx) => (
                <div key={idx} className="portfolio-stat-card">
                  <div className="portfolio-stat-number">{s.num}</div>
                  <div className="portfolio-stat-label">{s.label}</div>
                  <p className="portfolio-stat-desc">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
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
 * Standalone PortfolioPage (renders both Hero & Sections)
 */
export default function PortfolioPage({ onNavigate }) {
  return (
    <div className="portfolio-page-root">
      <PortfolioHero onNavigate={onNavigate} />
      <PortfolioSections onNavigate={onNavigate} />
    </div>
  )
}
