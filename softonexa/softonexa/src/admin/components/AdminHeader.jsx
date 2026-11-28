import React, { useState, useRef, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  ExternalLink,
  Bell,
  SlidersHorizontal,
  LogOut,
  ChevronDown,
  Menu
} from 'lucide-react'
import { logoutAdmin } from '../../store/slices/authSlice'
import { toggleMobileSidebar } from '../../store/slices/uiSlice'

export default function AdminHeader({ activeTab, onNavigate }) {
  const user = useSelector((state) => state.auth.user)
  const inquiriesStats = useSelector((state) => state.inquiries.stats)
  const dispatch = useDispatch()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Title formatting map
  const titles = {
    dashboard: 'Executive Overview',
    'home-content': 'Home Hero Content',
    'about-content': 'About Page Content',
    services: 'Services Management',
    projects: 'Portfolio Projects',
    team: 'Team Directory',
    testimonials: 'Client Testimonials',
    inquiries: 'Contact Inquiries',
    settings: 'System & Website Settings'
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    window.addEventListener('mousedown', handleClickOutside)
    return () => window.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="admin-header">
      {/* Left: Hamburger & Dynamic Title */}
      <div className="admin-header-left">
        <button
          type="button"
          className="admin-mobile-toggle-btn"
          onClick={() => dispatch(toggleMobileSidebar())}
          title="Open Navigation Menu"
          aria-label="Open Navigation Menu"
        >
          <Menu size={20} />
        </button>

        <div className="admin-header-title-box">
          <h1 className="admin-header-title">
            {titles[activeTab] || 'Administration'}
          </h1>
          <div className="admin-header-breadcrumb">
            SOFTONEXA / <strong>{activeTab}</strong>
          </div>
        </div>
      </div>

      {/* Right: Actions & User Meta */}
      <div className="admin-header-right">
        {/* Quick Link to Public Live Website */}
        <button
          type="button"
          onClick={() => {
            window.location.hash = '#home'
          }}
          className="admin-view-site-btn"
          title="Open Public Website"
        >
          <span>View Public Site</span>
          <ExternalLink size={14} />
        </button>

        {/* Notifications Icon with Inquiry Counter */}
        <button
          type="button"
          onClick={() => onNavigate('inquiries')}
          className="admin-notification-btn"
          title={`${inquiriesStats?.new || 0} New Inquiries`}
        >
          <Bell size={17} />
          {inquiriesStats?.new > 0 && (
            <span className="admin-notification-badge">
              {inquiriesStats.new}
            </span>
          )}
        </button>

        {/* Profile Dropdown */}
        <div className="admin-profile-wrap" ref={dropdownRef}>
          <button
            type="button"
            className="admin-user-profile-btn"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            aria-expanded={dropdownOpen}
          >
            <img
              src={
                user?.avatar ||
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
              }
              alt={user?.name || 'Admin'}
              className="admin-user-avatar"
            />
            <div className="admin-user-meta">
              <span className="admin-user-name">{user?.name || 'Administrator'}</span>
              <span className="admin-user-role">{user?.role || 'Super Admin'}</span>
            </div>
            <ChevronDown size={14} style={{ color: '#8C86A2' }} />
          </button>

          {dropdownOpen && (
            <div className="admin-header-dropdown">
              <div className="admin-dropdown-header">
                <div className="admin-dropdown-name">{user?.name || 'Administrator'}</div>
                <div className="admin-dropdown-email">{user?.email || 'admin@softonexa.com'}</div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onNavigate('settings')
                  setDropdownOpen(false)
                }}
                className="admin-dropdown-item"
              >
                <SlidersHorizontal size={14} style={{ color: '#7600E8' }} />
                <span>System Settings</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  window.location.hash = '#home'
                  setDropdownOpen(false)
                }}
                className="admin-dropdown-item"
              >
                <ExternalLink size={14} style={{ color: '#7600E8' }} />
                <span>Visit Public Site</span>
              </button>

              <div style={{ height: '1px', background: '#F3EDF9', margin: '4px 0' }} />

              <button
                type="button"
                onClick={() => {
                  setDropdownOpen(false)
                  if (window.confirm('Log out of administrator session?')) {
                    dispatch(logoutAdmin())
                    window.location.hash = '#/admin/login'
                  }
                }}
                className="admin-dropdown-item danger"
              >
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
