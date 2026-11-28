import React, { useState, useEffect, useMemo } from 'react'

/**
 * ProjectPreviewModal
 * Immersive, full-screen live interactive preview for Softonexa software products.
 * Includes:
 * - Browser Chrome with traffic lights, URL, live clock, status badge
 * - Real-time KPI Metric cards with trend indicators
 * - Interactive multi-timeframe chart with hover tooltips
 * - Live filterable & searchable data table
 * - Live activity event ticker
 * - Fullscreen toggle and keyboard ESC to close
 */
export default function ProjectPreviewModal({ project, onClose }) {
  const [timeframe, setTimeframe] = useState('7D')
  const [activeTab, setActiveTab] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [hoveredBarIndex, setHoveredBarIndex] = useState(null)
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString())
  const [liveCounter, setLiveCounter] = useState(project.id === '01' ? 52480 : 248)

  // Live ticking clock & counter
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString())
    }, 1000)
    const counterTimer = setInterval(() => {
      setLiveCounter((prev) => prev + (Math.random() > 0.4 ? 1 : 0))
    }, 3200)
    return () => {
      clearInterval(timer)
      clearInterval(counterTimer)
    }
  }, [])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  // Mock data for NexStore E-Commerce
  const nexstoreData = useMemo(() => ({
    kpis: [
      { label: 'Total Revenue', value: '$1,842,500', trend: '+14.8%', positive: true, sub: 'vs last month' },
      { label: 'Total Orders', value: liveCounter.toLocaleString(), trend: '+9.2%', positive: true, sub: 'live telemetry' },
      { label: 'Avg Order Value', value: '$148.50', trend: '+4.1%', positive: true, sub: '30-day moving avg' },
      { label: 'Conversion Rate', value: '3.84%', trend: '+0.6%', positive: true, sub: '99.98% checkout sync' }
    ],
    chartData: {
      '24H': [
        { label: '00:00', value: 1420, rev: '$18,400' },
        { label: '04:00', value: 980, rev: '$12,200' },
        { label: '08:00', value: 2840, rev: '$41,200' },
        { label: '12:00', value: 4650, rev: '$72,100' },
        { label: '16:00', value: 5120, rev: '$84,600' },
        { label: '20:00', value: 4320, rev: '$66,800' },
        { label: '23:59', value: 2980, rev: '$43,500' }
      ],
      '7D': [
        { label: 'Mon', value: 6840, rev: '$112,400' },
        { label: 'Tue', value: 7420, rev: '$126,800' },
        { label: 'Wed', value: 7100, rev: '$118,200' },
        { label: 'Thu', value: 8950, rev: '$154,300' },
        { label: 'Fri', value: 9480, rev: '$168,900' },
        { label: 'Sat', value: 8320, rev: '$141,500' },
        { label: 'Sun', value: 7920, rev: '$134,200' }
      ],
      '30D': [
        { label: 'W1', value: 48200, rev: '$840,000' },
        { label: 'W2', value: 52100, rev: '$920,000' },
        { label: 'W3', value: 56400, rev: '$994,000' },
        { label: 'W4', value: 59800, rev: '$1,048,000' }
      ],
      '1Y': [
        { label: 'Q1', value: 198000, rev: '$3.4M' },
        { label: 'Q2', value: 242000, rev: '$4.2M' },
        { label: 'Q3', value: 289000, rev: '$5.1M' },
        { label: 'Q4', value: 342000, rev: '$6.3M' }
      ]
    },
    orders: [
      { id: 'ORD-98241', customer: 'Sarah Jenkins', country: 'United States', items: 3, total: '$248.50', status: 'Delivered', time: '2 mins ago' },
      { id: 'ORD-98240', customer: 'Marcus Lindholm', country: 'Germany', items: 1, total: '$89.00', status: 'Processing', time: '4 mins ago' },
      { id: 'ORD-98239', customer: 'Amara Chen', country: 'Singapore', items: 5, total: '$564.20', status: 'In Transit', time: '9 mins ago' },
      { id: 'ORD-98238', customer: 'David O\'Connor', country: 'United Kingdom', items: 2, total: '$178.00', status: 'Delivered', time: '14 mins ago' },
      { id: 'ORD-98237', customer: 'Elena Rostova', country: 'Canada', items: 4, total: '$420.90', status: 'In Transit', time: '18 mins ago' },
      { id: 'ORD-98236', customer: 'Tariq Al-Mansoor', country: 'UAE', items: 2, total: '$310.00', status: 'Delivered', time: '25 mins ago' }
    ]
  }), [liveCounter])

  // Mock data for HealthPulse Telemedicine
  const healthpulseData = useMemo(() => ({
    kpis: [
      { label: 'Total Consultations', value: '14,890', trend: '+18.4%', positive: true, sub: 'last 30 days' },
      { label: 'Clinics Connected', value: liveCounter.toString(), trend: '+12', positive: true, sub: 'global network' },
      { label: 'Avg Response Time', value: '2.8 min', trend: '-24%', positive: true, sub: 'automated triage' },
      { label: 'Patient Satisfaction', value: '99.4%', trend: '+0.8%', positive: true, sub: 'verified reviews' }
    ],
    chartData: {
      '24H': [
        { label: '00:00', value: 120, rev: '12 Clinics' },
        { label: '04:00', value: 85, rev: '8 Clinics' },
        { label: '08:00', value: 410, rev: '58 Clinics' },
        { label: '12:00', value: 680, rev: '94 Clinics' },
        { label: '16:00', value: 720, rev: '112 Clinics' },
        { label: '20:00', value: 540, rev: '82 Clinics' },
        { label: '23:59', value: 290, rev: '45 Clinics' }
      ],
      '7D': [
        { label: 'Mon', value: 2140, rev: '182 Clinics' },
        { label: 'Tue', value: 2380, rev: '194 Clinics' },
        { label: 'Wed', value: 2290, rev: '188 Clinics' },
        { label: 'Thu', value: 2650, rev: '210 Clinics' },
        { label: 'Fri', value: 2840, rev: '228 Clinics' },
        { label: 'Sat', value: 1980, rev: '164 Clinics' },
        { label: 'Sun', value: 1720, rev: '148 Clinics' }
      ],
      '30D': [
        { label: 'W1', value: 14200, rev: '215 Clinics' },
        { label: 'W2', value: 15600, rev: '226 Clinics' },
        { label: 'W3', value: 16800, rev: '238 Clinics' },
        { label: 'W4', value: 18100, rev: '248 Clinics' }
      ],
      '1Y': [
        { label: 'Q1', value: 54000, rev: '160 Clinics' },
        { label: 'Q2', value: 68000, rev: '190 Clinics' },
        { label: 'Q3', value: 82000, rev: '220 Clinics' },
        { label: 'Q4', value: 98000, rev: '248 Clinics' }
      ]
    },
    orders: [
      { id: 'APT-4821', customer: 'Robert Vance', country: 'Cardiology', items: 1, total: '35m call', status: 'Completed', time: '3 mins ago' },
      { id: 'APT-4820', customer: 'Dr. Maria Ramos', country: 'Dermatology', items: 1, total: '20m call', status: 'In Session', time: 'Live' },
      { id: 'APT-4819', customer: 'Julian Hayes', country: 'General Practice', items: 2, total: '45m call', status: 'Scheduled', time: 'In 12 mins' },
      { id: 'APT-4818', customer: 'Chloe Dubois', country: 'Neurology', items: 1, total: '30m call', status: 'Completed', time: '18 mins ago' },
      { id: 'APT-4817', customer: 'Kenji Sato', country: 'Pediatrics', items: 1, total: '25m call', status: 'Completed', time: '26 mins ago' },
      { id: 'APT-4816', customer: 'Anita Patel', country: 'Endocrinology', items: 1, total: '40m call', status: 'Scheduled', time: 'In 35 mins' }
    ]
  }), [liveCounter])

  const data = project.id === '01' ? nexstoreData : healthpulseData
  const activeSeries = data.chartData[timeframe] || data.chartData['7D']
  const maxVal = Math.max(...activeSeries.map((d) => d.value))

  // Filter table rows
  const filteredRows = data.orders.filter((row) => {
    const matchesSearch =
      row.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.country.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'All' || row.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="preview-modal-overlay" onClick={onClose}>
      <div
        className="preview-modal-dialog"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} Live Preview`}
      >
        {/* Browser Top Chrome */}
        <div className="modal-browser-chrome">
          <div className="modal-chrome-dots">
            <span className="dot dot-close" onClick={onClose} title="Close" />
            <span className="dot dot-min" />
            <span className="dot dot-max" />
          </div>

          <div className="modal-chrome-address">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span className="address-text">
              https://platform.{project.title.toLowerCase().replace(/\s+/g, '')}.io/analytics/live
            </span>
          </div>

          <div className="modal-chrome-meta">
            <span className="modal-live-badge">
              <span className="pulse-green" /> LIVE DEMO
            </span>
            <span className="modal-clock">{currentTime}</span>
            <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
              ✕
            </button>
          </div>
        </div>

        {/* Modal App Body */}
        <div className="modal-app-body">
          {/* Top Bar Header inside Dashboard */}
          <div className="dashboard-internal-header">
            <div>
              <div className="dashboard-cat-pill">{project.category}</div>
              <h2 className="dashboard-app-title">{project.title}</h2>
              <p className="dashboard-app-sub">
                Enterprise real-time telemetry console • Connected via Eduvidh High-Speed Cloud Fabric
              </p>
            </div>

            {/* Timeframe Filter Buttons */}
            <div className="dashboard-time-filters">
              {['24H', '7D', '30D', '1Y'].map((tf) => (
                <button
                  key={tf}
                  type="button"
                  className={`time-filter-btn ${timeframe === tf ? 'active' : ''}`}
                  onClick={() => setTimeframe(tf)}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* KPI Metrics Row */}
          <div className="dashboard-kpi-grid">
            {data.kpis.map((kpi, idx) => (
              <div key={idx} className="dashboard-kpi-card">
                <div className="kpi-label">{kpi.label}</div>
                <div className="kpi-value-row">
                  <span className="kpi-number">{kpi.value}</span>
                  <span className={`kpi-trend ${kpi.positive ? 'positive' : 'negative'}`}>
                    {kpi.trend}
                  </span>
                </div>
                <div className="kpi-subtext">{kpi.sub}</div>
              </div>
            ))}
          </div>

          {/* Interactive Chart Section */}
          <div className="dashboard-chart-card">
            <div className="chart-card-header">
              <div>
                <h3 className="chart-card-title">
                  {project.id === '01' ? 'Sales & Order Throughput' : 'Consultations & Triage Volume'}
                </h3>
                <p className="chart-card-subtitle">
                  Interactive telemetry feed for {timeframe} timeframe (hover over bars to inspect)
                </p>
              </div>

              <div className="chart-card-legend">
                <span className="legend-indicator" />
                <span>Primary Volume Feed</span>
              </div>
            </div>

            {/* Neon Bar Visualizer */}
            <div className="neon-chart-container">
              <div className="neon-chart-bars">
                {activeSeries.map((item, idx) => {
                  const pct = Math.max(18, Math.round((item.value / maxVal) * 100))
                  const isHovered = hoveredBarIndex === idx

                  return (
                    <div
                      key={idx}
                      className="neon-bar-col"
                      onMouseEnter={() => setHoveredBarIndex(idx)}
                      onMouseLeave={() => setHoveredBarIndex(null)}
                    >
                      {/* Hover Tooltip */}
                      {isHovered && (
                        <div className="neon-tooltip">
                          <div className="tooltip-title">{item.label}</div>
                          <div className="tooltip-val">{item.value.toLocaleString()} units</div>
                          <div className="tooltip-sub">{item.rev}</div>
                        </div>
                      )}

                      <div className="neon-bar-track">
                        <div
                          className="neon-bar-fill"
                          style={{
                            height: `${pct}%`,
                            background: isHovered
                              ? 'linear-gradient(180deg, #A020F0 0%, #7200D9 100%)'
                              : 'linear-gradient(180deg, rgba(160, 32, 240, 0.85) 0%, rgba(114, 0, 217, 0.95) 100%)'
                          }}
                        />
                      </div>
                      <span className="neon-bar-label">{item.label}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Data Table Section */}
          <div className="dashboard-table-card">
            <div className="table-card-header">
              <div>
                <h3 className="table-card-title">
                  {project.id === '01' ? 'Live Order Activity Stream' : 'Live Patient Consultations'}
                </h3>
                <p className="table-card-subtitle">
                  Real-time pipeline • Filtered by active deployment cluster
                </p>
              </div>

              <div className="table-card-controls">
                {/* Search Input */}
                <div className="table-search-wrap">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B6680" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search records..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="table-search-input"
                  />
                </div>

                {/* Status Filter */}
                <div className="table-filter-pills">
                  {['All', project.id === '01' ? 'Delivered' : 'Completed', project.id === '01' ? 'In Transit' : 'In Session'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`filter-pill ${statusFilter === st ? 'active' : ''}`}
                      onClick={() => setStatusFilter(st)}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="table-scroll-wrap">
              <table className="interactive-table">
                <thead>
                  <tr>
                    <th>{project.id === '01' ? 'Order ID' : 'Appointment ID'}</th>
                    <th>{project.id === '01' ? 'Customer' : 'Patient / Doctor'}</th>
                    <th>{project.id === '01' ? 'Location' : 'Specialization'}</th>
                    <th>{project.id === '01' ? 'Items' : 'Session'}</th>
                    <th>{project.id === '01' ? 'Total' : 'Duration'}</th>
                    <th>Status</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((row, idx) => (
                    <tr key={idx}>
                      <td className="font-mono text-purple">{row.id}</td>
                      <td className="font-semibold text-white">{row.customer}</td>
                      <td>{row.country}</td>
                      <td>{row.items}</td>
                      <td className="font-mono">{row.total}</td>
                      <td>
                        <span
                          className={`status-chip ${
                            row.status === 'Delivered' || row.status === 'Completed'
                              ? 'status-green'
                              : row.status === 'In Session' || row.status === 'Processing'
                              ? 'status-yellow'
                              : 'status-purple'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="text-secondary">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

