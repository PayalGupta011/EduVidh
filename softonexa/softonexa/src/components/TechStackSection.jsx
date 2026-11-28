import React, { useState, useEffect, useRef, useMemo } from 'react'
import centerArchImg from '../assets/tech-center-architecture.webp'
import strokeUnderline from '../assets/stroke_underline.webp'

/**
 * Authentic Official SVG Logos for all 12 Technologies
 */
const TechLogos = {
  react: () => (
    <svg viewBox="-11.5 -10.23174 23 20.46348" width="28" height="28">
      <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  ),
  typescript: () => (
    <svg viewBox="0 0 128 128" width="26" height="26">
      <rect width="128" height="128" rx="20" fill="#3178C6" />
      <path
        fill="#FFFFFF"
        d="M38 46h52v12H68v46H54V58H38V46zm52 38c3.2 2 6.8 3.5 10.7 3.5 4.5 0 7-2 7-5 0-3.3-3.2-4.6-8.5-6.5-7.5-2.6-12.7-6.2-12.7-14.2 0-9.2 7.5-15.8 19-15.8 5.5 0 10.4 1.5 14.3 3.8l-3.5 10.5c-3-1.8-6.6-2.9-10.4-2.9-4.5 0-6.6 2-6.6 4.5 0 3 3.2 4.2 8.7 6.2 8 3 12.6 6.7 12.6 14.6 0 9.8-7.7 16.4-20 16.4-6.5 0-12.4-1.8-17.1-4.8l3.5-10.3z"
      />
    </svg>
  ),
  javascript: () => (
    <svg viewBox="0 0 128 128" width="26" height="26">
      <rect width="128" height="128" rx="20" fill="#F7DF1E" />
      <path
        fill="#000000"
        d="M38 90c1.7 2.7 4 4.5 7.8 4.5 4 0 6.6-2 6.6-7V46h13v42c0 10.6-6.2 16.5-17.6 16.5-8.5 0-13.6-4.5-16.2-9.6L38 90zm37-3c3 4.5 8.2 7.5 15.4 7.5 6.5 0 10.7-3.3 10.7-7.8 0-5.4-4.4-7.4-11.8-10.6-10.5-4.5-15.4-9.3-15.4-18.7 0-10.8 8.4-18.4 21.6-18.4 9 0 15 3.3 19 9.8l-8 5.6c-2.3-3.7-5.5-5.3-10.4-5.3-4.7 0-8 2.8-8 6.4 0 4.4 3.3 6.3 10.5 9.4 11.8 5 17 9.8 17 19.8 0 12-9.6 19.5-23.8 19.5-11 0-18.2-4.5-22.3-11.8l7.5-5.8z"
      />
    </svg>
  ),
  nodejs: () => (
    <svg viewBox="0 0 128 128" width="26" height="26">
      <rect width="128" height="128" rx="20" fill="#5FA04E" />
      <path
        fill="#FFFFFF"
        d="M64 26l38 22v44L64 114 26 92V48l38-22zm0 14L38 55v34l26 15 26-15V55L64 40zm14 36c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5 4.5 2 4.5 4.5-2 4.5-4.5 4.5zm-28 0c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5 4.5 2 4.5 4.5-2 4.5-4.5 4.5z"
      />
    </svg>
  ),
  express: () => (
    <svg viewBox="0 0 128 128" width="26" height="26">
      <text
        x="64"
        y="78"
        fontSize="54"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
        textAnchor="middle"
        fill="#17152B"
        letterSpacing="-2"
      >
        ex
      </text>
    </svg>
  ),
  mongodb: () => (
    <svg viewBox="0 0 128 128" width="26" height="26">
      <path
        fill="#47A248"
        d="M64 12c-2.3 8-18 27.6-18 51.5 0 25.2 16.5 44 18 52.5 1.5-8.5 18-27.3 18-52.5 0-23.9-15.7-43.5-18-51.5z"
      />
      <path
        fill="#13AA52"
        d="M64 12c-.5 1.8-1 4-1.5 6.4 5.3 19.4 12 37.4 12 45.1 0 25.2-16.5 44-18 52.5v-104z"
      />
      <path
        fill="#FFFFFF"
        opacity="0.75"
        d="M64 32v72c-1.3-4.5-8-18.5-8-36 0-16.2 6.5-30 8-36z"
      />
    </svg>
  ),
  aws: () => (
    <svg viewBox="0 0 128 128" width="30" height="30">
      <path
        fill="#232F3E"
        d="M39 60c-1.2-1-3-1.6-5.2-1.6-4.5 0-8.2 2.6-8.2 8.4 0 5 3.3 7.8 7.6 7.8 2.6 0 4.6-.9 6-2.5v2h5.8V53h-6v7zm-5.6 10.4c-2.2 0-3.7-1.3-3.7-3.6 0-2.5 1.7-3.7 4-3.7 1.7 0 3.2.7 4.1 1.8v3.5c-.8 1.3-2.4 2-4.4 2zm35.2-7.8l-4 17h-5.8l-3.3-12.8L47 79.6h-5.8L37 62.6h6.2l2.4 12 3.2-12h5.4l3.3 12 2.4-12h5.7zm11 17.4c-3.4 0-6.6-1.5-8.2-3.4l3.8-3.5c1.1 1.4 3 2.5 5 2.5 2.2 0 3.6-.9 3.6-2.4 0-1.6-1.5-2.2-4.4-3.3-4.5-1.7-7.2-3.6-7.2-7.6 0-4.6 3.6-7.8 9.2-7.8 3.3 0 5.8 1.2 7.4 2.8l-3.5 3.5c-1.1-1.1-2.4-1.9-4.2-1.9-2 0-3.3.9-3.3 2.2 0 1.5 1.4 2.1 4.3 3.1 4.7 1.8 7.3 3.8 7.3 7.8 0 5-4 8-9.8 8z"
      />
      <path
        fill="#FF9900"
        d="M25 88c21.8 16 57 16 78 0 1.5-1.1 3.2.7 2.2 2-23.7 18-62.7 18-82.4 0-1.2-1.1.4-2.8 2.2-2z"
      />
      <path
        fill="#FF9900"
        d="M103 84c-1.6 3.7-4 7-7.2 9.6-1 .8-.5 1.8.6 1.4 4.5-1.8 8.8-5 11.6-9.2 1-1.4-.4-2.8-2-1.8z"
      />
    </svg>
  ),
  firebase: () => (
    <svg viewBox="0 0 128 128" width="26" height="26">
      <path
        fill="#FFA000"
        d="M26 95l16-62c.6-2.5 3.8-3 5-.9l14 24-35 38.9z"
      />
      <path
        fill="#F57C00"
        d="M61 56l14-27c1.2-2.3 4.5-2 5.3.5l22 65.5-41.3-39z"
      />
      <path
        fill="#FFCA28"
        d="M26 95l38 21c2.2 1.2 4.8 1.2 7 0l31-21-38-66c-1-1.8-3.5-2-4.8-.4L26 95z"
      />
    </svg>
  ),
  flutter: () => (
    <svg viewBox="0 0 128 128" width="26" height="26">
      <path fill="#02569B" d="M78 14L28 64l15 15L93 29z" />
      <path fill="#0175C2" d="M63 79l-22 22 15 15 37-37z" />
      <path fill="#13B9FD" d="M63 79l15-15 15 15-15 15z" />
      <path fill="#29B6F6" d="M78 94l15 15-22 6 7-21z" />
    </svg>
  ),
  python: () => (
    <svg viewBox="0 0 128 128" width="26" height="26">
      <path
        fill="#3776AB"
        d="M63.5 14C45 14 46 22 46 22l.02 8.3h18.2v2.5H35S23 31.4 23 50.3c0 19 10.4 18.3 10.4 18.3h6.2v-8.7c0-10 8.5-9.8 8.5-9.8h18.1c10 0 9.8-9.4 9.8-9.4V23.7s1-9.7-12.5-9.7zm-6.2 5.5c1.8 0 3.3 1.5 3.3 3.3 0 1.8-1.5 3.3-3.3 3.3-1.8 0-3.3-1.5-3.3-3.3 0-1.8 1.5-3.3 3.3-3.3z"
      />
      <path
        fill="#FFD438"
        d="M64.5 114c18.5 0 17.5-8 17.5-8l-.02-8.3H63.8v-2.5H93s12 1.4 12-17.5c0-19-10.4-18.3-10.4-18.3h-6.2v8.7c0 10-8.5 9.8-8.5 9.8H61.8c-10 0-9.8 9.4-9.8 9.4v17s-1 9.7 12.5 9.7zm6.2-5.5c-1.8 0-3.3-1.5-3.3-3.3 0-1.8 1.5-3.3 3.3-3.3 1.8 0 3.3 1.5 3.3 3.3 0 1.8-1.5 3.3-3.3 3.3z"
      />
    </svg>
  ),
  java: () => (
    <svg viewBox="0 0 128 128" width="26" height="26">
      <path
        fill="#5382A1"
        d="M48 88c14 1 29 1 42-4 0 0-4 3-12 5-15 4-33 3-41 1 0 0 3-1 11-2z"
      />
      <path
        fill="#E76F00"
        d="M58 20c4 4-2 9-5 12-4 5-3 9-1 13-4-4-5-9-3-13 3-4 6-8 9-12zm16 8c3 4-2 8-5 11-4 4-2 8 0 12-4-4-5-8-3-12 3-4 6-7 8-11z"
      />
      <path
        fill="#5382A1"
        d="M34 68c0 14 18 18 36 18 19 0 34-4 34-18H34zm70 0c6 1 10 5 10 9 0 7-8 9-14 9l4-4c3-1 6-2 6-5 0-3-3-5-6-5v-4z"
      />
    </svg>
  ),
  figma: () => (
    <svg viewBox="0 0 128 128" width="26" height="26">
      <path fill="#F24E1E" d="M44 24h20v20H44a10 10 0 0 1 0-20z" />
      <path fill="#FF7262" d="M64 24h20a10 10 0 0 1 0 20H64V24z" />
      <path fill="#A259FF" d="M44 44h20v20H44a10 10 0 0 1 0-20z" />
      <path fill="#1ABCFE" d="M64 44h20a10 10 0 0 1 0 20 10 10 0 0 1-10 10H64V44z" />
      <path fill="#0ACF83" d="M44 64h20v20a10 10 0 0 1-10 10 10 10 0 0 1-10-10V64z" />
    </svg>
  )
}

