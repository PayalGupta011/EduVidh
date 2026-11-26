import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  FolderGit2,
  Layers,
  Users,
  MessageSquareQuote,
  Mail,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  TrendingUp,
  Sparkles
} from 'lucide-react'
import StatCard from '../components/StatCard'
import { markInquiryRead } from '../../store/slices/inquiriesSlice'
import { addToast } from '../../store/slices/uiSlice'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

export default function AdminDashboard({ onNavigate }) {
  const dispatch = useDispatch()

  const services = useSelector((state) => state.services.items)
  const projects = useSelector((state) => state.projects.items)
  const team = useSelector((state) => state.team.items)
  const testimonials = useSelector((state) => state.testimonials.items)
  const inquiries = useSelector((state) => state.inquiries.items)
  const inquiryStats = useSelector((state) => state.inquiries.stats)

  // Monthly Analytics Data for Recharts
  const monthlyData = [
    { month: 'Oct', inquiries: 24, projects: 4, traffic: 1420 },
    { month: 'Nov', inquiries: 32, projects: 6, traffic: 1980 },
    { month: 'Dec', inquiries: 45, projects: 8, traffic: 2640 },
    { month: 'Jan', inquiries: 58, projects: 11, traffic: 3450 },
    { month: 'Feb', inquiries: 72, projects: 14, traffic: 4120 },
    { month: 'Mar', inquiries: 89, projects: 18, traffic: 5380 }
  ]

  // Service distribution for Donut Chart
  const categoryData = [
    { name: 'Web App', value: 42, color: '#059669' },
    { name: 'Mobile App', value: 26, color: '#9333EA' },
    { name: 'Custom Software', value: 18, color: '#6EE7B7' },
    { name: 'UI/UX Design', value: 14, color: '#D1FAE5' }
  ]

  // Recent activity logs
  const recentActivities = [
    {
      id: 1,
      title: 'New project "PlotBecho.in" published',
      time: '15 mins ago',
      icon: FolderGit2,
      bgColor: '#F0FDF4',
      iconColor: '#059669'
    },
    {
      id: 2,
      title: 'Inquiry received from Vikram Mehta (FinTech Labs)',
      time: '1 hour ago',
      icon: Mail,
      bgColor: '#EFF6FF',
      iconColor: '#2563EB'
    },
    {
      id: 3,
      title: 'Testimonial from Ananya Roy approved',
      time: '3 hours ago',
      icon: MessageSquareQuote,
      bgColor: '#ECFDF5',
      iconColor: '#059669'
    },
    {
      id: 4,
      title: 'Updated Website Development service description',
      time: 'Yesterday',
      icon: Layers,
      bgColor: '#FEF3C7',
      iconColor: '#D97706'
    }
  ]

  const handleQuickMarkRead = async (id) => {
    await dispatch(markInquiryRead(id))
    dispatch(
      addToast({
        type: 'success',
        title: 'Status Updated',
        message: 'Inquiry marked as read.'
      })
    )
  }

  return (
    <div>
      {/* Top Welcome Banner */}
      <div className="admin-banner">
        <div className="admin-banner-glow" aria-hidden="true" />
        <div className="admin-banner-content">
          <div className="admin-banner-tag">
            <Sparkles size={13} />
            <span>SOFTONEXA Content Management Suite</span>
          </div>

          <h2 className="admin-banner-title">
            Welcome to the Control Center
          </h2>

          <p className="admin-banner-desc">
            Manage your live public website content, portfolio projects, client testimonials, and incoming client inquiries in real time.
          </p>

          <div className="admin-banner-actions">
            <button
              type="button"
              onClick={() => onNavigate('home-content')}
              className="admin-banner-btn-white"
            >
              Edit Homepage Hero
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="admin-banner-btn-ghost"
            >
              Manage Projects ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => onNavigate('inquiries')}
              className="admin-banner-btn-ghost"
            >
              Inquiries ({inquiryStats?.new || 0} New)
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid (4 Columns) */}
      <div className="admin-stats-grid">
        <StatCard
          title="Total Projects"
          value={projects.length}
          icon={FolderGit2}
          trend="+2 New"
          trendType="up"
          subtitle="Active on public site"
        />
        <StatCard
          title="Live Services"
          value={services.length}
          icon={Layers}
          trend="100%"
          trendType="up"
          subtitle="Published modules"
        />
        <StatCard
          title="Team Members"
          value={team.length}
          icon={Users}
          trend="Active"
          trendType="up"
          subtitle="Engineering & Design"
        />
        <StatCard
          title="Client Inquiries"
          value={inquiryStats?.total || inquiries.length}
          icon={Mail}
          trend={`${inquiryStats?.new || 0} Unread`}
          trendType={inquiryStats?.new > 0 ? 'up' : 'neutral'}
          subtitle="Direct website leads"
        />
      </div>

      {/* Charts Row */}
      <div className="admin-charts-grid">
        {/* Monthly Analytics Growth Chart */}
        <div className="admin-card" style={{ marginBottom: 0 }}>
          <div className="admin-card-header">
            <div>
              <h3 className="admin-card-title">Inquiries & Platform Growth</h3>
              <p className="admin-card-subtitle">
                Monthly inbound lead volume and delivery sprint momentum
              </p>
            </div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 12px',
                borderRadius: '9999px',
                background: '#F0FDF4',
                color: '#059669',
                fontSize: '12px',
                fontWeight: 700,
                border: '1px solid #D1FAE5'
              }}
            >
              <TrendingUp size={13} /> +38% MoM
            </span>
          </div>

          <div className="admin-chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorInq" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1E8FB" vertical={false} />
                <XAxis dataKey="month" stroke="#9CA3AF" fontSize={11} tickLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '12px',
                    border: '1px solid #EAE1F5',
                    boxShadow: '0 10px 25px rgba(23, 21, 45, 0.1)',
                    fontSize: '12px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="inquiries"
                  stroke="#059669"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorInq)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Category Breakdown (Donut Chart) */}
        <div className="admin-card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 className="admin-card-title">Inquiry Distribution</h3>
            <p className="admin-card-subtitle">Leads by target service domain</p>
          </div>

          <div style={{ height: '180px', width: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '8px 0' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', textAlign: 'center', pointerEvents: 'none' }}>
              <span style={{ fontSize: '20px', fontWeight: 800, color: '#17152B', display: 'block' }}>100+</span>
              <span style={{ fontSize: '10px', color: '#8C86A2', fontWeight: 700, textTransform: 'uppercase' }}>Requests</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', borderTop: '1px solid #F3EDF9', paddingTop: '12px', fontSize: '12px' }}>
            {categoryData.map((item) => (
              <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.color, flexShrink: 0 }} />
                <span style={{ color: '#5B5573', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</span>
                <span style={{ fontWeight: 700, color: '#17152B', marginLeft: 'auto' }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Recent Inquiries & Activity Feed */}
      <div className="admin-recent-grid" style={{ marginTop: '24px' }}>
        {/* Left: Recent Inquiries Table */}
        <div className="admin-card" style={{ marginBottom: 0 }}>
          <div className="admin-card-header">
            <div>
              <h3 className="admin-card-title">Recent Customer Inquiries</h3>
              <p className="admin-card-subtitle">
                Latest client messages submitted through public website
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('inquiries')}
              style={{
                fontSize: '12px',
                fontWeight: 700,
                color: '#059669',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                cursor: 'pointer'
              }}
            >
              View All ({inquiries.length}) <ArrowUpRight size={14} />
            </button>
          </div>

          <div style={{ overflowX: 'auto', border: '1px solid #ECE7F5', borderRadius: '12px' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Service Requested</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', padding: '36px 16px', color: '#8C86A2' }}>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#332E48', marginBottom: '4px' }}>
                        No incoming inquiries yet
                      </div>
                      <div style={{ fontSize: '12px' }}>
                        Customer inquiries submitted via the website contact form or lead popup will appear here in real time.
                      </div>
                    </td>
                  </tr>
                ) : (
                  inquiries.slice(0, 4).map((inq) => (
                    <tr key={inq.id}>
                      <td>
                        <div style={{ fontWeight: 700, color: '#17152B' }}>{inq.fullName}</div>
                        <div style={{ fontSize: '11.5px', color: '#8C86A2' }}>{inq.email}</div>
                      </td>
                      <td>
                        <span style={{ fontSize: '12.5px', fontWeight: 600, color: '#5B5573' }}>
                          {inq.service || 'General Scoping'}
                        </span>
                      </td>
                      <td>
                        <span className={`admin-status-badge admin-status-${inq.status === 'replied' ? 'active' : inq.status === 'read' ? 'pending' : 'active'}`}>
                          <span className="dot" />
                          {inq.status}
                        </span>
                      </td>
                      <td>
                        {inq.status === 'new' ? (
                          <button
                            type="button"
                            onClick={() => handleQuickMarkRead(inq.id)}
                            style={{
                              fontSize: '11.5px',
                              fontWeight: 700,
                              color: '#059669',
                              background: '#F0FDF4',
                              padding: '4px 10px',
                              borderRadius: '6px',
                              border: '1px solid #D1FAE5',
                              cursor: 'pointer'
                            }}
                          >
                            Mark Read
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onNavigate('inquiries')}
                            style={{
                              fontSize: '12px',
                              color: '#8C86A2',
                              cursor: 'pointer'
                            }}
                          >
                            View Details
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Recent Activity Feed */}
        <div className="admin-card" style={{ marginBottom: 0 }}>
          <div className="admin-card-header">
            <div>
              <h3 className="admin-card-title">Recent System Activity</h3>
              <p className="admin-card-subtitle">Live system changes & user events</p>
            </div>
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#10B981', background: '#ECFDF5', padding: '3px 8px', borderRadius: '9999px', border: '1px solid #A7F3D0' }}>
              ● Live
            </span>
          </div>

          <div className="admin-activities-list">
            {recentActivities.map((act) => {
              const Icon = act.icon
              return (
                <div key={act.id} className="admin-activity-item">
                  <div
                    className="admin-activity-icon"
                    style={{ backgroundColor: act.bgColor, color: act.iconColor }}
                  >
                    <Icon size={18} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="admin-activity-title">{act.title}</div>
                    <div className="admin-activity-time" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={11} /> {act.time}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #F3EDF9' }}>
            <div
              style={{
                padding: '10px 14px',
                borderRadius: '10px',
                background: '#F0FDF4',
                border: '1px solid #D1FAE5',
                fontSize: '12px',
                color: '#059669',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <CheckCircle2 size={15} style={{ flexShrink: 0 }} />
              <span>Public website synchronized with local state.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
