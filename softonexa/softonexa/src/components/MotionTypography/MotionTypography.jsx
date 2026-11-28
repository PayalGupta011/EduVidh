import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './MotionTypography.css'

/**
 * SOFTONEXA Premium Motion Typography System
 * 
 * Strict Guidelines:
 * - TEXT ANIMATION ONLY.
 * - Preserve 100% of existing CSS classes, layout, fonts, colors, and positioning.
 * - Word-by-word reveal with vertical slide, blur-to-sharp transitions, and natural spring easing.
 * - Underline reveal from left to right.
 * - Respects prefers-reduced-motion for accessibility.
 */

// Natural spring easing [0.22, 1, 0.36, 1] (Apple/Vercel style smooth physics)
const SMOOTH_EASE = [0.22, 1, 0.36, 1]

// Heading Master Container Variants
export const headingContainerVariants = {
  hidden: { opacity: 0 },
  visible: (custom = {}) => ({
    opacity: 1,
    transition: {
      staggerChildren: custom.stagger !== undefined ? custom.stagger : 0.048,
      delayChildren: custom.delay !== undefined ? custom.delay : 0.12
    }
  })
}

// Individual Word Variants (Blur-to-sharp + upward entrance)
export const wordVariants = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: 'blur(8px)',
    scale: 0.98
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      duration: 0.58,
      ease: SMOOTH_EASE
    }
  }
}

// Highlighted Gradient Word Variants (with gentle text glow & shimmer)
export const gradientWordVariants = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: 'blur(8px)',
    scale: 0.98
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      duration: 0.62,
      ease: SMOOTH_EASE
    }
  }
}

// Stroke Underline Drawing Variant (Left-to-right reveal)
export const underlineVariants = {
  hidden: {
    scaleX: 0,
    opacity: 0,
    transformOrigin: 'left center'
  },
  visible: (custom = {}) => ({
    scaleX: 1,
    opacity: 1,
    transformOrigin: 'left center',
    transition: {
      duration: 0.68,
      delay: custom.delay !== undefined ? custom.delay : 0.48,
      ease: SMOOTH_EASE
    }
  })
}

// Badge Entrance Variants
export const badgeVariants = {
  hidden: {
    opacity: 0,
    y: 12,
    filter: 'blur(4px)',
    scale: 0.96
  },
  visible: (custom = {}) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      duration: 0.52,
      delay: custom.delay !== undefined ? custom.delay : 0.05,
      ease: SMOOTH_EASE
    }
  })
}

// Paragraph Master Container Variants
export const paragraphContainerVariants = {
  hidden: { opacity: 0 },
  visible: (custom = {}) => ({
    opacity: 1,
    transition: {
      staggerChildren: custom.stagger !== undefined ? custom.stagger : 0.024,
      delayChildren: custom.delay !== undefined ? custom.delay : 0.38
    }
  })
}

// Paragraph Word Variants (subtle, fast, highly readable)
export const paragraphWordVariants = {
  hidden: {
    opacity: 0,
    y: 10,
    filter: 'blur(4px)'
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.46,
      ease: SMOOTH_EASE
    }
  }
}

// Button Text Variants
export const buttonTextVariants = {
  hidden: {
    opacity: 0,
    y: 8,
    filter: 'blur(3px)'
  },
  visible: (custom = {}) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.48,
      delay: custom.delay !== undefined ? custom.delay : 0.55,
      ease: SMOOTH_EASE
    }
  })
}

/**
 * AnimatedHeading Component
 * Wraps existing heading tag (h1, h2, etc.) while preserving exact styling and layout.
 */