/**
 * 12 Modern Technologies with authentic categories, descriptions, feature bullet points,
 * and orbital coordinates relative to the orbital ecosystem.
 */
const technologiesData = [
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    badgeText: 'Frontend',
    description:
      'A powerful JavaScript library for building fast, interactive, and scalable user interfaces.',
    features: [
      'Component-Based Architecture',
      'High Performance with Virtual DOM',
      'Large & Active Ecosystem'
    ],
    logoKey: 'react',
    brandColor: '#61DAFB',
    // Orbital coordinates (isometric ellipse: center 50%, 50%, Rx=42%, Ry=38%)
    leftPercent: 50.0,
    topPercent: 12.0
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Language',
    badgeText: 'Core Language',
    description:
      'The universal programming language of the web, powering dynamic and reactive client & server logic.',
    features: [
      'Universal Browser & Server Standard',
      'Asynchronous Event-Driven Engine',
      'Modern ESNext Syntax & Features'
    ],
    logoKey: 'javascript',
    brandColor: '#F7DF1E',
    leftPercent: 74.1,
    topPercent: 18.9
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    badgeText: 'Backend Runtime',
    description:
      'An asynchronous event-driven JavaScript runtime designed to build scalable network applications.',
    features: [
      'High-Throughput Non-Blocking I/O',
      'Single-Threaded Event Loop',
      'Vast NPM Package Ecosystem'
    ],
    logoKey: 'nodejs',
    brandColor: '#5FA04E',
    leftPercent: 89.5,
    topPercent: 37.0
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'Framework',
    badgeText: 'API Framework',
    description:
      'Fast, unopinionated, minimalist web framework for Node.js, engineering resilient REST and GraphQL APIs.',
    features: [
      'Robust Routing & Middleware Pipeline',
      'Ultra-Low Latency Execution',
      'Effortless Database Integration'
    ],
    logoKey: 'express',
    brandColor: '#17152B',
    leftPercent: 90.6,
    topPercent: 59.8
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    badgeText: 'NoSQL Database',
    description:
      'A flexible, document-based NoSQL database built for modern cloud applications and high scalability.',
    features: [
      'Flexible JSON-like BSON Schema',
      'Built-In Auto-Sharding & Replication',
      'High-Performance Query Indexing'
    ],
    logoKey: 'mongodb',
    brandColor: '#47A248',
    leftPercent: 77.0,
    topPercent: 79.1
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'Cloud',
    badgeText: 'Cloud Infrastructure',
    description:
      'Comprehensive and broadly adopted cloud platform offering over 200 fully featured global cloud services.',
    features: [
      '99.999% High-Availability Multi-Region',
      'Elastic Auto-Scaling & Lambda Serverless',
      'Enterprise Zero-Trust Compliance'
    ],
    logoKey: 'aws',
    brandColor: '#FF9900',
    leftPercent: 57.3,
    topPercent: 87.4
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Cloud Platform',
    badgeText: 'BaaS Platform',
    description:
      "Google's cloud platform for building and scaling real-time web and mobile backends with zero server maintenance.",
    features: [
      'Instant Realtime Firestore Sync',
      'Managed Multi-Provider Auth',
      'Serverless Cloud Functions & Hosting'
    ],
    logoKey: 'firebase',
    brandColor: '#FFA000',
    leftPercent: 35.6,
    topPercent: 85.7
  },
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'Mobile',
    badgeText: 'Cross-Platform',
    description:
      "Google's open-source multi-platform framework for building natively compiled, beautiful mobile apps.",
    features: [
      'Single Codebase for iOS & Android',
      '120 FPS High-Performance Canvas',
      'Rich Customizable Widget Ecosystem'
    ],
    logoKey: 'flutter',
    brandColor: '#02569B',
    leftPercent: 17.8,
    topPercent: 74.4
  },
  {
    id: 'python',
    name: 'Python',
    category: 'AI & Backend',
    badgeText: 'AI & Backend',
    description:
      'High-level programming language revered for AI, machine learning, data engineering, and rapid development.',
    features: [
      'Dominant AI/ML Ecosystem (PyTorch, TF)',
      'Clean & Highly Expressive Syntax',
      'High-Performance Microservices (FastAPI)'
    ],
    logoKey: 'python',
    brandColor: '#3776AB',
    leftPercent: 8.6,
    topPercent: 56.6
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Enterprise',
    badgeText: 'Enterprise Core',
    description:
      'Battle-tested, object-oriented language engineering mission-critical banking and enterprise backends worldwide.',
    features: [
      'JVM High-Throughput Concurrency',
      'Enterprise Frameworks (Spring Boot)',
      'Uncompromising Memory & Thread Control'
    ],
    logoKey: 'java',
    brandColor: '#E76F00',
    leftPercent: 10.5,
    topPercent: 37.0
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'UI/UX Design',
    badgeText: 'Design System',
    description:
      'Collaborative interface design tool transforming modern UX workflows, design systems, and rapid prototyping.',
    features: [
      'Real-Time Multiplayer Collaboration',
      'Reusable Component Design Systems',
      'High-Fidelity Interactive Prototypes'
    ],
    logoKey: 'figma',
    brandColor: '#A259FF',
    leftPercent: 23.0,
    topPercent: 20.9
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Language',
    badgeText: 'Type-Safe',
    description:
      'Typed superset of JavaScript that compiles to plain JavaScript, guaranteeing bug-free enterprise scale.',
    features: [
      'Compile-Time Static Type Checking',
      'Enhanced IDE Autocomplete & Tooling',
      'Seamless Enterprise Refactoring'
    ],
    logoKey: 'typescript',
    brandColor: '#3178C6',
    leftPercent: 39.1,
    topPercent: 13.3
  }
]

