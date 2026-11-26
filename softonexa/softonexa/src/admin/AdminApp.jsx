import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import './admin.css'
import AdminLayout from './components/AdminLayout'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AdminHomeContent from './pages/AdminHomeContent'
import AdminAboutContent from './pages/AdminAboutContent'
import AdminServices from './pages/AdminServices'
import AdminProjects from './pages/AdminProjects'
import AdminTeam from './pages/AdminTeam'
import AdminTestimonials from './pages/AdminTestimonials'
import AdminInquiries from './pages/AdminInquiries'
import AdminSettings from './pages/AdminSettings'
import ToastContainer from './components/ToastContainer'

import { checkAuthSession } from '../store/slices/authSlice'
import { fetchServices } from '../store/slices/servicesSlice'
import { fetchProjects } from '../store/slices/projectsSlice'
import { fetchTeam } from '../store/slices/teamSlice'
import { fetchTestimonials } from '../store/slices/testimonialsSlice'
import { fetchInquiries } from '../store/slices/inquiriesSlice'
import { fetchHomeContent, fetchAboutContent } from '../store/slices/contentSlice'
import { fetchSettings } from '../store/slices/settingsSlice'

export default function AdminApp() {
  const dispatch = useDispatch()
  const { isAuthenticated, loading: authLoading } = useSelector((state) => state.auth)

  // Determine initial active tab from hash or path (e.g. #/admin/login -> login, #/admin/services -> services)
  const getInitialTab = () => {
    const hash = (window.location.hash || '').toLowerCase()
    const path = (window.location.pathname || '').toLowerCase()

    if (
      hash.includes('login') ||
      hash === '#/login' ||
      hash === '#login' ||
      hash === '#/admin/login' ||
      path.endsWith('/login')
    ) {
      return 'login'
    }

    const match = hash.match(/#\/?admin\/([a-z0-9-]+)/i)
    if (match && match[1]) {
      return match[1]
    }
    return 'dashboard'
  }

  const [activeTab, setActiveTab] = useState(getInitialTab)

  // Verify auth session on mount
  useEffect(() => {
    dispatch(checkAuthSession())
  }, [dispatch])

  // Sync tab with hash and popstate changes
  useEffect(() => {
    const handleHashChange = () => {
      const currentTab = getInitialTab()
      setActiveTab(currentTab)
    }
    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('popstate', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('popstate', handleHashChange)
    }
  }, [])

  // When tab changes, update URL hash cleanly
  const handleNavigate = (tab) => {
    setActiveTab(tab)
    window.location.hash = `#/admin/${tab}`
  }

  // Preload admin data upon successful authentication
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchServices())
      dispatch(fetchProjects())
      dispatch(fetchTeam())
      dispatch(fetchTestimonials())
      dispatch(fetchInquiries())
      dispatch(fetchHomeContent())
      dispatch(fetchAboutContent())
      dispatch(fetchSettings())
    }
  }, [isAuthenticated, dispatch])

  // Dedicated Route Guard for Admin Login:
  // 1. If unauthenticated, redirect to #/admin/login
  // 2. If authenticated and on #/admin/login, redirect to #/admin/dashboard
  useEffect(() => {
    if (!authLoading) {
      if (!isAuthenticated) {
        if (activeTab !== 'login') {
          window.location.hash = '#/admin/login'
          setActiveTab('login')
        }
      } else {
        if (activeTab === 'login') {
          window.location.hash = '#/admin/dashboard'
          setActiveTab('dashboard')
        }
      }
    }
  }, [isAuthenticated, authLoading, activeTab])

  // Session verification loading state
  if (authLoading) {
    return (
      <div
        className="admin-root"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          background: '#F0FDF4'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              border: '3.5px solid #D1FAE5',
              borderTopColor: '#059669',
              borderRadius: '50%',
              animation: 'adminLoginSpin 0.85s linear infinite'
            }}
          />
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#059669' }}>
            Verifying Administrator Session...
          </span>
        </div>
      </div>
    )
  }

  // Dedicated Route: Render Login page at #/admin/login
  if (activeTab === 'login' || !isAuthenticated) {
    return (
      <div className="admin-root">
        <AdminLogin
          onLoginSuccess={() => {
            handleNavigate('dashboard')
          }}
        />
        <ToastContainer />
      </div>
    )
  }

  // Active page component selector for authenticated dashboard routes
  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard onNavigate={handleNavigate} />
      case 'home-content':
        return <AdminHomeContent />
      case 'about-content':
        return <AdminAboutContent />
      case 'services':
        return <AdminServices />
      case 'projects':
        return <AdminProjects />
      case 'team':
        return <AdminTeam />
      case 'testimonials':
        return <AdminTestimonials />
      case 'inquiries':
        return <AdminInquiries />
      case 'settings':
        return <AdminSettings />
      default:
        return <AdminDashboard onNavigate={handleNavigate} />
    }
  }

  return (
    <div className="admin-root">
      <AdminLayout activeTab={activeTab} onNavigate={handleNavigate}>
        {renderActivePage()}
      </AdminLayout>
      <ToastContainer />
    </div>
  )
}