export function AnimatedHeading({
  children,
  className = '',
  as = 'h1',
  delay = 0.12,
  stagger = 0.048,
  style = {},
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()
  const MotionTag = motion[as] || motion.h1

  if (shouldReduceMotion) {
    const Tag = as
    return <Tag className={className} style={style} {...props}>{children}</Tag>
  }

  return (
    <MotionTag
      className={`motion-heading-root ${className}`}
      variants={headingContainerVariants}
      initial="hidden"
      animate="visible"
      custom={{ delay, stagger }}
      style={style}
      {...props}
    >
      {children}
    </MotionTag>
  )
}

/**
 * AnimatedWord Component
 * Wraps a single word for staggered reveal.
 */
export function AnimatedWord({
  children,
  className = '',
  space = true,
  style = {}
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return (
      <span className={className} style={style}>
        {children}
        {space ? ' ' : ''}
      </span>
    )
  }

  return (
    <motion.span
      className={`motion-word-item ${className}`}
      variants={wordVariants}
      style={{
        display: 'inline-block',
        whiteSpace: space ? 'pre' : 'normal',
        verticalAlign: 'baseline',
        ...style
      }}
    >
      {children}
      {space ? ' ' : ''}
    </motion.span>
  )
}

/**
 * AnimatedGradientWord Component
 * Preserves gradient styling with smooth reveal.
 */
export function AnimatedGradientWord({
  children,
  className = 'highlight-text',
  space = true,
  style = {}
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return (
      <span className={className} style={style}>
        {children}
        {space ? ' ' : ''}
      </span>
    )
  }

  return (
    <motion.span
      className={`motion-word-item motion-gradient-word ${className}`}
      variants={gradientWordVariants}
      style={{
        display: 'inline-block',
        whiteSpace: space ? 'pre' : 'normal',
        verticalAlign: 'baseline',
        ...style
      }}
    >
      {children}
      {space ? ' ' : ''}
    </motion.span>
  )
}

/**
 * AnimatedUnderline Component
 * Draws the existing stroke underline image from left to right.
 */
export function AnimatedUnderline({
  src,
  className = 'stroke-underline-img',
  delay = 0.48,
  alt = '',
  style = {},
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <img src={src} className={className} alt={alt} style={style} {...props} />
  }

  return (
    <motion.img
      src={src}
      className={`motion-underline-img ${className}`}
      variants={underlineVariants}
      initial="hidden"
      animate="visible"
      custom={{ delay }}
      alt={alt}
      aria-hidden="true"
      style={{
        transformOrigin: 'left center',
        ...style
      }}
      {...props}
    />
  )
}

/**
 * AnimatedBadge Component
 * Reveals hero badge with smooth fade and upward movement.
 */
export function AnimatedBadge({
  children,
  className = 'company-badge',
  delay = 0.05,
  style = {},
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className} style={style} {...props}>{children}</div>
  }

  return (
    <motion.div
      className={`motion-badge-root ${className}`}
      variants={badgeVariants}
      initial="hidden"
      animate="visible"
      custom={{ delay }}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * AnimatedParagraph Component
 * Reveals paragraph text word-by-word with smooth blur-to-sharp & upward slide.
 */
export function AnimatedParagraph({
  children,
  className = '',
  delay = 0.38,
  stagger = 0.022,
  style = {},
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <p className={className} style={style} {...props}>{children}</p>
  }

  // If plain string, automatically split by words to animate smoothly
  if (typeof children === 'string') {
    const words = children.split(' ')
    return (
      <motion.p
        className={`motion-paragraph-root ${className}`}
        variants={paragraphContainerVariants}
        initial="hidden"
        animate="visible"
        custom={{ delay, stagger }}
        style={style}
        {...props}
      >
        {words.map((word, index) => (
          <motion.span
            key={index}
            variants={paragraphWordVariants}
            style={{
              display: 'inline-block',
              whiteSpace: 'pre',
              verticalAlign: 'baseline'
            }}
          >
            {word + (index < words.length - 1 ? ' ' : '')}
          </motion.span>
        ))}
      </motion.p>
    )
  }

  // If custom children, wrap in container
  return (
    <motion.p
      className={`motion-paragraph-root ${className}`}
      variants={paragraphContainerVariants}
      initial="hidden"
      animate="visible"
      custom={{ delay, stagger }}
      style={style}
      {...props}
    >
      {children}
    </motion.p>
  )
}

/**
 * AnimatedButtonText Component
 * Animates text inside CTA buttons without changing button structure or styling.
 */
export function AnimatedButtonText({
  children,
  className = '',
  delay = 0.52,
  style = {},
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <span className={className} style={style} {...props}>{children}</span>
  }

  return (
    <motion.span
      className={`motion-btn-text ${className}`}
      variants={buttonTextVariants}
      initial="hidden"
      animate="visible"
      custom={{ delay }}
      style={{
        display: 'inline-block',
        verticalAlign: 'middle',
        ...style
      }}
      {...props}
    >
      {children}
    </motion.span>
  )
}