/**
 * Subcomponent 1: Individual Floating Technology Node (Planetary Satellite Card)
 */
export function TechnologyNode({
  tech,
  isSelected,
  onClick,
  nodeRef,
  onHoverStart,
  onHoverEnd
}) {
  const LogoComponent = TechLogos[tech.logoKey]

  return (
    <button
      type="button"
      ref={nodeRef}
      className={`tech-node-tile ${isSelected ? 'is-selected' : ''}`}
      style={{
        left: `${tech.leftPercent}%`,
        top: `${tech.topPercent}%`
      }}
      onClick={() => onClick(tech)}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      aria-label={`Select ${tech.name}`}
      aria-pressed={isSelected}
    >
      <div className="tech-node-logo-box">
        {LogoComponent ? <LogoComponent /> : null}
      </div>
      <span className="tech-node-name">{tech.name}</span>

      {/* Selected Indicator Halo */}
      {isSelected && <span className="tech-node-glow-halo" aria-hidden="true" />}
    </button>
  )
}

/**
 * Subcomponent 2: Central 3D Layered Architecture Illustration (The Sun)
 */
export function CentralArchitecture() {
  return (
    <div className="tech-center-arch-wrap" aria-hidden="true">
      {/* Ambient Radial Glow */}
      <div className="tech-center-glow" />

      {/* Floating 3D Architecture Graphic */}
      <img
        src={centerArchImg}
        alt="3D Layered Software Architecture"
        className="tech-center-arch-img"
        loading="lazy" decoding="async"
      />

      {/* Soft Contact Shadow beneath 3D Layers */}
      <div className="tech-center-shadow" />
    </div>
  )
}

