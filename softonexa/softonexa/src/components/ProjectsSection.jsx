import React, { useState, useEffect } from 'react'
import ProjectPreviewModal from './ProjectPreviewModal'
import ProjectCaseStudyModal from './ProjectCaseStudyModal'

/**
 * Interactive Embedded Dashboard for NexStore E-Commerce
 */
function NexStoreDashboard({ onOpenPreview }) {
  const [timeframe, setTimeframe] = useState('7D')
  const [activeTab, setActiveTab] = useState('orders')
  const [hoveredBar, setHoveredBar] = useState(null)
  const [liveOrders, setLiveOrders] = useState(52480)

  // Live simulation ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveOrders((prev) => prev + (Math.random() > 0.45 ? 1 : 0))
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const datasets = {
    '24H': [
      { day: '00h', val: 35, orders: '1,420', rev: '$18.4K' },
      { day: '04h', val: 24, orders: '980', rev: '$12.2K' },
      { day: '08h', val: 65, orders: '2,840', rev: '$41.2K' },
      { day: '12h', val: 88, orders: '4,650', rev: '$72.1K' },
      { day: '16h', val: 100, orders: '5,120', rev: '$84.6K' },
      { day: '20h', val: 78, orders: '4,320', rev: '$66.8K' },
      { day: '24h', val: 52, orders: '2,980', rev: '$43.5K' }
    ],
    '7D': [
      { day: 'Mon', val: 42, orders: '6,840', rev: '$112.4K' },
      { day: 'Tue', val: 68, orders: '7,420', rev: '$126.8K' },
      { day: 'Wed', val: 55, orders: '7,100', rev: '$118.2K' },
      { day: 'Thu', val: 92, orders: '8,950', rev: '$154.3K' },
      { day: 'Fri', val: 78, orders: '9,480', rev: '$168.9K' },
      { day: 'Sat', val: 100, orders: '8,320', rev: '$141.5K' },
      { day: 'Sun', val: 86, orders: '7,920', rev: '$134.2K' }
    ],
    '30D': [
      { day: 'W1', val: 65, orders: '48.2K', rev: '$840K' },
      { day: 'W2', val: 76, orders: '52.1K', rev: '$920K' },
      { day: 'W3', val: 88, orders: '56.4K', rev: '$994K' },
      { day: 'W4', val: 100, orders: '59.8K', rev: '$1.04M' }
    ],
    '1Y': [
      { day: 'Q1', val: 58, orders: '198K', rev: '$3.4M' },
      { day: 'Q2', val: 74, orders: '242K', rev: '$4.2M' },
      { day: 'Q3', val: 86, orders: '289K', rev: '$5.1M' },
      { day: 'Q4', val: 100, orders: '342K', rev: '$6.3M' }
    ]
  }

  const currentBars = datasets[timeframe] || datasets['7D']

  return (
    <div className="embedded-browser-frame">
      {/* Top Browser Bar */}
      <div className="browser-chrome-bar">
        <div className="chrome-dots">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <div className="chrome-url-box">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span className="url-text">https://platform.nexstoreglobalcommerce.io</span>
        </div>
        <div className="chrome-status-tag">
          <span className="pulse-dot-green" /> LIVE
        </div>
      </div>

      {/* Main Interactive Screen */}
      <div className="browser-dashboard-canvas">
        {/* Metric Header */}
        <div className="canvas-header-block">
          <div className="header-stat-group">
            <span className="stat-sub-label">Orders Overview</span>
            <div className="stat-primary-number">
              {liveOrders.toLocaleString()}+ <span className="stat-unit">Orders / Day</span>
            </div>
          </div>

          <div className="header-meta-group">
            <div className="uptime-pill">
              <span className="green-circle" /> 99.9% Uptime
            </div>
            <div className="timeframe-toggle-row">
              {['24H', '7D', '30D', '1Y'].map((tf) => (
                <button
                  key={tf}
                  type="button"
                  className={`tf-mini-btn ${timeframe === tf ? 'active' : ''}`}
                  onClick={() => setTimeframe(tf)}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab 1: Glowing 3D Neon Bars Visualizer */}
        {activeTab === 'orders' && (
          <div className="neon-chart-stage">
            <div className="neon-bars-flex">
              {currentBars.map((bar, idx) => {
                const isHovered = hoveredBar === idx
                return (
                  <div
                    key={idx}
                    className="neon-bar-item"
                    onMouseEnter={() => setHoveredBar(idx)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    {isHovered && (
                      <div className="embedded-tooltip">
                        <span className="tt-day">{bar.day}</span>
                        <span className="tt-num">{bar.orders}</span>
                        <span className="tt-rev">{bar.rev}</span>
                      </div>
                    )}
                    <div
                      className={`neon-pill-bar ${isHovered ? 'bar-hovered' : ''}`}
                      style={{ height: `${bar.val}%` }}
                    >
                      <div className="bar-cap-glow" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Inventory Telemetry */}
        {activeTab === 'inventory' && (
          <div className="embedded-tab-pane">
            <div className="tab-pane-kpi">
              <span className="tab-kpi-val">99.4%</span>
              <span className="tab-kpi-lbl">In-Stock Telemetry</span>
            </div>
            <div className="tab-mini-progress">
              <div className="progress-fill" style={{ width: '94%' }} />
            </div>
            <div className="tab-pane-sub">14,280 active SKUs synchronized across 18 edge distribution hubs</div>
          </div>
        )}

        {/* Tab 3: Customer Traffic */}
        {activeTab === 'users' && (
          <div className="embedded-tab-pane">
            <div className="tab-pane-kpi">
              <span className="tab-kpi-val">18,420</span>
              <span className="tab-kpi-lbl">Concurrent Global Shoppers</span>
            </div>
            <div className="tab-mini-progress">
              <div className="progress-fill purple" style={{ width: '82%' }} />
            </div>
            <div className="tab-pane-sub">Sub-250ms checkout responses across North America & Europe</div>
          </div>
        )}

        {/* Tab 4: Revenue Analytics */}
        {activeTab === 'analytics' && (
          <div className="embedded-tab-pane">
            <div className="tab-pane-kpi">
              <span className="tab-kpi-val">$1.84M</span>
              <span className="tab-kpi-lbl">Monthly Processed GMV</span>
            </div>
            <div className="tab-mini-progress">
              <div className="progress-fill gradient" style={{ width: '88%' }} />
            </div>
            <div className="tab-pane-sub">Automated FX currency settlement active across 42 countries</div>
          </div>
        )}

        {/* Bottom Navigation Pills */}
        <div className="canvas-bottom-nav">
          <button
            type="button"
            className={`nav-tab-pill ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
            title="Orders Overview"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </button>

          <button
            type="button"
            className={`nav-tab-pill ${activeTab === 'inventory' ? 'active' : ''}`}
            onClick={() => setActiveTab('inventory')}
            title="Inventory Telemetry"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </button>

          <button
            type="button"
            className={`nav-tab-pill ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
            title="Customer Traffic"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </button>

          <button
            type="button"
            className={`nav-tab-pill ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
            title="Revenue Analytics"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          </button>

          <button
            type="button"
            className="nav-preview-action"
            onClick={onOpenPreview}
            title="Expand Full Interactive Dashboard"
          >
            <span>Full Demo</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * Interactive Embedded Dashboard for HealthPulse Telemedicine
 */
function HealthPulseDashboard({ onOpenPreview }) {
  const [timeframe, setTimeframe] = useState('7D')
  const [activeTab, setActiveTab] = useState('clinics')
  const [hoveredBar, setHoveredBar] = useState(null)
  const [liveClinics, setLiveClinics] = useState(248)

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveClinics((prev) => prev + (Math.random() > 0.8 ? 1 : 0))
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  const datasets = {
    '24H': [
      { day: '00h', val: 28, consults: '120', status: 'Optimal' },
      { day: '04h', val: 20, consults: '85', status: 'Optimal' },
      { day: '08h', val: 62, consults: '410', status: 'Active' },
      { day: '12h', val: 94, consults: '680', status: 'Peak' },
      { day: '16h', val: 100, consults: '720', status: 'Peak' },
      { day: '20h', val: 76, consults: '540', status: 'Active' },
      { day: '24h', val: 45, consults: '290', status: 'Optimal' }
    ],
    '7D': [
      { day: 'Mon', val: 40, consults: '2,140', status: 'Optimal' },
      { day: 'Tue', val: 65, consults: '2,380', status: 'Active' },
      { day: 'Wed', val: 50, consults: '2,290', status: 'Optimal' },
      { day: 'Thu', val: 88, consults: '2,650', status: 'Peak' },
      { day: 'Fri', val: 72, consults: '2,840', status: 'Peak' },
      { day: 'Sat', val: 100, consults: '1,980', status: 'Optimal' },
      { day: 'Sun', val: 82, consults: '1,720', status: 'Optimal' }
    ],
    '30D': [
      { day: 'W1', val: 70, consults: '14.2K', status: 'Optimal' },
      { day: 'W2', val: 82, consults: '15.6K', status: 'Active' },
      { day: 'W3', val: 90, consults: '16.8K', status: 'Peak' },
      { day: 'W4', val: 100, consults: '18.1K', status: 'Peak' }
    ],
    '1Y': [
      { day: 'Q1', val: 55, consults: '54K', status: 'Optimal' },
      { day: 'Q2', val: 70, consults: '68K', status: 'Active' },
      { day: 'Q3', val: 84, consults: '82K', status: 'Active' },
      { day: 'Q4', val: 100, consults: '98K', status: 'Peak' }
    ]
  }

  const currentBars = datasets[timeframe] || datasets['7D']

  return (
    <div className="embedded-browser-frame">
      {/* Top Browser Bar */}
      <div className="browser-chrome-bar">
        <div className="chrome-dots">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <div className="chrome-url-box">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span className="url-text">https://platform.healthpulsetelemedicinesuite.io</span>
        </div>
        <div className="chrome-status-tag">
          <span className="pulse-dot-green" /> LIVE
        </div>
      </div>

      {/* Main Interactive Screen */}
      <div className="browser-dashboard-canvas">
        {/* Metric Header */}
        <div className="canvas-header-block">
          <div className="header-stat-group">
            <span className="stat-sub-label">Clinics Connected</span>
            <div className="stat-primary-number">
              {liveClinics}+ <span className="stat-unit">Clinics Active</span>
            </div>
          </div>

          <div className="header-meta-group">
            <div className="uptime-pill">
              <span className="green-circle" /> 99.9% Uptime
            </div>
            <div className="timeframe-toggle-row">
              {['24H', '7D', '30D', '1Y'].map((tf) => (
                <button
                  key={tf}
                  type="button"
                  className={`tf-mini-btn ${timeframe === tf ? 'active' : ''}`}
                  onClick={() => setTimeframe(tf)}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab 1: Glowing 3D Neon Bars Visualizer */}
        {activeTab === 'clinics' && (
          <div className="neon-chart-stage">
            <div className="neon-bars-flex">
              {currentBars.map((bar, idx) => {
                const isHovered = hoveredBar === idx
                return (
                  <div
                    key={idx}
                    className="neon-bar-item"
                    onMouseEnter={() => setHoveredBar(idx)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    {isHovered && (
                      <div className="embedded-tooltip">
                        <span className="tt-day">{bar.day}</span>
                        <span className="tt-num">{bar.consults} Consults</span>
                        <span className="tt-rev">Triage: {bar.status}</span>
                      </div>
                    )}
                    <div
                      className={`neon-pill-bar ${isHovered ? 'bar-hovered' : ''}`}
                      style={{ height: `${bar.val}%` }}
                    >
                      <div className="bar-cap-glow" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Live Video Consultations */}
        {activeTab === 'video' && (
          <div className="embedded-tab-pane">
            <div className="tab-pane-kpi">
              <span className="tab-kpi-val">68 Live</span>
              <span className="tab-kpi-lbl">Encrypted WebRTC Sessions</span>
            </div>
            <div className="tab-mini-progress">
              <div className="progress-fill green" style={{ width: '91%' }} />
            </div>
            <div className="tab-pane-sub">Zero-packet loss peer-to-peer tunnels with AES-256 encryption</div>
          </div>
        )}

        {/* Tab 3: Appointments Triage */}
        {activeTab === 'calendar' && (
          <div className="embedded-tab-pane">
            <div className="tab-pane-kpi">
              <span className="tab-kpi-val">420 Scheduled</span>
              <span className="tab-kpi-lbl">Next 24-Hour Clinical Queue</span>
            </div>
            <div className="tab-mini-progress">
              <div className="progress-fill" style={{ width: '84%' }} />
            </div>
            <div className="tab-pane-sub">Automated AI priority queuing reducing patient triage to 2.8 mins</div>
          </div>
        )}

        {/* Tab 4: Vitals Telemetry */}
        {activeTab === 'vitals' && (
          <div className="embedded-tab-pane">
            <div className="tab-pane-kpi">
              <span className="tab-kpi-val">99.98%</span>
              <span className="tab-kpi-lbl">Patient Vitals Telemetry Sync</span>
            </div>
            <div className="tab-mini-progress">
              <div className="progress-fill gradient" style={{ width: '96%' }} />
            </div>
            <div className="tab-pane-sub">Direct Bluetooth integration with ECG, SpO2, and blood pressure monitors</div>
          </div>
        )}

        {/* Bottom Navigation Pills */}
        <div className="canvas-bottom-nav">
          <button
            type="button"
            className={`nav-tab-pill ${activeTab === 'clinics' ? 'active' : ''}`}
            onClick={() => setActiveTab('clinics')}
            title="Clinics Overview"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          </button>

          <button
            type="button"
            className={`nav-tab-pill ${activeTab === 'video' ? 'active' : ''}`}
            onClick={() => setActiveTab('video')}
            title="Telemedicine Video Consults"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
          </button>

          <button
            type="button"
            className={`nav-tab-pill ${activeTab === 'calendar' ? 'active' : ''}`}
            onClick={() => setActiveTab('calendar')}
            title="Appointments Calendar"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </button>

          <button
            type="button"
            className={`nav-tab-pill ${activeTab === 'vitals' ? 'active' : ''}`}
            onClick={() => setActiveTab('vitals')}
            title="Vitals Telemetry"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </button>

          <button
            type="button"
            className="nav-preview-action"
            onClick={onOpenPreview}
            title="Expand Full Interactive Dashboard"
          >
            <span>Full Demo</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ProjectsSection({ onNavigate }) {
  const [activePreviewProject, setActivePreviewProject] = useState(null)
  const [activeCaseStudyProject, setActiveCaseStudyProject] = useState(null)

  const projects = [
    {
      id: '01',
      title: 'NexStore Global Commerce',
      category: 'Headless E-Commerce & Logistics Engine',
      categoryIcon: '🛒',
      description:
        'A high-throughput cloud commerce platform supporting 50,000+ daily orders with sub-second page loads, automated global currency conversion, and real-time inventory telemetry.',
      tags: [
        { name: 'React.js', color: '#00D8FF' },
        { name: 'Node.js', color: '#68A063' },
        { name: 'AWS Cloud', color: '#FF9900' },
        { name: 'Stripe', color: '#635BFF' },
        { name: 'Redis', color: '#D82C20' }
      ],
      statsBadge: '50K+ Daily Orders'
    },
    {
      id: '02',
      title: 'HealthPulse Telemedicine Suite',
      category: 'Healthcare Cloud Platform & Diagnostics',
      categoryIcon: '💜',
      description:
        'HIPAA-compliant telemedicine and electronic health record portal serving 200+ clinics worldwide with encrypted consultations, automated appointment triage, and patient vitals monitoring.',
      tags: [
        { name: 'Next.js', color: '#000000' },
        { name: 'TypeScript', color: '#3178C6' },
        { name: 'Python AI', color: '#3776AB' },
        { name: 'MongoDB', color: '#47A248' },
        { name: 'WebRTC', color: '#333333' }
      ],
      statsBadge: '200+ Clinics Connected'
    }
  ]

  return (
    <section id="portfolio" className="section-projects">
      {/* Decorative ambient background glows */}
      <div className="projects-bg-glow-top" aria-hidden="true" />
      <div className="projects-bg-shape-right" aria-hidden="true" />

      <div className="section-container">
        {/* Section Header */}
        <div className="section-header-center">
          <div className="section-badge">
            <span className="badge-pulse" />
            <span>PORTFOLIO</span>
          </div>

          <h2 className="section-heading">
            Some Things We’ve{' '}
            <span className="portfolio-built-wrap">
              <span className="text-gradient">Built</span>
              {/* Decorative purple rays above "Built" as in reference */}
              <svg className="portfolio-action-rays" width="28" height="20" viewBox="0 0 28 20" fill="none">
                <path d="M4 14L2 8" stroke="#A020F0" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M14 8L14 2" stroke="#7200D9" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M24 14L26 8" stroke="#A020F0" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>
            .
          </h2>

          <p className="section-subtitle">
            Explore our latest work and digital experiences engineered for ambitious global brands.
          </p>
        </div>

        {/* Alternating Showcase Cards */}
        <div className="projects-showcase-new">
          {/* Card 01: NexStore (Left: Visual Dashboard, Right: Info) */}
          <div className="portfolio-showcase-card">
            {/* Visual Column (Left) */}
            <div className="showcase-visual-col">
              <div className="showcase-canvas-wrap">
                {/* Floating Badge 1: Top-Left Shopping Cart */}
                <div className="floating-badge badge-cart" aria-hidden="true">
                  <div className="floating-badge-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                  </div>
                </div>

                {/* Embedded Running Interactive Dashboard */}
                <NexStoreDashboard onOpenPreview={() => setActivePreviewProject(projects[0])} />

                {/* Floating Badge 2: Bottom-Right Orders Counter */}
                <div className="floating-badge badge-metric-right">
                  <div className="metric-badge-content">
                    <span className="metric-arrow">↗</span>
                    <div>
                      <div className="metric-number">50K+</div>
                      <div className="metric-desc">Daily Orders</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Column (Right) */}
            <div className="showcase-info-col">
              <div className="showcase-cat-pill">
                <span className="cat-icon">{projects[0].categoryIcon}</span>
                <span>{projects[0].category}</span>
              </div>

              <h3 className="showcase-title">{projects[0].title}</h3>
              <p className="showcase-desc">{projects[0].description}</p>

              {/* Tech Badges */}
              <div className="showcase-tags-grid">
                {projects[0].tags.map((tag, tIdx) => (
                  <span key={tIdx} className="showcase-tech-tag">
                    <span className="tech-bullet" style={{ backgroundColor: tag.color }} />
                    {tag.name}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="showcase-actions-row">
                <button
                  type="button"
                  className="btn-case-study"
                  onClick={() => setActiveCaseStudyProject(projects[0])}
                >
                  <span>View Case Study</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>

                <button
                  type="button"
                  className="btn-see-preview"
                  onClick={() => setActivePreviewProject(projects[0])}
                >
                  <span className="play-triangle">▶</span>
                  <span>See Preview</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card 02: HealthPulse (Left: Info, Right: Visual Dashboard) */}
          <div className="portfolio-showcase-card reversed-card">
            {/* Info Column (Left) */}
            <div className="showcase-info-col">
              <div className="showcase-cat-pill">
                <span className="cat-icon">{projects[1].categoryIcon}</span>
                <span>{projects[1].category}</span>
              </div>

              <h3 className="showcase-title">{projects[1].title}</h3>
              <p className="showcase-desc">{projects[1].description}</p>

              {/* Tech Badges */}
              <div className="showcase-tags-grid">
                {projects[1].tags.map((tag, tIdx) => (
                  <span key={tIdx} className="showcase-tech-tag">
                    <span className="tech-bullet" style={{ backgroundColor: tag.color }} />
                    {tag.name}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="showcase-actions-row">
                <button
                  type="button"
                  className="btn-case-study"
                  onClick={() => setActiveCaseStudyProject(projects[1])}
                >
                  <span>View Case Study</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>

                <button
                  type="button"
                  className="btn-see-preview"
                  onClick={() => setActivePreviewProject(projects[1])}
                >
                  <span className="play-triangle">▶</span>
                  <span>See Preview</span>
                </button>
              </div>
            </div>

            {/* Visual Column (Right) */}
            <div className="showcase-visual-col">
              <div className="showcase-canvas-wrap">
                {/* Floating Badge 1: Bottom-Left Clinics Counter */}
                <div className="floating-badge badge-metric-left">
                  <div className="metric-badge-content">
                    <span className="metric-people-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                    </span>
                    <div>
                      <div className="metric-number">200+</div>
                      <div className="metric-desc">Clinics Connected</div>
                    </div>
                  </div>
                </div>

                {/* Embedded Running Interactive Dashboard */}
                <HealthPulseDashboard onOpenPreview={() => setActivePreviewProject(projects[1])} />

                {/* Floating Badge 2: Right Heart-Pulse */}
                <div className="floating-badge badge-heart-right" aria-hidden="true">
                  <div className="floating-badge-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7200D9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      <polyline points="7 12 10 12 12 9 14 15 16 12 19 12" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* View All Projects Action */}
        <div className="projects-bottom-action">
          <button
            type="button"
            className="btn-brand-outline"
            onClick={() => {
              if (onNavigate) {
                onNavigate('portfolio')
              }
            }}
          >
            <span>View All Projects</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>

      {/* Full Interactive Application Demo Modal */}
      {activePreviewProject && (
        <ProjectPreviewModal
          project={activePreviewProject}
          onClose={() => setActivePreviewProject(null)}
        />
      )}

      {/* In-Depth Case Study Modal */}
      {activeCaseStudyProject && (
        <ProjectCaseStudyModal
          project={activeCaseStudyProject}
          onClose={() => setActiveCaseStudyProject(null)}
          onNavigate={onNavigate}
        />
      )}
    </section>
  )
}
