import React, { useState, useEffect, useRef } from 'react'

/**
 * Laptop3D Component
 * Cinematic 3D MacBook-style interactive laptop for the About section.
 * Sequence:
 * 1. Initial State: Elegant three-quarter tilted 3D perspective.
 * 2. On Scroll Entry: Smoothly rotates front-facing and straightens up.
 * 3. Screen Activation: VS Code-inspired dark IDE activates with subtle purple glow.
 * 4. Typewriter Engine: Code types out character by character with realistic speed & pauses.
 * 5. Completion Effect: "BUILD SUCCESSFUL • Deployment Completed" appears with green indicator.
 */
export default function Laptop3D() {
  const containerRef = useRef(null)
  const [isFrontFacing, setIsFrontFacing] = useState(false)
  const [screenActive, setScreenActive] = useState(false)
  const [typedCharsCount, setTypedCharsCount] = useState(0)
  const [isBuildSuccessful, setIsBuildSuccessful] = useState(false)
  const hasTriggeredRef = useRef(false)

  // Target code to type out
  const targetCode = `import { createApp } from "eduvidh";

const application = {
  name: "Eduvidh Enterprise Suite",
  architecture: "Cloud & Workforce",
  performance: "High-Efficiency",
  security: "Enterprise-Ready",
  services: [
    "IT Staffing",
    "Payroll Support",
    "Vendor Partnerships"
  ],
};

export default application;`

  // Scroll observer to trigger 3D front-facing rotation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggeredRef.current) {
            hasTriggeredRef.current = true
            // STEP 02 & 03: Rotate towards front
            setIsFrontFacing(true)

            // STEP 04 & 05: After 1.3s rotation, activate screen & start typing
            setTimeout(() => {
              setScreenActive(true)
            }, 1300)
          }
        })
      },
      { threshold: 0.25 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Typewriter effect engine
  useEffect(() => {
    if (!screenActive) return

    if (typedCharsCount < targetCode.length) {
      const nextChar = targetCode[typedCharsCount]
      // Realistic typing cadence: slower on newlines and punctuation, faster on regular letters
      let delay = 32 + Math.random() * 20
      if (nextChar === '\n') delay = 140
      else if (nextChar === ';' || nextChar === '{' || nextChar === '}') delay = 90
      else if (nextChar === ' ') delay = 24

      const timer = setTimeout(() => {
        setTypedCharsCount((prev) => prev + 1)
      }, delay)

      return () => clearTimeout(timer)
    } else {
      // STEP 06 & 07: Typing finished -> Show BUILD SUCCESSFUL
      const completeTimer = setTimeout(() => {
        setIsBuildSuccessful(true)
      }, 400)
      return () => clearTimeout(completeTimer)
    }
  }, [screenActive, typedCharsCount, targetCode])

  // Helper to render typed code with syntax highlighting
  const currentCode = targetCode.slice(0, typedCharsCount)
  const lines = currentCode.split('\n')

  return (
    <div className="laptop-3d-scene" ref={containerRef}>
      {/* Ambient Radial Lighting Glow */}
      <div className="laptop-ambient-glow" aria-hidden="true" />

      {/* Floating Metric Badge 1: Top-Left (99.98% Uptime SLA) */}
      <div className="floating-metric-badge badge-top-left">
        <div className="badge-icon-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
        </div>
        <div>
          <div className="badge-value">99.98%</div>
          <div className="badge-label">Uptime SLA</div>
        </div>
      </div>

      {/* Floating Metric Badge 2: Top-Right (</> Code Badge) */}
      <div className="floating-metric-badge badge-top-right">
        <div className="badge-icon-box code-box">
          <span className="code-badge-symbol">&lt;/&gt;</span>
        </div>
      </div>

      {/* Floating Metric Badge 3: Bottom-Right (3.5x Faster Time to Market) */}
      <div className="floating-metric-badge badge-bottom-right">
        <div className="badge-icon-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        </div>
        <div>
          <div className="badge-value">3.5x</div>
          <div className="badge-label">Faster Time to Market</div>
        </div>
      </div>

      {/* 3D Transformable MacBook Model */}
      <div className={`macbook-3d-wrapper ${isFrontFacing ? 'front-facing' : 'tilted-preview'}`}>
        {/* Screen Lid (Top Half) */}
        <div className="macbook-lid">
          {/* Outer Metallic Bezel */}
          <div className="lid-metallic-rim">
            {/* Top Webcam Notch */}
            <div className="webcam-camera-dot" aria-hidden="true">
              <span className="cam-lens" />
            </div>

            {/* Display Screen */}
            <div className={`macbook-screen-canvas ${screenActive ? 'screen-lit' : ''}`}>
              {/* Screen Sheen / Reflection */}
              <div className="screen-glass-reflection" aria-hidden="true" />

              {/* IDE Top Window Chrome Bar */}
              <div className="ide-window-bar">
                <div className="ide-traffic-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>

                <div className="ide-tab-active">
                  <span className="tab-ts-icon">TS</span>
                  <span className="tab-file-name">eduvidh-core.config.ts</span>
                </div>

                <div className={`ide-build-tag ${isBuildSuccessful ? 'tag-success' : 'tag-prod'}`}>
                  {isBuildSuccessful ? (
                    <>
                      <span className="green-pulse-dot" /> BUILD SUCCESSFUL
                    </>
                  ) : (
                    <>
                      <span className="green-pulse-dot" /> PRODUCTION
                    </>
                  )}
                </div>
              </div>

              {/* IDE Workspace Area: Sidebar + Code Editor */}
              <div className="ide-workspace-body">
                {/* Left Mini Activity Sidebar */}
                <div className="ide-sidebar-rail">
                  <div className="rail-icon active" title="Explorer">
                    &lt;/&gt;
                  </div>
                  <div className="rail-icon" title="Architecture Layers">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </div>
                  <div className="rail-icon" title="Database Telemetry">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <ellipse cx="12" cy="5" rx="9" ry="3" />
                      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                    </svg>
                  </div>
                  <div className="rail-icon" title="Cloud Sync">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                    </svg>
                  </div>
                </div>

                {/* Code Viewport with Line Numbers and Typewriter */}
                <div className="ide-code-viewport">
                  {/* Line Numbers Column */}
                  <div className="ide-line-numbers" aria-hidden="true">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((num) => (
                      <span key={num} className={lines.length >= num ? 'num-active' : ''}>
                        {num}
                      </span>
                    ))}
                  </div>

                  {/* Syntax Highlighted Code Stream */}
                  <pre className="ide-code-stream">
                    <code>
                      {renderSyntaxCode(currentCode)}
                      <span className="blinking-caret" aria-hidden="true">
                        |
                      </span>
                    </code>
                  </pre>
                </div>
              </div>

              {/* IDE Bottom Terminal Panel / Status */}
              <div className="ide-bottom-panel">
                <div className="panel-status-item">
                  <span className="status-indicator-green" />
                  <span className="status-text">
                    {isBuildSuccessful
                      ? 'Deployment Completed • 100% PRODUCTION'
                      : screenActive
                      ? 'Compiling TypeScript AST...'
                      : 'System Ready'}
                  </span>
                </div>
                <div className="panel-status-meta">
                  <span>UTF-8</span>
                  <span>TypeScript 5.4</span>
                  <span>Git: main</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Laptop Hinge */}
        <div className="macbook-hinge" aria-hidden="true" />

        {/* Laptop Base (Keyboard Deck & Trackpad) */}
        <div className="macbook-base">
          {/* Metallic Top Lip Highlight */}
          <div className="base-metallic-top" />

          {/* Keyboard Recessed Well */}
          <div className="keyboard-well">
            {/* Function Row */}
            <div className="key-row f-row">
              <span className="key f-key esc">esc</span>
              {[...Array(12)].map((_, i) => (
                <span key={i} className="key f-key" />
              ))}
              <span className="key f-key power" />
            </div>

            {/* QWERTY Rows */}
            <div className="key-row">
              <span className="key tab-key">tab</span>
              {['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'].map((k) => (
                <span key={k} className="key char-key">{k}</span>
              ))}
              <span className="key del-key">delete</span>
            </div>

            <div className="key-row">
              <span className="key caps-key">caps</span>
              {['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'].map((k) => (
                <span key={k} className="key char-key">{k}</span>
              ))}
              <span className="key return-key">return</span>
            </div>

            <div className="key-row">
              <span className="key shift-key">shift</span>
              {['Z', 'X', 'C', 'V', 'B', 'N', 'M'].map((k) => (
                <span key={k} className="key char-key">{k}</span>
              ))}
              <span className="key shift-key">shift</span>
            </div>

            {/* Bottom Row with Spacebar */}
            <div className="key-row bottom-row">
              <span className="key mod-key">fn</span>
              <span className="key mod-key">ctrl</span>
              <span className="key mod-key">opt</span>
              <span className="key mod-key cmd">cmd</span>
              <span className="key space-key" />
              <span className="key mod-key cmd">cmd</span>
              <span className="key mod-key">opt</span>
              <span className="key arrow-key">◀</span>
              <span className="key arrow-key">▼</span>
              <span className="key arrow-key">▶</span>
            </div>
          </div>

          {/* Trackpad */}
          <div className="macbook-trackpad" />

          {/* Front Opening Notch */}
          <div className="macbook-front-notch" />
        </div>

        {/* Contact Shadow Underneath */}
        <div className="macbook-contact-shadow" aria-hidden="true" />
      </div>
    </div>
  )
}