/**
 * Subcomponent 3: Circular Orbital Ecosystem with Continuous Slow Planetary Revolution
 */
export function OrbitalEcosystem({ technologies, selectedTech, onSelectTech }) {
  const nodeRefs = useRef([])
  const beamRef = useRef(null)
  const angleRef = useRef(0)
  const isHoveredRef = useRef(false)
  const animFrameRef = useRef(null)
  const lastTimeRef = useRef(null)
  const selectedTechRef = useRef(selectedTech)

  // Keep selectedTechRef in sync across renders without stopping the animation
  useEffect(() => {
    selectedTechRef.current = selectedTech
  }, [selectedTech])

  // Precompute base elliptical angles (center 50%, 50%, Rx=42%, Ry=38%)
  const baseAngles = useMemo(() => {
    return technologies.map((tech) => {
      const dx = (tech.leftPercent - 50) / 42
      const dy = (tech.topPercent - 50) / 38
      return Math.atan2(dy, dx)
    })
  }, [technologies])

  // Continuous planetary orbit animation loop: moves all technology cards slowly and smoothly
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) return

    // Slow, elegant planetary speed: 1 full majestic revolution every 85 seconds (~0.074 rad/s)
    const baseAngularSpeed = (2 * Math.PI) / 85

    const animate = (time) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = time
      }
      const delta = Math.min((time - lastTimeRef.current) / 1000, 0.1)
      lastTimeRef.current = time

      // Gentle speed adjustment if a specific card is hovered, but NEVER freeze completely
      const currentSpeed = isHoveredRef.current
        ? (2 * Math.PI) / 135
        : baseAngularSpeed

      angleRef.current = (angleRef.current + currentSpeed * delta) % (2 * Math.PI)

      // Move all 12 technology cards slowly along the ellipse
      for (let i = 0; i < technologies.length; i++) {
        const el = nodeRefs.current[i]
        if (!el) continue
        const th = baseAngles[i] + angleRef.current
        const x = 50 + 42 * Math.cos(th)
        const y = 50 + 38 * Math.sin(th)
        el.style.left = `${x.toFixed(3)}%`
        el.style.top = `${y.toFixed(3)}%`
      }

      // Smoothly update the dynamic glowing connector beam to follow the selected card live
      if (selectedTechRef.current && beamRef.current) {
        const idx = technologies.findIndex(
          (t) => t.id === selectedTechRef.current.id
        )
        if (idx !== -1) {
          const currentTh = baseAngles[idx] + angleRef.current
          const x = 50 + 42 * Math.cos(currentTh)
          const y = 50 + 38 * Math.sin(currentTh)
          const startX = x * 10
          const startY = y * 7
          beamRef.current.setAttribute(
            'd',
            `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${(startX + 120).toFixed(
              1
            )} ${(startY - 40).toFixed(1)}, 860 ${(startY + 20).toFixed(1)}, 980 260`
          )
        }
      }

      animFrameRef.current = requestAnimationFrame(animate)
    }

    animFrameRef.current = requestAnimationFrame(animate)

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current)
      }
      lastTimeRef.current = null
    }
  }, [technologies, baseAngles])

  return (
    <div
      className="tech-orbital-ecosystem"
      role="region"
      aria-label="Orbital Tech Ecosystem"
    >
      {/* Background Orbital Guide Rings & Radiance */}
      <div className="tech-orbit-radiance" aria-hidden="true" />

      {/* SVG Orbit Ellipses & Dynamic Connector Beam */}
      <svg
        className="tech-orbit-svg"
        viewBox="0 0 1000 700"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="orbitBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7800E8" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#A855F7" stopOpacity="1" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0.9" />
          </linearGradient>

          <filter id="orbitBeamGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer Orbit Guide Ring */}
        <ellipse
          cx="500"
          cy="350"
          rx="470"
          ry="310"
          fill="none"
          stroke="rgba(120, 0, 232, 0.08)"
          strokeWidth="1.2"
        />

        {/* Middle Main Orbit Ring (where cards slowly orbit like planets) */}
        <ellipse
          cx="500"
          cy="350"
          rx="420"
          ry="266"
          fill="none"
          stroke="rgba(120, 0, 232, 0.22)"
          strokeWidth="1.8"
          strokeDasharray="6 8"
          className="tech-orbit-svg-ring"
        />

        {/* Inner Orbit Guide Ring */}
        <ellipse
          cx="500"
          cy="350"
          rx="270"
          ry="165"
          fill="none"
          stroke="rgba(120, 0, 232, 0.12)"
          strokeWidth="1.4"
        />

        {/* Dynamic Curved Glowing Beam connecting selected card live to right info panel */}
        {selectedTech && (
          <path
            ref={beamRef}
            d={`M ${selectedTech.leftPercent * 10} ${selectedTech.topPercent * 7} C ${
              selectedTech.leftPercent * 10 + 120
            } ${selectedTech.topPercent * 7 - 40}, 860 ${
              selectedTech.topPercent * 7 + 20
            }, 980 260`}
            fill="none"
            stroke="url(#orbitBeamGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#orbitBeamGlow)"
            className="tech-connector-beam"
          />
        )}
      </svg>

      {/* Central 3D Layered Architecture (Sun) */}
      <CentralArchitecture />

      {/* 12 Floating Planetary Technology Cards */}
      {technologies.map((tech, idx) => (
        <TechnologyNode
          key={tech.id}
          tech={tech}
          nodeRef={(el) => (nodeRefs.current[idx] = el)}
          isSelected={selectedTech?.id === tech.id}
          onClick={onSelectTech}
          onHoverStart={() => {
            isHoveredRef.current = true
          }}
          onHoverEnd={() => {
            isHoveredRef.current = false
          }}
        />
      ))}
    </div>
  )
}

