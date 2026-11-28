import React, { useEffect, useState, useRef, useCallback } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import './CustomCursor.css'

/**
 * Premium Animated Custom Cursor for SOFTONEXA
 * 
 * Features:
 * 1. Glowing purple precision tip pointer (zero lag, 120fps hardware-accelerated).
 * 2. Trailing secondary orb with fluid spring physics.
 * 3. Particle stardust trail rendered via zero-overhead Canvas 2D.
 * 4. Ambient soft purple radial glow that gently follows cursor coordinates.
 * 5. Smooth scaling & frosted purple glass morphing over interactive elements.
 * 6. Expanding circular ripple shockwave on every click.
 * 7. Magnetic attraction to CTA buttons with spring recoil.
 * 8. Automatic detection & graceful fallback for touch devices (native cursor restored).
 */

const PALETTE = [
  'rgba(121, 0, 245, 0.85)',
  'rgba(168, 85, 247, 0.85)',
  'rgba(192, 132, 252, 0.8)',
  'rgba(233, 213, 255, 0.75)',
  'rgba(76, 0, 184, 0.8)'
]

export default function CustomCursor() {
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isText, setIsText] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [hoverLabel, setHoverLabel] = useState('')
  const [ripples, setRipples] = useState([])

  // Raw instantaneous mouse coordinates
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Secondary Trailing Orb with fluid spring dynamics (stiffness: 320, damping: 26)
  const orbX = useSpring(mouseX, { stiffness: 320, damping: 26, mass: 0.5 })
  const orbY = useSpring(mouseY, { stiffness: 320, damping: 26, mass: 0.5 })

  // Soft Ambient Radial Glow with relaxed spring easing
  const glowX = useSpring(mouseX, { stiffness: 140, damping: 22, mass: 0.8 })
  const glowY = useSpring(mouseY, { stiffness: 140, damping: 22, mass: 0.8 })

  // Canvas ref for particle trail
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animFrameRef = useRef(null)
  const lastSpawnPos = useRef({ x: -100, y: -100 })
  const currentMagneticEl = useRef(null)
  const isScrollingRef = useRef(false)
  const scrollTimeoutRef = useRef(null)

  // Listen to window scroll & wheel to pause heavy layout calculations during fast scrolls
  useEffect(() => {
    if (isTouchDevice) return

    const handleScrollOrWheel = () => {
      isScrollingRef.current = true

      // Reset any active magnetic pull during scroll so elements stay in flow
      if (currentMagneticEl.current) {
        currentMagneticEl.current.style.transform = 'translate3d(0, 0, 0)'
        currentMagneticEl.current = null
      }

      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
      scrollTimeoutRef.current = setTimeout(() => {
        isScrollingRef.current = false
      }, 120)
    }

    window.addEventListener('scroll', handleScrollOrWheel, { passive: true })
    window.addEventListener('wheel', handleScrollOrWheel, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScrollOrWheel)
      window.removeEventListener('wheel', handleScrollOrWheel)
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
    }
  }, [isTouchDevice])

  // Check for touch / mobile device
  useEffect(() => {
    const checkTouch = () => {
      const isTouch =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(hover: none) and (pointer: coarse)').matches

      setIsTouchDevice(isTouch)

      if (!isTouch) {
        document.documentElement.classList.add('softonexa-custom-cursor-enabled')
      } else {
        document.documentElement.classList.remove('softonexa-custom-cursor-enabled')
      }
    }

    checkTouch()
    window.addEventListener('resize', checkTouch, { passive: true })
    return () => {
      window.removeEventListener('resize', checkTouch)
      document.documentElement.classList.remove('softonexa-custom-cursor-enabled')
    }
  }, [])

  // Canvas setup & Particle Animation Loop
  const spawnParticles = useCallback((x, y) => {
    const dx = x - lastSpawnPos.current.x
    const dy = y - lastSpawnPos.current.y
    const dist = Math.hypot(dx, dy)

    if (dist < 7) return // Don't spawn if stationary or barely moved
    lastSpawnPos.current = { x, y }

    const count = dist > 40 ? 2 : 1
    for (let i = 0; i < count; i++) {
      if (particlesRef.current.length > 28) {
        particlesRef.current.shift()
      }
      particlesRef.current.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.9 + dx * 0.04,
        vy: (Math.random() - 0.5) * 0.9 + dy * 0.04 - 0.25, // Gentle float
        size: Math.random() * 2.8 + 1.2,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 0.8,
        decay: 0.03 + Math.random() * 0.02
      })
    }

    // Start loop if not already running
    if (!animFrameRef.current) {
      loopParticles()
    }
  }, [])

  const loopParticles = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      animFrameRef.current = null
      return
    }
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      animFrameRef.current = null
      return
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const particles = particlesRef.current
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]
      p.x += p.vx
      p.y += p.vy
      p.alpha -= p.decay
      p.size *= 0.97

      if (p.alpha <= 0.05 || p.size <= 0.4) {
        particles.splice(i, 1)
        continue
      }

      ctx.save()
      ctx.globalAlpha = Math.max(0, p.alpha)
      ctx.fillStyle = p.color
      ctx.shadowColor = '#a855f7'
      ctx.shadowBlur = 8
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    if (particles.length > 0) {
      animFrameRef.current = requestAnimationFrame(loopParticles)
    } else {
      animFrameRef.current = null
    }
  }, [])

  // Resize canvas to match window
  useEffect(() => {
    if (isTouchDevice) return

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth
        canvasRef.current.height = window.innerHeight
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [isTouchDevice])

  // Mouse event listeners
  useEffect(() => {
    if (isTouchDevice) return

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e

      if (!isVisible) setIsVisible(true)

      mouseX.set(clientX)
      mouseY.set(clientY)

      // Zero-overhead during fast scrolling: skip DOM inspection & layout calculations
      if (isScrollingRef.current) return

      spawnParticles(clientX, clientY)

      // Interactive Elements Detection
      const target = e.target
      if (!target) return

      // Check text input
      const isTextInput = target.closest('input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea')
      if (isTextInput) {
        setIsText(true)
        setIsHovered(false)
        setHoverLabel('')
      } else {
        setIsText(false)

        // Check interactive elements
        const interactiveEl = target.closest(
          'a, button, [role="button"], .btn, .btn-primary, .btn-secondary, .btn-brand, .btn-quote, .cta-btn-main, .cta-btn-secondary, .service-explore-btn, .portfolio-view-all-btn, .service-card, .project-card, .why-card, .time-filter-btn, .portfolio-filter-btn, [data-cursor-hover], .interactive, .intro-skip-pill, .intro-explore-btn'
        )

        if (interactiveEl) {
          setIsHovered(true)
          const customLabel = interactiveEl.getAttribute('data-cursor-label') || ''
          setHoverLabel(customLabel)
        } else {
          setIsHovered(false)
          setHoverLabel('')
        }
      }

      // Magnetic Attraction to CTA buttons
      const magneticTarget = target.closest(
        'button, a.btn-quote, .btn-primary, .btn-secondary, .btn-brand, .cta-btn-main, .cta-btn-secondary, .service-explore-btn, .portfolio-view-all-btn, .contact-btn-submit, .intro-skip-pill, .intro-explore-btn, [data-magnetic]'
      )

      if (magneticTarget) {
        if (currentMagneticEl.current && currentMagneticEl.current !== magneticTarget) {
          // Reset previous
          currentMagneticEl.current.style.transform = 'translate3d(0, 0, 0)'
          currentMagneticEl.current.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
        }

        currentMagneticEl.current = magneticTarget
        const rect = magneticTarget.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const deltaX = clientX - centerX
        const deltaY = clientY - centerY

        // Subtle, elegant magnetic pull (max 10-12px)
        const pullFactor = 0.28
        const moveX = Math.max(-12, Math.min(12, deltaX * pullFactor))
        const moveY = Math.max(-10, Math.min(10, deltaY * pullFactor))

        magneticTarget.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`
        magneticTarget.style.transition = 'transform 0.1s cubic-bezier(0.2, 0.8, 0.2, 1)'
      } else if (currentMagneticEl.current) {
        currentMagneticEl.current.style.transform = 'translate3d(0, 0, 0)'
        currentMagneticEl.current.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
        currentMagneticEl.current = null
      }
    }

    const handleMouseDown = (e) => {
      setIsPressed(true)
      // Add expanding circular ripple
      const newRipple = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY
      }
      setRipples((prev) => [...prev.slice(-4), newRipple])

      // Auto clear after 600ms
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id))
      }, 600)
    }

    const handleMouseUp = () => {
      setIsPressed(false)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
      if (currentMagneticEl.current) {
        currentMagneticEl.current.style.transform = 'translate3d(0, 0, 0)'
        currentMagneticEl.current = null
      }
    }

    const handleMouseEnter = () => {
      setIsVisible(true)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mousedown', handleMouseDown, { passive: true })
    window.addEventListener('mouseup', handleMouseUp, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true })
    document.addEventListener('mouseenter', handleMouseEnter, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [isTouchDevice, isVisible, mouseX, mouseY, spawnParticles])

  if (isTouchDevice) {
    return null // Gracefully restore native cursor on touch / mobile devices
  }

  return (
    <div
      className={`softonexa-cursor-root ${isVisible ? 'is-visible' : ''}`}
      aria-hidden="true"
    >
      {/* 1. Canvas Layer for Particle Stardust Trail */}
      <canvas
        ref={canvasRef}
        className="softonexa-cursor-canvas"
      />

      {/* 2. Soft Ambient Radial Purple Glow (Atmospheric trailing background light) */}
      <motion.div
        className="cursor-ambient-glow"
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%'
        }}
      />

      {/* 3. Expanding Circular Ripples on Click */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            className="cursor-click-ripple"
            style={{
              left: ripple.x,
              top: ripple.y
            }}
            initial={{ scale: 0.15, opacity: 0.9 }}
            animate={{ scale: 2.8, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </AnimatePresence>

      {/* 4. Secondary Trailing Orb (Fluid Spring Follower) */}
      <motion.div
        className={`cursor-secondary-orb ${isHovered ? 'orb-hovered' : ''} ${
          isPressed ? 'orb-pressed' : ''
        } ${isText ? 'orb-text' : ''}`}
        style={{
          x: orbX,
          y: orbY,
          translateX: '-50%',
          translateY: '-50%'
        }}
      >
        {hoverLabel && (
          <span className="orb-hover-label">{hoverLabel}</span>
        )}
      </motion.div>

      {/* 5. Primary Precision Glowing Purple Pointer Dot (Zero Lag) */}
      <motion.div
        className={`cursor-primary-pointer ${isHovered ? 'pointer-hovered' : ''} ${
          isPressed ? 'pointer-pressed' : ''
        } ${isText ? 'pointer-text' : ''}`}
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%'
        }}
      >
        <span className="pointer-core-dot" />
        <span className="pointer-halo-glow" />
      </motion.div>
    </div>
  )
}
