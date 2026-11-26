import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  LayoutDashboard,
  Layers,
  FolderGit2,
  Users,
  MessageSquareQuote,
  Mail,
  SlidersHorizontal,
  Home,
  Info,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X
} from 'lucide-react'
import { toggleSidebar, setMobileSidebarOpen } from '../../store/slices/uiSlice'
import { logoutAdmin } from '../../store/slices/authSlice'

export default function AdminSidebar({ activeTab, onNavigate }) {
  const isCollapsed = useSelector((state) => state.ui.sidebarCollapsed)
  const mobileSidebarOpen = useSelector((state) => state.ui.mobileSidebarOpen)
  const inquiriesStats = useSelector((state) => state.inquiries.stats)
  const dispatch = useDispatch()

  const handleNavigate = (id) => {
    onNavigate(id)
    dispatch(setMobileSidebarOpen(false))
  }

  const navGroups = [
    {
      group: 'MAIN',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard }
      ]
    },
    {
      group: 'CONTENT MANAGEMENT',
      items: [
        { id: 'home-content', label: 'Home Page Hero', icon: Home },
        { id: 'about-content', label: 'About Page', icon: Info }
      ]
    },
    {
      group: 'CORE MODULES',
      items: [
        { id: 'services', label: 'Services', icon: Layers },
        { id: 'projects', label: 'Portfolio Projects', icon: FolderGit2 },
        { id: 'team', label: 'Team Members', icon: Users },
        { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
        {
          id: 'inquiries',
          label: 'Contact Inquiries',
          icon: Mail,
          badge: inquiriesStats?.new > 0 ? inquiriesStats.new : null
        }
      ]
    },
    {
      group: 'PREFERENCES',
      items: [
        { id: 'settings', label: 'Website Settings', icon: SlidersHorizontal }
      ]
    }
  ]

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out of the admin panel?')) {
      dispatch(logoutAdmin())
      window.location.hash = '#/admin/login'
    }
  }

  return (
    <>
      {mobileSidebarOpen && (
        <div
          className="admin-sidebar-backdrop open"
          onClick={() => dispatch(setMobileSidebarOpen(false))}
          aria-hidden="true"
        />
      )}

      <aside className={`admin-sidebar ${isCollapsed ? 'collapsed' : ''} ${mobileSidebarOpen ? 'mobile-open' : ''}`}>
        {/* Brand Header */}
        <div className="admin-sidebar-header">
          <div className="admin-brand-box">
            <div className="admin-brand-icon">S</div>
            {(!isCollapsed || mobileSidebarOpen) && (
              <div className="admin-brand-text">
                <span className="admin-brand-title">SOFTONEXA</span>
                <span className="admin-brand-subtitle">Control Center</span>
              </div>
            )}
          </div>

          {/* Desktop Collapse Toggle */}
          <button
            type="button"
            className="admin-toggle-btn admin-desktop-toggle"
            style={{ marginLeft: isCollapsed ? '0' : 'auto' }}
            onClick={() => dispatch(toggleSidebar())}
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            aria-label={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>

          {/* Mobile Close Button */}
          <button
            type="button"
            className="admin-mobile-close-btn"
            onClick={() => dispatch(setMobileSidebarOpen(false))}
            title="Close Menu"
            aria-label="Close Menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Groups */}
        <div className="admin-sidebar-nav">
          {navGroups.map((grp, idx) => (
            <div key={idx} className="admin-nav-group">
              {(!isCollapsed || mobileSidebarOpen) && (
                <div className="admin-nav-section-title">{grp.group}</div>
              )}
              <div className="admin-nav-items-list">
                {grp.items.map((item) => {
                  const Icon = item.icon
                  const isActive = activeTab === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`admin-nav-link ${isActive ? 'active' : ''}`}
                      onClick={() => handleNavigate(item.id)}
                      title={isCollapsed && !mobileSidebarOpen ? item.label : undefined}
                    >
                      <Icon className="admin-nav-icon" />
                      {(!isCollapsed || mobileSidebarOpen) && <span className="admin-nav-label">{item.label}</span>}
                      {(!isCollapsed || mobileSidebarOpen) && item.badge && (
                        <span className="admin-nav-badge">{item.badge}</span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Footer Quick Links */}
        <div className="admin-sidebar-footer">
          <button
            type="button"
            className="admin-nav-link"
            onClick={() => {
              window.location.hash = '#home'
              dispatch(setMobileSidebarOpen(false))
            }}
          >
            <ExternalLink className="admin-nav-icon" />
            {(!isCollapsed || mobileSidebarOpen) && <span className="admin-nav-label">Live Website</span>}
          </button>

          <button
            type="button"
            className="admin-nav-link admin-logout-link"
            onClick={handleLogout}
          >
            <LogOut className="admin-nav-icon" />
            {(!isCollapsed || mobileSidebarOpen) && <span className="admin-nav-label">Log Out</span>}
          </button>
        </div>
      </aside>
    </>
  )
}