/**
 * Subcomponent 4: Interactive Technology Details Panel
 */
export function TechnologyDetailsPanel({ tech, onClose, onNavigate }) {
  if (!tech) return null

  const LogoComponent = TechLogos[tech.logoKey]

  const handleViewProjects = () => {
    if (typeof onNavigate === 'function') {
      onNavigate('portfolio')
    } else {
      const el = document.getElementById('projects') || document.querySelector('.section-projects')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.location.hash = '#projects'
      }
    }
  }

  return (
    <aside
      className="tech-details-panel"
      role="region"
      aria-label={`${tech.name} Details`}
    >
      {/* Top Header Row */}
      <div className="tech-panel-header">
        <div className="tech-panel-identity">
          <div className="tech-panel-logo-box">
            {LogoComponent ? <LogoComponent /> : null}
          </div>
          <div className="tech-panel-titles">
            <h3 className="tech-panel-name">{tech.name}</h3>
            <span className="tech-panel-badge">{tech.badgeText}</span>
          </div>
        </div>

        {/* Close Button */}
        {onClose && (
          <button
            type="button"
            className="tech-panel-close-btn"
            onClick={onClose}
            aria-label="Close details panel"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {/* Description Paragraph */}
      <p className="tech-panel-desc">{tech.description}</p>

      {/* Feature Bullet Points */}
      <ul className="tech-panel-feature-list">
        {tech.features.map((feature, idx) => (
          <li key={idx} className="tech-panel-feature-item">
            <span className="tech-panel-check-circle" aria-hidden="true">
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span className="tech-panel-feature-text">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <div className="tech-panel-cta-wrap">
        <button
          type="button"
          className="tech-panel-cta-btn"
          onClick={handleViewProjects}
        >
          <span>View Projects</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </aside>
  )
}

/**
 * Subcomponent 5: Bottom Statistics Bar
 */
export function TechStackStats() {
  const stats = [
    {
      id: 'core',
      value: '12+',
      label: 'Core Technologies',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
    },
    {
      id: 'production',
      value: '100%',
      label: 'Production Ready',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      )
    },
    {
      id: 'scalable',
      value: 'Scalable',
      label: 'Cloud-Native Stack',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        </svg>
      )
    },
    {
      id: 'secure',
      value: 'Secure',
      label: 'Enterprise Grade',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      )
    }
  ]

  return (
    <div className="tech-stats-bar" role="region" aria-label="Technology Stack Metrics">
      {stats.map((stat, idx) => (
        <div key={stat.id} className="tech-stat-item">
          <div className="tech-stat-icon" aria-hidden="true">
            {stat.icon}
          </div>
          <div className="tech-stat-text">
            <span className="tech-stat-value">{stat.value}</span>
            <span className="tech-stat-label">{stat.label}</span>
          </div>
          {idx < stats.length - 1 && (
            <div className="tech-stat-divider" aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  )
}

/**
 * Main Component: TechStackSection
 */
export default function TechStackSection({ onNavigate }) {
  // Default selected technology is React.js matching reference screenshot
  const [selectedTech, setSelectedTech] = useState(technologiesData[0])
  const [isPanelOpen, setIsPanelOpen] = useState(true)

  const handleSelectTech = (tech) => {
    setSelectedTech(tech)
    setIsPanelOpen(true)
  }

  const handleClosePanel = () => {
    setIsPanelOpen(false)
  }

  return (
    <section className="section-tech" id="tech-stack">
      <div className="section-container">
        {/* Centered Section Header */}
        <div className="section-header-center">
          <div className="section-badge">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
            <span>TECH STACK</span>
          </div>

          <h2 className="section-heading">
            Powered By{' '}
            <span className="tech-heading-highlight">
              <span className="text-gradient">Modern Technologies</span>
              <img
                src={strokeUnderline}
                alt=""
                className="heading-stroke-underline"
                aria-hidden="true"
              />
            </span>
            .
          </h2>

          <p className="section-subtitle">
            We build on industry-standard, high-performance frameworks and battle-tested cloud platforms.
          </p>
        </div>

        {/* Main Interactive Stage: Orbital Ecosystem on Left, Details Panel on Right */}
        <div className="tech-stage-layout">
          {/* Subtle Background Ambience & Dot Grids */}
          <div className="tech-stage-ambient-glow" aria-hidden="true" />
          <div className="tech-stage-dots left" aria-hidden="true" />
          <div className="tech-stage-dots right" aria-hidden="true" />

          {/* Left Orbital Arena */}
          <div className="tech-orbit-column">
            <OrbitalEcosystem
              technologies={technologiesData}
              selectedTech={selectedTech}
              onSelectTech={handleSelectTech}
            />
          </div>

          {/* Right Floating Technology Details Panel */}
          {isPanelOpen && selectedTech && (
            <div className="tech-panel-column">
              <TechnologyDetailsPanel
                tech={selectedTech}
                onClose={handleClosePanel}
                onNavigate={onNavigate}
              />
            </div>
          )}
        </div>

        {/* Bottom Statistics Bar */}
        <TechStackStats />
      </div>
    </section>
  )
}
