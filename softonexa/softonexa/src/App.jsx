import React, { useState, useEffect, useRef, lazy, Suspense } from 'react'
import AdminApp from './admin/AdminApp'
import './App.css'
import './Sections.css'
import './About.css'
import './Services.css'
import './Portfolio.css'
import './Contact.css'
import './Team.css'
import heroBg from './assets/hero-bg.webp'
import logoImg from './assets/eduvidh-logo.png'

import IntroAnimation from './components/IntroAnimation/IntroAnimation'
import CustomCursor from './components/CustomCursor/CustomCursor'
import { ScrollProgressBar, ScrollReveal } from './components/ScrollReveal/ScrollReveal'
import { LeadCapturePopup } from './components/LeadCapturePopup'

// Eagerly loaded critical components (First Viewport)
import HeroSection from './components/HeroSection/HeroSection'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'

// Lazy loaded below-the-fold & heavy interactive sections
const WhyChooseSection = lazy(() => import('./components/WhyChooseSection'))
const CoreFoundationsSection = lazy(() => import('./components/CoreFoundationsSection'))
const ProjectsSection = lazy(() => import('./components/ProjectsSection'))
const ProcessSection = lazy(() => import('./components/ProcessSection'))
const EngineeringDisciplineSection = lazy(() => import('./components/EngineeringDisciplineSection'))
const TechStackSection = lazy(() => import('./components/TechStackSection'))
const TeamSection = lazy(() => import('./components/TeamSection'))
const TestimonialsSection = lazy(() => import('./components/TestimonialsSection'))
const CtaSection = lazy(() => import('./components/CtaSection'))
const Footer = lazy(() => import('./components/Footer'))

// Subpages lazy loaded on-demand
const AboutHero = lazy(() => import('./components/AboutPage').then(m => ({ default: m.AboutHero })))
const AboutSections = lazy(() => import('./components/AboutPage').then(m => ({ default: m.AboutSections })))
const ServicesHero = lazy(() => import('./components/ServicesPage').then(m => ({ default: m.ServicesHero })))
const ServicesSections = lazy(() => import('./components/ServicesPage').then(m => ({ default: m.ServicesSections })))
const PortfolioHero = lazy(() => import('./components/PortfolioPage').then(m => ({ default: m.PortfolioHero })))
const PortfolioSections = lazy(() => import('./components/PortfolioPage').then(m => ({ default: m.PortfolioSections })))
const ContactHero = lazy(() => import('./components/ContactPage').then(m => ({ default: m.ContactHero })))
const ContactSections = lazy(() => import('./components/ContactPage').then(m => ({ default: m.ContactSections })))
const TeamHero = lazy(() => import('./components/TeamPage').then(m => ({ default: m.TeamHero })))
const TeamSections = lazy(() => import('./components/TeamPage').then(m => ({ default: m.TeamSections })))

