import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import logoImg from '../../assets/logo_transparent.webp'
import './IntroAnimation.css'

export default function IntroAnimation({ onComplete }) {
  const [isExiting, setIsExiting] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const videoRef = useRef(null)
  const audioContextRef = useRef(null)
  const synthGainRef = useRef(null)

  // Interactive subtle mouse parallax for HUD controls
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window
      const normX = (e.clientX / innerWidth - 0.5) * 2
      const normY = (e.clientY / innerHeight - 0.5) * 2
      setMousePos({ x: normX, y: normY })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Guarantee seamless video autoplay
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        if (videoRef.current) {
          videoRef.current.muted = true
          videoRef.current.play().catch(() => {})
        }
      })
    }
  }, [])

  // Web Audio API ambient futuristic drone synth toggle
  const toggleSound = () => {
    try {
      if (!audioContextRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext
        audioContextRef.current = new AudioCtx()

        const osc1 = audioContextRef.current.createOscillator()
        const osc2 = audioContextRef.current.createOscillator()
        const gain = audioContextRef.current.createGain()
        const filter = audioContextRef.current.createBiquadFilter()

        osc1.type = 'sine'
        osc1.frequency.setValueAtTime(110, audioContextRef.current.currentTime)
        osc2.type = 'triangle'
        osc2.frequency.setValueAtTime(164.81, audioContextRef.current.currentTime)

        filter.type = 'lowpass'
        filter.frequency.setValueAtTime(450, audioContextRef.current.currentTime)

        gain.gain.setValueAtTime(0.001, audioContextRef.current.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.08, audioContextRef.current.currentTime + 1.2)

        osc1.connect(filter)
        osc2.connect(filter)
        filter.connect(gain)
        gain.connect(audioContextRef.current.destination)

        osc1.start()
        osc2.start()
        synthGainRef.current = gain
        setIsMuted(false)
        return
      }

      if (isMuted) {
        if (audioContextRef.current.state === 'suspended') {
          audioContextRef.current.resume()
        }
        if (synthGainRef.current) {
          synthGainRef.current.gain.cancelScheduledValues(audioContextRef.current.currentTime)
          synthGainRef.current.gain.exponentialRampToValueAtTime(0.08, audioContextRef.current.currentTime + 0.5)
        }
        setIsMuted(false)
      } else {
        if (synthGainRef.current) {
          synthGainRef.current.gain.cancelScheduledValues(audioContextRef.current.currentTime)
          synthGainRef.current.gain.exponentialRampToValueAtTime(0.0001, audioContextRef.current.currentTime + 0.4)
        }
        setIsMuted(true)
      }
    } catch (e) {
      setIsMuted(!isMuted)
    }
  }

  // Smooth cinematic transition into homepage
  const handleTransition = () => {
    if (isExiting) return
    setIsExiting(true)

    if (audioContextRef.current && synthGainRef.current) {
      try {
        synthGainRef.current.gain.cancelScheduledValues(audioContextRef.current.currentTime)
        synthGainRef.current.gain.exponentialRampToValueAtTime(0.0001, audioContextRef.current.currentTime + 0.4)
      } catch (e) {}
    }

    try {
      sessionStorage.setItem('softonexa_intro_seen', 'true')
    } catch (e) {}

    setTimeout(() => {
      if (onComplete) onComplete()
    }, 650)
  }

  // Replay video
  const handleWatchIntro = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => {})
    }
  }

  return (
    <div
      className={`intro-cinematic-root ${isExiting ? 'is-exiting' : ''}`}
      role="dialog"
      aria-label="Cinematic 3D Brand Experience"
    >
      {/* 1. CINEMATIC FULLSCREEN ENHANCED BACKGROUND VIDEO */}
      <div className="intro-video-wrapper">
        <video
          ref={videoRef}
          className="intro-video-element"
          src="/intro-video.mp4"
          poster="/intro-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setVideoLoaded(true)}
        />
        {/* Subtle atmospheric vignette */}
        <div className="intro-vignette" aria-hidden="true" />
      </div>

      {/* 2. TOP BRAND & CONTROLS HEADER */}
      <header className="intro-top-bar">
        <div className="intro-brand-box">
          <img
            src={logoImg}
            alt="EDUVIDH"
            className="intro-brand-logo"
            loading="eager"
          />
          <div className="intro-brand-text-col">
            <span className="intro-brand-name">EDUVIDH</span>
            <span className="intro-brand-sub">Web Solution Pvt. Ltd.</span>
          </div>
          <div className="intro-brand-divider" aria-hidden="true" />
          <span className="intro-brand-tagline">Engineering Digital Experiences.</span>
        </div>

        <div className="intro-controls-box">
          <button
            type="button"
            onClick={toggleSound}
            className={`intro-sound-toggle-btn ${!isMuted ? 'is-active' : ''}`}
            aria-label={isMuted ? 'Turn Sound On' : 'Mute Sound'}
            title={isMuted ? 'Turn Sound On' : 'Mute Sound'}
          >
            {isMuted ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={handleTransition}
            className="intro-skip-btn"
            title="Skip Intro to Homepage"
          >
            <span>Skip Intro</span>
            <span className="intro-skip-arrow">→</span>
          </button>
        </div>
      </header>

      {/* 3. INTERACTIVE HERO CTAS (Positioned seamlessly with the video motion graphics) */}
      <main className="intro-stage-container">
        <motion.div
          className="intro-interactive-ctas"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 4.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            transform: `translate3d(${mousePos.x * -6}px, ${mousePos.y * -4}px, 0)`
          }}
        >
          <button
            type="button"
            onClick={handleTransition}
            className="intro-cta-primary"
            aria-label="Explore Eduvidh Website"
          >
            <span>Explore Eduvidh</span>
            <span className="intro-cta-arrow">→</span>
            <div className="intro-btn-shimmer" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleWatchIntro}
            className="intro-cta-secondary"
            aria-label="Replay Cinematic Intro"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="intro-play-icon">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            <span>Watch Intro</span>
          </button>
        </motion.div>
      </main>

      {/* 4. CINEMATIC WIPE LIGHT REVEAL (ON EXIT) */}
      <AnimatePresence>
        {isExiting && (
          <motion.div
            className="intro-exit-wipe"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1.04 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
