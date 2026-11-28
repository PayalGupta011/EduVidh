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
import logoImg from './assets/eduvidh_logo_original.webp'

import IntroAnimation from './components/IntroAnimation/IntroAnimation'
import CustomCursor from './components/CustomCursor/CustomCursor'
import { ScrollProgressBar, ScrollReveal } from './components/ScrollReveal/ScrollReveal'
import { LeadCapturePopup } from './components/LeadCapturePopup'
import VideoModal from './components/VideoModal'

// Critical Components
import HeroSection from './components/HeroSection/HeroSection'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import ForCompaniesSection from './components/ForCompaniesSection'
import TrainingCareersSection from './components/TrainingCareersSection'
import { ContactHero } from './components/ContactPage'

// Lazy loaded sections
const EngineeringDisciplineSection = lazy(() => import('./components/EngineeringDisciplineSection'))
const WhyChooseSection = lazy(() => import('./components/WhyChooseSection'))
const Footer = lazy(() => import('./components/Footer'))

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
  const [activeSection, setActiveSection] = useState('home')
  const [selectedEnquiryType, setSelectedEnquiryType] = useState('Hiring & Staffing')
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
  
  // Cinematic Brand Intro: Shown once per browser session
  const [showIntro, setShowIntro] = useState(() => {
    try {
      const hash = window.location.hash.toLowerCase()
      if (hash === '#intro') return true
      const seen = sessionStorage.getItem('eduvidh_intro_seen') || sessionStorage.getItem('softonexa_intro_seen')
      if (seen) return false
      return hash === '#home' || hash === ''
    } catch (e) {
      return false
    }
  })

  // Intelligent Lead Capture Popup State (Displayed once per session after ~800ms)
  const [isLeadPopupOpen, setIsLeadPopupOpen] = useState(false)
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  useEffect(() => {
    if (isAdmin || showIntro) return

    try {
      const seen = sessionStorage.getItem('eduvidh_lead_popup_seen') || sessionStorage.getItem('softonexa_lead_popup_seen')
      if (seen) return
    } catch (e) {
      return
    }

    const timer = setTimeout(() => {
      setIsLeadPopupOpen(true)
    }, 1200)

    return () => clearTimeout(timer)
  }, [isAdmin, showIntro])

  // Global triggers to reopen inquiry popup or video modal from any CTA
  useEffect(() => {
    const handleOpenInquiry = () => setIsLeadPopupOpen(true)
    const handleOpenVideo = () => setIsVideoModalOpen(true)
    window.addEventListener('open_lead_popup', handleOpenInquiry)
    window.addEventListener('open_video_modal', handleOpenVideo)
    window.openLeadPopup = handleOpenInquiry
    window.openVideoModal = handleOpenVideo

    return () => {
      window.removeEventListener('open_lead_popup', handleOpenInquiry)
      window.removeEventListener('open_video_modal', handleOpenVideo)
      delete window.openLeadPopup
      delete window.openVideoModal
    }
  }, [])

  // Listen to hash changes for deep linking (#home, #about, #services, #companies, #careers, #process, #contact, #video, #intro)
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

      if (hash === '#intro') {
        try {
          sessionStorage.removeItem('eduvidh_intro_seen')
          sessionStorage.removeItem('softonexa_intro_seen')
        } catch (e) {}
        setShowIntro(true)
      } else if (hash === '#video' || hash === '#ads' || hash === '#ad') {
        setIsVideoModalOpen(true)
      } else if (hash && hash !== '#' && hash !== '#home') {
        const targetId = hash.replace(/^#\/?/, '')
        const el = document.getElementById(targetId)
        if (el) {
          setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 120)
          setActiveSection(targetId)
        }
      } else {
        setActiveSection('home')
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

  const scrollToSection = (id, enquiryType = null) => {
    if (enquiryType) {
      setSelectedEnquiryType(enquiryType)
    }
    setActiveSection(id)
    if (id === 'home' || id === '') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      try {
        window.history.pushState(null, '', '#home')
      } catch (e) {}
      setMobileMenuOpen(false)
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      try {
        window.history.pushState(null, '', '#' + id)
      } catch (e) {}
    }
    setMobileMenuOpen(false)
  }

  // Logo 3-Click Intro Replay Engine
  const logoClickTimeoutRef = useRef(null)
  const logoClickCountRef = useRef(0)

  const handleLogoClick = () => {
    logoClickCountRef.current += 1

    if (logoClickTimeoutRef.current) {
      clearTimeout(logoClickTimeoutRef.current)
    }

    if (logoClickCountRef.current >= 3) {
      logoClickCountRef.current = 0
      try {
        sessionStorage.removeItem('eduvidh_intro_seen')
        sessionStorage.removeItem('softonexa_intro_seen')
      } catch (e) {}
      setShowIntro(true)
      scrollToSection('home')
      return
    }

    logoClickTimeoutRef.current = setTimeout(() => {
      logoClickCountRef.current = 0
    }, 800)

    scrollToSection('home')
  }

  return (
    <div className="app-root">
      {/* Top Edge Glowing Purple Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Cinematic Brand Introduction */}
      {showIntro && (
        <IntroAnimation onComplete={() => setShowIntro(false)} />
      )}

      {/* Container with background */}
      <div 
        className="landing-page" 
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="bg-glow"></div>

        {/* Header / Navbar */}
        <header className={`navbar ${showIntro ? 'navbar-intro-pending' : 'navbar-revealed'} ${isScrolled ? 'is-scrolled' : ''}`}>
          <div className="nav-container">
            <div 
              className="brand-wrapper" 
              onClick={handleLogoClick}
              style={{ cursor: 'pointer' }}
              title="Eduvidh - Home (Click 3 times to replay intro)"
            >
              <img 
                src={logoImg} 
                alt="Eduvidh" 
                className="brand-logo" 
                loading="eager"
                fetchpriority="high"
                decoding="sync"
              />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="nav-links desktop-nav-links">
              <a 
                href="#home" 
                className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('home')
                }}
              >
                Home
              </a>
              <a 
                href="#about" 
                className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('about')
                }}
              >
                About Us
              </a>
              <a 
                href="#services" 
                className={`nav-link ${activeSection === 'services' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('services')
                }}
              >
                Services
              </a>
              <a 
                href="#companies" 
                className={`nav-link ${activeSection === 'companies' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('companies')
                }}
              >
                For Companies
              </a>
              <a 
                href="#careers" 
                className={`nav-link ${activeSection === 'careers' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('careers')
                }}
              >
                Training & Careers
              </a>
              <a 
                href="#contact" 
                className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('contact')
                }}
              >
                Contact Us
              </a>
            </nav>

            <div className="nav-action">
              <button 
                className="btn-quote desktop-quote-btn"
                onClick={() => scrollToSection('contact', 'Hiring & Staffing')}
              >
                <span>Discuss Requirements</span>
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
              onClick={handleLogoClick}
              style={{ cursor: 'pointer' }}
              title="Eduvidh - Home"
            >
              <img 
                src={logoImg} 
                alt="Eduvidh" 
                className="brand-logo mobile-logo" 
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
                <line x1="6" y1="6" x2="18" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <nav className="mobile-drawer-nav">
            <button
              type="button"
              className={`mobile-drawer-item ${activeSection === 'home' ? 'active' : ''}`}
              onClick={() => scrollToSection('home')}
            >
              <span>Home</span>
              <span className="mobile-item-arrow">→</span>
            </button>
            <button
              type="button"
              className={`mobile-drawer-item ${activeSection === 'about' ? 'active' : ''}`}
              onClick={() => scrollToSection('about')}
            >
              <span>About Us</span>
              <span className="mobile-item-arrow">→</span>
            </button>
            <button
              type="button"
              className={`mobile-drawer-item ${activeSection === 'services' ? 'active' : ''}`}
              onClick={() => scrollToSection('services')}
            >
              <span>Our Services</span>
              <span className="mobile-item-arrow">→</span>
            </button>
            <button
              type="button"
              className={`mobile-drawer-item ${activeSection === 'companies' ? 'active' : ''}`}
              onClick={() => scrollToSection('companies')}
            >
              <span>For Companies</span>
              <span className="mobile-item-arrow">→</span>
            </button>
            <button
              type="button"
              className={`mobile-drawer-item ${activeSection === 'careers' ? 'active' : ''}`}
              onClick={() => scrollToSection('careers')}
            >
              <span>Training & Careers</span>
              <span className="mobile-item-arrow">→</span>
            </button>
            <button
              type="button"
              className={`mobile-drawer-item ${activeSection === 'process' ? 'active' : ''}`}
              onClick={() => scrollToSection('process')}
            >
              <span>How We Work</span>
              <span className="mobile-item-arrow">→</span>
            </button>
            <button
              type="button"
              className={`mobile-drawer-item ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={() => scrollToSection('contact')}
            >
              <span>Contact Us</span>
              <span className="mobile-item-arrow">→</span>
            </button>
          </nav>

          <div className="mobile-drawer-footer">
            <button 
              type="button"
              className="mobile-drawer-cta-btn"
              onClick={() => scrollToSection('contact', 'Hiring & Staffing')}
            >
              <span>Discuss Requirements</span>
              <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
            <div className="mobile-drawer-contact-info">
              <div>⚡ Connecting Talent • Building Skills</div>
              <div>💼 IT Staffing & Technology Services</div>
            </div>
          </div>
        </aside>

        {/* SECTION 01 — HERO BANNER (#home) */}
        <div id="home" style={{ scrollMarginTop: '90px' }}>
          <HeroSection 
            onNavigate={scrollToSection} 
            onOpenEnquiry={(type) => scrollToSection('contact', type)}
            onWatchVideo={() => setIsVideoModalOpen(true)}
            triggerEntrance={!showIntro} 
          />
        </div>
      </div>

      {/* CONTENT SECTIONS */}
      <Suspense fallback={<div className="section-suspense-shimmer" style={{ minHeight: '30vh' }} />}>
        {/* SECTION 02 — ABOUT US (#about) */}
        <div id="about" style={{ scrollMarginTop: '90px' }}>
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <AboutSection 
              onNavigate={scrollToSection} 
              onWatchVideo={() => setIsVideoModalOpen(true)}
            />
          </ScrollReveal>
        </div>

        {/* SECTION 03 — OUR SERVICES (#services) */}
        <div id="services" style={{ scrollMarginTop: '90px' }}>
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <ServicesSection onNavigate={scrollToSection} />
          </ScrollReveal>
        </div>

        {/* SECTION 04 — FOR COMPANIES (#companies) */}
        <div id="companies" style={{ scrollMarginTop: '90px' }}>
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <ForCompaniesSection onNavigate={scrollToSection} />
          </ScrollReveal>
        </div>

        {/* SECTION 05 — TRAINING & CAREERS (#careers) */}
        <div id="careers" style={{ scrollMarginTop: '90px' }}>
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <TrainingCareersSection onNavigate={scrollToSection} />
          </ScrollReveal>
        </div>

        {/* SECTION 06 — HOW WE WORK (#process) */}
        <div id="process" style={{ scrollMarginTop: '90px' }}>
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <EngineeringDisciplineSection />
          </ScrollReveal>
        </div>

        {/* SECTION 06.5 — WHY CHOOSE EDUVIDH */}
        <div id="why-us" style={{ scrollMarginTop: '90px' }}>
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <WhyChooseSection />
          </ScrollReveal>
        </div>

        {/* SECTION 07 — CONTACT US (#contact) */}
        <div id="contact" style={{ scrollMarginTop: '90px' }}>
          <ScrollReveal direction="up" distance={30} delay={0.04}>
            <ContactHero 
              onNavigate={scrollToSection} 
              initialEnquiryType={selectedEnquiryType} 
            />
          </ScrollReveal>
        </div>

        {/* FOOTER */}
        <ScrollReveal direction="up" distance={20} delay={0.04}>
          <Footer onNavigate={scrollToSection} />
        </ScrollReveal>
      </Suspense>

      {/* Cinema Grade Video Ad Modal */}
      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />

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