export default function App() {
  const checkIsAdminRoute = () => {
    const hash = window.location.hash.toLowerCase()
    const path = window.location.pathname.toLowerCase()
    return (
      hash.startsWith('#admin') ||
      hash.startsWith('#/admin') ||
      hash.startsWith('#login') ||
      hash.startsWith('#/login') ||
      hash.startsWith('#admin-login') ||
      path.startsWith('/admin') ||
      path.startsWith('/login')
    )
  }

  const [isAdmin, setIsAdmin] = useState(checkIsAdminRoute)
  const [currentPage, setCurrentPage] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Track scroll position to enhance sticky navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent background scrolling when mobile menu drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
      document.body.style.touchAction = 'none'
    } else {
      document.body.style.overflow = ''
      document.body.style.touchAction = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.body.style.touchAction = ''
    }
  }, [mobileMenuOpen])

  // Lead capture popup state
  const [isLeadPopupOpen, setIsLeadPopupOpen] = useState(false)

  // Global trigger to reopen inquiry popup from any CTA across the website
  useEffect(() => {
    const handleOpenInquiry = () => setIsLeadPopupOpen(true)
    window.addEventListener('open_lead_popup', handleOpenInquiry)
    window.openLeadPopup = handleOpenInquiry

    return () => {
      window.removeEventListener('open_lead_popup', handleOpenInquiry)
      delete window.openLeadPopup
    }
  }, [])

  // Listen to hash changes for deep linking
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase()
      const path = window.location.pathname.toLowerCase()
      const adminRoute =
        hash.startsWith('#admin') ||
        hash.startsWith('#/admin') ||
        hash.startsWith('#login') ||
        hash.startsWith('#/login') ||
        hash.startsWith('#admin-login') ||
        path.startsWith('/admin') ||
        path.startsWith('/login')
      setIsAdmin(adminRoute)

      if (adminRoute) return

      if (hash === '#about') {
        setCurrentPage('about')
      } else if (hash === '#services') {
        setCurrentPage('services')
      } else if (hash === '#portfolio') {
        setCurrentPage('portfolio')
      } else if (hash === '#team') {
        setCurrentPage('team')
      } else if (hash === '#contact') {
        setCurrentPage('contact')
      } else if (hash === '#home' || hash === '') {
        setCurrentPage('home')
      }
    }
    handleHash()
    window.addEventListener('hashchange', handleHash)
    window.addEventListener('popstate', handleHash)
    return () => {
      window.removeEventListener('hashchange', handleHash)
      window.removeEventListener('popstate', handleHash)
    }
  }, [])

  if (isAdmin) {
    return <AdminApp />
  }

  const navigateTo = (page) => {
    setCurrentPage(page)
    window.location.hash = page === 'home' ? '#home' : '#' + page
    window.scrollTo({ top: 0, behavior: 'instant' })
    setMobileMenuOpen(false)
  }

  return (
    <div className="app-root">
      {/* Top Edge Glowing Emerald Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Container with background */}
      <div 
        className={`landing-page ${currentPage === 'services' ? 'services-page-landing' : ''}`} 
        style={{ 
          backgroundImage: currentPage === 'services' ? 'none' : `url(${heroBg})` 
        }}
      >
        {/* Background overlay for smooth gradient depth */}
        <div className="bg-glow"></div>

        {/* Header / Navbar (Persistent on scroll across all pages with frosted glass effect) */}
        <header className={`navbar navbar-revealed ${isScrolled ? 'is-scrolled' : ''}`}>
          <div className="nav-container">
            <div 
              className="brand-wrapper" 
              onClick={() => navigateTo('home')}
              style={{ cursor: 'pointer' }}
              title="Eduvidh - Home"
            >
              <img 
                src={logoImg} 
                alt="Eduvidh Software & IT Services" 
                className="brand-logo" 
                loading="eager"
                fetchpriority="high"
                decoding="sync"
                style={{ height: '48px', width: 'auto' }}
              />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="nav-links desktop-nav-links">
              <a 
                href="#home" 
                className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo('home')
                }}
              >
                Home
              </a>
              <a 
                href="#about" 
                className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo('about')
                }}
              >
                About
              </a>
              <a 
                href="#services" 
                className={`nav-link ${currentPage === 'services' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo('services')
                }}
              >
                Services
              </a>
              <a 
                href="#portfolio" 
                className={`nav-link ${currentPage === 'portfolio' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo('portfolio')
                }}
              >
                Portfolio
              </a>
              <a 
                href="#team" 
                className={`nav-link ${currentPage === 'team' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo('team')
                }}
              >
                Team
              </a>
              <a 
                href="#contact" 
                className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo('contact')
                }}
              >
                Contact
              </a>
            </nav>

            <div className="nav-action">
              <button 
                className="btn-quote desktop-quote-btn"
                onClick={() => setIsLeadPopupOpen(true)}
              >
                <span>Get a Quote</span>
                <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>

              <button 
                className={`mobile-toggle ${mobileMenuOpen ? 'is-active' : ''}`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Navigation Menu"
                aria-expanded={mobileMenuOpen}
              >
                <span className="hamburger-bar" />
                <span className="hamburger-bar" />
                <span className="hamburger-bar" />
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Navigation Drawer & Backdrop */}
        <div 
          className={`mobile-nav-backdrop ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />

        <aside className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`} aria-hidden={!mobileMenuOpen}>
          <div className="mobile-drawer-header">
            <div 
              className="brand-wrapper" 
              onClick={() => navigateTo('home')}
              style={{ cursor: 'pointer' }}
              title="Eduvidh - Home"
            >
              <img 
                src={logoImg} 
                alt="Eduvidh" 
                className="brand-logo mobile-logo" 
                style={{ height: '40px', width: 'auto' }}
              />
            </div>
            <button
              type="button"
              className="mobile-drawer-close-btn"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2.2" fill="none">
                <line x1="18" y1="6" x2="6" y2="18" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="6" y1="6" x2="18" y2="18" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <nav className="mobile-drawer-nav">
            <button
              type="button"
              className={`mobile-drawer-item ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => navigateTo('home')}
            >
              <span>Home</span>
              <span className="mobile-item-arrow">→</span>
            </button>
            <button
              type="button"
              className={`mobile-drawer-item ${currentPage === 'about' ? 'active' : ''}`}
              onClick={() => navigateTo('about')}
            >
              <span>About Us</span>
              <span className="mobile-item-arrow">→</span>
            </button>
            <button
              type="button"
              className={`mobile-drawer-item ${currentPage === 'services' ? 'active' : ''}`}
              onClick={() => navigateTo('services')}
            >
              <span>Our Services</span>
              <span className="mobile-item-arrow">→</span>
            </button>
            <button
              type="button"
              className={`mobile-drawer-item ${currentPage === 'portfolio' ? 'active' : ''}`}
              onClick={() => navigateTo('portfolio')}
            >
              <span>Portfolio Showcase</span>
              <span className="mobile-item-arrow">→</span>
            </button>
            <button
              type="button"
              className={`mobile-drawer-item ${currentPage === 'team' ? 'active' : ''}`}
              onClick={() => navigateTo('team')}
            >
              <span>Our Team</span>
              <span className="mobile-item-arrow">→</span>
            </button>
            <button
              type="button"
              className={`mobile-drawer-item ${currentPage === 'contact' ? 'active' : ''}`}
              onClick={() => navigateTo('contact')}
            >
              <span>Contact Us</span>
              <span className="mobile-item-arrow">→</span>
            </button>
          </nav>

          <div className="mobile-drawer-footer">
            <button 
              type="button"
              className="mobile-drawer-cta-btn"
              onClick={() => {
                setMobileMenuOpen(false)
                setIsLeadPopupOpen(true)
              }}
            >
              <span>Get a Free Quote</span>
              <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
            <div className="mobile-drawer-contact-info">
              <div>✉ contact@eduvidh.com</div>
              <div>⚡ Software & IT Services</div>
            </div>
          </div>
        </aside>

        {/* HERO AREA:
            - If currentPage === 'home': Renders HeroSection
            - If currentPage === 'about': Renders Exact About Hero
            - If currentPage === 'services': Renders Exact Services Hero & Cards
            - If currentPage === 'portfolio': Renders Exact Portfolio Hero & Cards
            - If currentPage === 'team': Renders Exact Team Hero
            - If currentPage === 'contact': Renders Exact Contact Hero
        */}
        <Suspense fallback={<div className="hero-suspense-shimmer" style={{ minHeight: '60vh' }} />}>
          {currentPage === 'home' && (
            <HeroSection 
              onNavigate={navigateTo} 
              triggerEntrance={true} 
            />
          )}

          {currentPage === 'about' && (
            <AboutHero />
          )}

          {currentPage === 'services' && (
            <ServicesHero onNavigate={navigateTo} />
          )}

          {currentPage === 'portfolio' && (
            <PortfolioHero onNavigate={navigateTo} />
          )}

          {currentPage === 'team' && (
            <TeamHero />
          )}

          {currentPage === 'contact' && (
            <ContactHero onNavigate={navigateTo} />
          )}
        </Suspense>
      </div>

      {/* CONTENT SECTIONS BELOW THE HERO */}
      {currentPage === 'home' && (
        <Suspense fallback={<div className="section-suspense-shimmer" style={{ minHeight: '30vh' }} />}>
          {/* SECTION 01 — ABOUT INTRODUCTION */}
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <AboutSection onNavigate={navigateTo} />
          </ScrollReveal>

          {/* SECTION 02 — OUR SERVICES */}
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <ServicesSection onNavigate={navigateTo} />
          </ScrollReveal>

          {/* SECTION 03 — WHY CHOOSE EDUVIDH? */}
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <WhyChooseSection />
          </ScrollReveal>

          {/* SECTION 03.5 — CORE FOUNDATIONS (MISSION, VISION, VALUES) */}
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <CoreFoundationsSection />
          </ScrollReveal>

          {/* SECTION 04 — FEATURED PROJECTS */}
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <ProjectsSection onNavigate={navigateTo} />
          </ScrollReveal>

          {/* SECTION 05 — OUR METHODOLOGY (PREMIUM IMAGE-FIRST 3D TIMELINE) */}
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <ProcessSection />
          </ScrollReveal>

          {/* SECTION 05.5 — ENGINEERING DISCIPLINE / HOW WE WORK */}
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <EngineeringDisciplineSection />
          </ScrollReveal>

          {/* SECTION 06 — TECHNOLOGIES WE USE */}
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <TechStackSection onNavigate={navigateTo} />
          </ScrollReveal>

          {/* SECTION 06.5 — OUR TEAM */}
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <TeamSection />
          </ScrollReveal>

          {/* SECTION 07 — CLIENT TESTIMONIALS */}
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <TestimonialsSection />
          </ScrollReveal>

          {/* SECTION 08 — FINAL CTA */}
          <ScrollReveal direction="up" distance={25} delay={0.04}>
            <CtaSection />
          </ScrollReveal>

          {/* SECTION 09 — FOOTER */}
          <ScrollReveal direction="up" distance={20} delay={0.04}>
            <Footer onNavigate={navigateTo} />
          </ScrollReveal>
        </Suspense>
      )}

      {currentPage === 'about' && (
        <Suspense fallback={<div className="section-suspense-shimmer" style={{ minHeight: '30vh' }} />}>
          <AboutSections onNavigate={navigateTo} />
        </Suspense>
      )}

      {currentPage === 'services' && (
        <Suspense fallback={<div className="section-suspense-shimmer" style={{ minHeight: '30vh' }} />}>
          <ServicesSections onNavigate={navigateTo} />
        </Suspense>
      )}

      {currentPage === 'portfolio' && (
        <Suspense fallback={<div className="section-suspense-shimmer" style={{ minHeight: '30vh' }} />}>
          <PortfolioSections onNavigate={navigateTo} />
        </Suspense>
      )}

      {currentPage === 'team' && (
        <Suspense fallback={<div className="section-suspense-shimmer" style={{ minHeight: '30vh' }} />}>
          <TeamSections onNavigate={navigateTo} />
        </Suspense>
      )}

      {currentPage === 'contact' && (
        <Suspense fallback={<div className="section-suspense-shimmer" style={{ minHeight: '30vh' }} />}>
          <ContactSections onNavigate={navigateTo} />
        </Suspense>
      )}

      {/* Premium Intelligent Lead Capture Popup Form */}
      <LeadCapturePopup
        isOpen={isLeadPopupOpen}
        onClose={() => setIsLeadPopupOpen(false)}
      />

      {/* Premium Global Animated Custom Cursor */}
      <CustomCursor />
    </div>
  )
}
