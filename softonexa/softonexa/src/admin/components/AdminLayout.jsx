import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import AdminSidebar from './AdminSidebar'
import AdminHeader from './AdminHeader'
import ToastContainer from './ToastContainer'
import { fetchInquiries } from '../../store/slices/inquiriesSlice'
import { fetchServices } from '../../store/slices/servicesSlice'
import { fetchProjects } from '../../store/slices/projectsSlice'
import { fetchTeam } from '../../store/slices/teamSlice'
import { fetchTestimonials } from '../../store/slices/testimonialsSlice'
import { fetchAllContent } from '../../store/slices/contentSlice'
import { fetchSettings } from '../../store/slices/settingsSlice'

export default function AdminLayout({ activeTab, onNavigate, children }) {
  const isCollapsed = useSelector((state) => state.ui.sidebarCollapsed)
  const dispatch = useDispatch()

  // Bootstrap all data into Redux on mount
  useEffect(() => {
    dispatch(fetchInquiries())
    dispatch(fetchServices())
    dispatch(fetchProjects())
    dispatch(fetchTeam())
    dispatch(fetchTestimonials())
    dispatch(fetchAllContent())
    dispatch(fetchSettings())
  }, [dispatch])

  return (
    <div className="admin-root">
      {/* Toast Notification Mount */}
      <ToastContainer />

      {/* Sidebar Navigation */}
      <AdminSidebar activeTab={activeTab} onNavigate={onNavigate} />

      {/* Main Content Area */}
      <div className={`admin-main-wrap ${isCollapsed ? 'expanded' : ''}`}>
        {/* Sticky Top Header */}
        <AdminHeader activeTab={activeTab} onNavigate={onNavigate} />

        {/* Dynamic Page Container */}
        <main className="admin-page-container">{children}</main>
      </div>
    </div>
  )
}

