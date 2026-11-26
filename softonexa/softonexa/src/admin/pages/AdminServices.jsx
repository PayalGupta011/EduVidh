import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  Star,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  LayoutGrid,
  List,
  Search,
  Plus,
  Layers,
  Sparkles
} from 'lucide-react'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import ImageUpload from '../components/ImageUpload'
import {
  createService,
  updateService,
  deleteService,
  toggleFeaturedService,
  toggleStatusService
} from '../../store/slices/servicesSlice'
import { addToast } from '../../store/slices/uiSlice'

export default function AdminServices() {
  const dispatch = useDispatch()
  const { items: services, loading } = useSelector((state) => state.services)

  // Filters & View Mode
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'table'
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingService, setEditingService] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    category: 'Engineering',
    description: '',
    featured: false,
    status: 'active',
    illustration: ''
  })

  const categories = [
    'Engineering',
    'SaaS & Cloud',
    'Mobile',
    'Design Systems',
    'Enterprise',
    'Artificial Intelligence'
  ]

  const handleOpenAdd = () => {
    setEditingService(null)
    setFormData({
      title: '',
      category: 'Engineering',
      description: '',
      featured: false,
      status: 'active',
      illustration: ''
    })
    setIsModalOpen(true)
  }

  const handleOpenEdit = (service) => {
    setEditingService(service)
    setFormData({
      title: service.title || '',
      category: service.category || 'Engineering',
      description: service.description || '',
      featured: Boolean(service.featured),
      status: service.status || 'active',
      illustration: service.illustration || ''
    })
    setIsModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!formData.title.trim()) {
      alert('Please enter a service title.')
      return
    }

    if (editingService) {
      await dispatch(updateService({ id: editingService.id, updates: formData }))
      dispatch(
        addToast({
          type: 'success',
          title: 'Service Updated',
          message: `"${formData.title}" updated successfully.`
        })
      )
    } else {
      await dispatch(createService(formData))
      dispatch(
        addToast({
          type: 'success',
          title: 'Service Created',
          message: `"${formData.title}" added to service offerings.`
        })
      )
    }
    setIsModalOpen(false)
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    await dispatch(deleteService(deleteTarget.id))
    dispatch(
      addToast({
        type: 'success',
        title: 'Service Removed',
        message: `"${deleteTarget.title}" was deleted.`
      })
    )
    setDeleteTarget(null)
  }

  const handleToggleFeatured = async (id) => {
    await dispatch(toggleFeaturedService(id))
    dispatch(
      addToast({
        type: 'info',
        title: 'Featured Status Updated',
        message: 'Toggled service prominence.'
      })
    )
  }

  const handleToggleStatus = async (id) => {
    await dispatch(toggleStatusService(id))
    dispatch(
      addToast({
        type: 'info',
        title: 'Status Updated',
        message: 'Toggled active/draft state.'
      })
    )
  }

  const filteredServices = services.filter((s) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      const titleMatch = (s.title || '').toLowerCase().includes(q)
      const descMatch = (s.description || '').toLowerCase().includes(q)
      if (!titleMatch && !descMatch) return false
    }
    if (categoryFilter !== 'all' && s.category !== categoryFilter) return false
    if (statusFilter !== 'all' && s.status !== statusFilter) return false
    return true
  })

  // Table Columns Definition
  const columns = [
    {
      header: 'Service & Visual',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '12px',
              background: '#F0FDF4',
              border: '1px solid #E5E7EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              flexShrink: 0
            }}
          >
            {row.illustration ? (
              <img
                src={row.illustration}
                alt={row.title}
                style={{ width: '36px', height: '36px', objectFit: 'contain' }}
              />
            ) : (
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#059669' }}>3D</span>
            )}
          </div>
          <div>
            <div style={{ fontWeight: 800, color: '#17152B', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>{row.title}</span>
              {row.featured && (
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 800,
                    padding: '2px 6px',
                    borderRadius: '4px',
                    background: '#F0FDF4',
                    color: '#059669',
                    border: '1px solid #D1FAE5'
                  }}
                >
                  ★ Featured
                </span>
              )}
            </div>
            <div
              style={{
                fontSize: '12px',
                color: '#8C86A2',
                marginTop: '2px',
                maxWidth: '360px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}
            >
              {row.description}
            </div>
          </div>
        </div>
      )
    },
    {
      header: 'Category',
      render: (row) => (
        <span
          style={{
            fontSize: '12px',
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: '8px',
            background: '#F0FDF4',
            color: '#059669',
            border: '1px solid #D1FAE5'
          }}
        >
          {row.category}
        </span>
      )
    },
    {
      header: 'Status',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleToggleStatus(row.id)}
          className={`admin-status-badge admin-status-${row.status === 'active' ? 'active' : 'inactive'}`}
          title="Click to toggle status"
          style={{ cursor: 'pointer', border: 'none', background: 'none' }}
        >
          <span className="dot" />
          {row.status === 'active' ? 'Active' : 'Draft'}
        </button>
      )
    },
    {
      header: 'Featured',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleToggleFeatured(row.id)}
          className="admin-btn-icon"
          style={{
            background: row.featured ? '#F0FDF4' : '#FFFFFF',
            borderColor: row.featured ? '#A7F3D0' : '#E5E7EB',
            color: row.featured ? '#059669' : '#8C86A2'
          }}
          title="Toggle featured showcase"
        >
          <Star size={14} style={{ fill: row.featured ? '#059669' : 'none' }} />
        </button>
      )
    },
    {
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
          <button
            type="button"
            onClick={() => handleOpenEdit(row)}
            className="admin-btn-icon"
            title="Edit Service"
          >
            <Edit2 size={14} />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            className="admin-btn-icon danger"
            title="Delete Service"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )
    }
  ]

  return (
    <div>
      {/* Page Header */}
      <div className="admin-page-header">
        <div className="admin-heading-group">
          <h1>Services Management</h1>
          <p>
            Create, update, and manage service offerings visible on the public website and services catalog.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="admin-btn admin-btn-primary"
        >
          <Plus size={16} /> Add Service
        </button>
      </div>

      {/* Filter & View Switcher Toolbar */}
      <div
        className="admin-card"
        style={{
          padding: '16px 20px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px'
        }}
      >
        {/* Left: Search input */}
        <div className="admin-datatable-search-box" style={{ maxWidth: '340px' }}>
          <Search size={15} style={{ color: '#8C86A2', flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Search services by title or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Right: Dropdowns + View Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#6B7280' }}>Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="admin-form-input"
              style={{ width: 'auto', padding: '6px 10px', fontSize: '12.5px' }}
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#6B7280' }}>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="admin-form-input"
              style={{ width: 'auto', padding: '6px 10px', fontSize: '12.5px' }}
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
            </select>
          </div>

          {/* Grid vs Table View Mode Switcher */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: '#F0FDF4',
              padding: '3px',
              borderRadius: '9px',
              border: '1px solid #E5E7EB'
            }}
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 10px',
                borderRadius: '7px',
                fontSize: '12px',
                fontWeight: 700,
                background: viewMode === 'grid' ? '#FFFFFF' : 'transparent',
                color: viewMode === 'grid' ? '#059669' : '#8C86A2',
                boxShadow: viewMode === 'grid' ? '0 1px 4px rgba(5, 150, 105,  0.12)' : 'none',
                cursor: 'pointer'
              }}
              title="Small Cards Grid (Inline)"
            >
              <LayoutGrid size={14} /> Cards
            </button>

            <button
              type="button"
              onClick={() => setViewMode('table')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 10px',
                borderRadius: '7px',
                fontSize: '12px',
                fontWeight: 700,
                background: viewMode === 'table' ? '#FFFFFF' : 'transparent',
                color: viewMode === 'table' ? '#059669' : '#8C86A2',
                boxShadow: viewMode === 'table' ? '0 1px 4px rgba(5, 150, 105,  0.12)' : 'none',
                cursor: 'pointer'
              }}
              title="Compact Table Rows"
            >
              <List size={14} /> Table
            </button>
          </div>
        </div>
      </div>

      {/* VIEW MODE 1: COMPACT INLINE CARDS GRID */}
      {viewMode === 'grid' ? (
        filteredServices.length === 0 ? (
          <div className="admin-card" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#F0FDF4', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
              <Layers size={24} />
            </div>
            <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#17152B' }}>No Services Found</h3>
            <p style={{ fontSize: '13px', color: '#8C86A2', marginTop: '4px' }}>
              Try adjusting your search query or category filters.
            </p>
          </div>
        ) : (
          <div className="admin-services-grid">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className={`admin-service-card ${service.featured ? 'featured' : ''}`}
              >
                {/* 3D Illustration Header Wrap */}
                <div className="admin-service-card-thumb-wrap">
                  {service.illustration ? (
                    <img
                      src={service.illustration}
                      alt={service.title}
                      className="admin-service-card-illustration"
                    />
                  ) : (
                    <div style={{ color: '#8C86A2', fontSize: '13px', fontWeight: 800 }}>
                      3D Asset
                    </div>
                  )}

                  {/* Category Pill Tag */}
                  <span className="admin-service-card-badge">
                    {service.category}
                  </span>

                  {/* Featured Star Button */}
                  <button
                    type="button"
                    onClick={() => handleToggleFeatured(service.id)}
                    className="admin-service-card-star"
                    title={service.featured ? 'Featured Service' : 'Mark as Featured'}
                  >
                    <Star
                      size={13}
                      style={{
                        color: service.featured ? '#059669' : '#8C86A2',
                        fill: service.featured ? '#059669' : 'none'
                      }}
                    />
                  </button>
                </div>

                {/* Card Body */}
                <div className="admin-service-card-body">
                  <div className="admin-service-card-title">
                    {service.title}
                  </div>

                  <p className="admin-service-card-desc">
                    {service.description}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="admin-service-card-footer">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(service.id)}
                    className={`admin-status-badge admin-status-${service.status === 'active' ? 'active' : 'inactive'}`}
                    style={{ cursor: 'pointer', border: 'none', background: 'none' }}
                    title="Click to toggle status"
                  >
                    <span className="dot" />
                    {service.status === 'active' ? 'Active' : 'Draft'}
                  </button>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(service)}
                      className="admin-btn-icon"
                      title="Edit Service"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(service)}
                      className="admin-btn-icon danger"
                      title="Delete Service"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        /* VIEW MODE 2: TABLE VIEW */
        <DataTable
          columns={columns}
          data={filteredServices}
          loading={loading}
          hideToolbar
          emptyMessage="No services found."
        />
      )}

      {/* Create / Edit Service Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingService ? 'Edit Service' : 'Create New Service'}
        maxWidth="580px"
      >
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="admin-form-group">
            <label className="admin-label">Service Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="admin-input"
              placeholder="e.g. Cloud Architecture & DevOps"
            />
          </div>

          <div className="admin-form-row">
            <div className="admin-form-group">
              <label className="admin-label">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="admin-select"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-form-group">
              <label className="admin-label">Publish Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="admin-select"
              >
                <option value="active">Active (Visible)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>
          </div>

          <div className="admin-form-group">
            <label className="admin-label">Service Description *</label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="admin-textarea"
              placeholder="Clear, persuasive summary of what this service provides..."
            />
          </div>

          <div className="admin-form-group">
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 650,
                color: '#17152B'
              }}
            >
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                style={{ width: '16px', height: '16px', accentColor: '#059669' }}
              />
              <span>Highlight as Featured Service card on public website</span>
            </label>
          </div>

          {/* 3D Illustration Upload */}
          <ImageUpload
            label="Service 3D Graphic / Icon"
            value={formData.illustration}
            onChange={(val) => setFormData({ ...formData, illustration: val })}
            aspectRatio="square"
            helpText="Transparent PNG or genuine 3D illustration"
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: '12px',
              marginTop: '12px',
              paddingTop: '16px',
              borderTop: '1px solid #E5E7EB'
            }}
          >
            <button
              type="button"
              className="admin-btn admin-btn-secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="admin-btn admin-btn-primary">
              {editingService ? 'Save Updates' : 'Create Service'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Service"
        message={`Are you sure you want to permanently delete "${deleteTarget?.title}"? It will no longer appear on the public website.`}
        confirmLabel="Delete Service"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