/**
 * Syntax highlighter helper for the typewriter stream
 */
function renderSyntaxCode(code) {
  // Simple token regex parser for keywords, strings, numbers, punctuation
  const lines = code.split('\n')

  return lines.map((line, lIdx) => {
    // Process each line into highlighted tokens
    const tokens = tokenizeLine(line)

    return (
      <React.Fragment key={lIdx}>
        {tokens.map((token, tIdx) => (
          <span key={tIdx} className={`token-${token.type}`}>
            {token.text}
          </span>
        ))}
        {lIdx < lines.length - 1 && '\n'}
      </React.Fragment>
    )
  })
}

function tokenizeLine(line) {
  const tokens = []
  // Regex to match strings, keywords, numbers, and identifiers
  const regex = /("(?:\\.|[^"\\])*")|\b(import|export|from|const|default)\b|\b(\d+(?:\.\d+)?%?)\b|([{}[\],;:])|([a-zA-Z_$][a-zA-Z0-9_$]*)|(\s+)|(.)/g
  let match

  while ((match = regex.exec(line)) !== null) {
    if (match[1]) {
      tokens.push({ type: 'string', text: match[1] })
    } else if (match[2]) {
      tokens.push({ type: 'keyword', text: match[2] })
    } else if (match[3]) {
      tokens.push({ type: 'number', text: match[3] })
    } else if (match[4]) {
      tokens.push({ type: 'punctuation', text: match[4] })
    } else if (match[5]) {
      // Check if it's an object key (followed by colon) or identifier
      tokens.push({ type: 'ident', text: match[5] })
    } else if (match[6]) {
      tokens.push({ type: 'space', text: match[6] })
    } else {
      tokens.push({ type: 'plain', text: match[0] })
    }
  }

  return tokens
}

