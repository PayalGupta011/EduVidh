import React from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import './ScrollReveal.css'

/**
 * SOFTONEXA Premium Scroll Animation System
 * 
 * Provides:
 * 1. ScrollReveal: Smooth view-based entrance animation with customizable direction, distance & blur.
 * 2. ScrollStaggerContainer & ScrollStaggerItem: Sequential staggered card/element reveals.
 * 3. ScrollProgressBar: Top-edge glowing purple scroll reading indicator.
 */

const EASING = [0.22, 1, 0.36, 1]

export function ScrollReveal({
  children,
  className = '',
  direction = 'up', // 'up' | 'down' | 'left' | 'right' | 'none'
  distance = 22,
  duration = 0.5,
  delay = 0,
  blur = false, // Keep false for full-section containers to preserve 120 FPS native scrolling
  amount = 0.02, // Activates promptly as soon as section starts entering viewport
  margin = '0px 0px -40px 0px',
  once = true,
  style = {},
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style} {...props}>
        {children}
      </div>
    )
  }

  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: distance, x: 0 }
      case 'down':
        return { y: -distance, x: 0 }
      case 'left':
        return { x: distance, y: 0 }
      case 'right':
        return { x: -distance, y: 0 }
      case 'none':
      default:
        return { x: 0, y: 0 }
    }
  }

  const initialPos = getInitialPosition()

  return (
    <motion.div
      className={`scroll-reveal-box ${className}`}
      initial={{
        opacity: 0,
        ...initialPos,
        filter: blur ? 'blur(4px)' : 'none'
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        filter: 'blur(0px)',
        transition: {
          duration,
          delay,
          ease: EASING
        }
      }}
      viewport={{ once, amount, margin }}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * Stagger Container for Grids / Lists of Cards
 */
export function ScrollStaggerContainer({
  children,
  className = '',
  stagger = 0.1,
  delay = 0.05,
  amount = 0.12,
  once = true,
  style = {},
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style} {...props}>
        {children}
      </div>
    )
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay
      }
    }
  }

  return (
    <motion.div
      className={`scroll-stagger-container ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * Individual Stagger Item within ScrollStaggerContainer
 */
export function ScrollStaggerItem({
  children,
  className = '',
  distance = 28,
  duration = 0.58,
  blur = true,
  style = {},
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style} {...props}>
        {children}
      </div>
    )
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: distance,
      filter: blur ? 'blur(5px)' : 'none',
      scale: 0.98
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: {
        duration,
        ease: EASING
      }
    }
  }

  return (
    <motion.div
      className={`scroll-stagger-item ${className}`}
      variants={itemVariants}
      style={{ willChange: 'transform, opacity', ...style }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * Top-Edge Glowing Purple Scroll Reading Progress Bar
 * Uses direct GPU composited transform to eliminate main-thread spring physics lag during fast scrolls
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className="scroll-progress-bar-indicator"
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
    />
  )
}

