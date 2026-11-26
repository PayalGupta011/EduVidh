import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  Star,
  Edit2,
  Trash2,
  ExternalLink,
  Eye,
  EyeOff,
  LayoutGrid,
  List,
  Search,
  Plus,
  FolderGit2
} from 'lucide-react'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import ImageUpload from '../components/ImageUpload'
import {
  createProject,
  updateProject,
  deleteProject,
  toggleFeaturedProject,
  toggleStatusProject
} from '../../store/slices/projectsSlice'
import { addToast } from '../../store/slices/uiSlice'

export default function AdminProjects() {
  const dispatch = useDispatch()
  const { items: projects, loading } = useSelector((state) => state.projects)

  // Filters & View Mode
  const [viewMode, setViewMode] = useState('grid') // 'grid' (cards inline) | 'table'
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    category: 'Web Application',
    client: '',
    description: '',
    tagsString: '',
    link: '',
    isFeatured: false,
    status: 'published',
    image: ''
  })

  const categories = [
    'Web Application',
    'Corporate Website',
    'Mobile Application',
    'E-Commerce',
    'UI/UX Design'
  ]

  const handleOpenAdd = () => {
    setEditingProject(null)
    setFormData({
      title: '',
      category: 'Web Application',
      client: '',
      description: '',
      tagsString: 'React.js, Node.js, MongoDB',
      link: '',
      isFeatured: false,
      status: 'published',
      image: ''
    })
    setIsModalOpen(true)
  }

  const handleOpenEdit = (project) => {
    setEditingProject(project)
    const rawTags = Array.isArray(project.tags)
      ? project.tags.map((t) => (typeof t === 'string' ? t : t.name)).join(', ')
      : ''
    setFormData({
      title: project.title || '',
      category: project.category || 'Web Application',
      client: project.client || '',
      description: project.description || '',
      tagsString: rawTags,
      link: project.link || '',
      isFeatured: Boolean(project.isFeatured),
      status: project.status || 'published',
      image: project.image || ''
    })
    setIsModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!formData.title.trim()) {
      alert('Please enter a project title.')
      return
    }

    const tags = formData.tagsString
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)

    const payload = {
      title: formData.title,
      category: formData.category,
      client: formData.client,
      description: formData.description,
      tags,
      link: formData.link,
      isFeatured: formData.isFeatured,
      status: formData.status,
      image: formData.image
    }

    if (editingProject) {
      await dispatch(updateProject({ id: editingProject.id, updates: payload }))
      dispatch(
        addToast({
          type: 'success',
          title: 'Project Updated',
          message: `"${formData.title}" updated successfully.`
        })
      )
    } else {
      await dispatch(createProject(payload))
      dispatch(
        addToast({
          type: 'success',
          title: 'Project Published',
          message: `"${formData.title}" added to portfolio.`
        })
      )
    }
    setIsModalOpen(false)
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    await dispatch(deleteProject(deleteTarget.id))
    dispatch(
      addToast({
        type: 'success',
        title: 'Project Removed',
        message: `"${deleteTarget.title}" was removed.`
      })
    )
    setDeleteTarget(null)
  }

  const handleToggleFeatured = async (id) => {
    await dispatch(toggleFeaturedProject(id))
    dispatch(
      addToast({
        type: 'info',
        title: 'Featured Status Updated',
        message: 'Toggled project highlight.'
      })
    )
  }

  const handleToggleStatus = async (id) => {
    await dispatch(toggleStatusProject(id))
    dispatch(
      addToast({
        type: 'info',
        title: 'Status Updated',
        message: 'Toggled published/draft state.'
      })
    )
  }

  const filteredProjects = projects.filter((p) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      const titleMatch = (p.title || '').toLowerCase().includes(q)
      const clientMatch = (p.client || '').toLowerCase().includes(q)
      const tagsMatch = (p.tags || []).some((t) =>
        (typeof t === 'string' ? t : t.name).toLowerCase().includes(q)
      )
      if (!titleMatch && !clientMatch && !tagsMatch) return false
    }
    if (categoryFilter !== 'all' && p.category !== categoryFilter) return false
    if (statusFilter !== 'all' && p.status !== statusFilter) return false
    return true
  })

  // Table Columns Definition for Table View
  const columns = [
    {
      header: 'Project & Preview',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '68px',
              height: '46px',
              borderRadius: '8px',
              overflow: 'hidden',
              background: '#F0FDF4',
              border: '1px solid #E5E7EB',
              flexShrink: 0
            }}
          >
            {row.image ? (
              <img
                src={row.image}
                alt={row.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 800, color: '#8C86A2' }}>
                UI
              </div>
            )}
          </div>
          <div>
            <div style={{ fontWeight: 800, color: '#17152B', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>{row.title}</span>
              {row.isFeatured && (
                <span style={{ fontSize: '10px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', background: '#F0FDF4', color: '#059669', border: '1px solid #D1FAE5' }}>
                  ★ Featured
                </span>
              )}
            </div>
            <div style={{ fontSize: '12px', color: '#8C86A2', marginTop: '2px' }}>
              Client: <strong style={{ color: '#5B5573' }}>{row.client || 'Internal Product'}</strong>
            </div>
          </div>
        </div>
      )
    },
    {
      header: 'Category',
      render: (row) => (
        <span style={{ fontSize: '12px', fontWeight: 700, padding: '4px 10px', borderRadius: '8px', background: '#F0FDF4', color: '#059669', border: '1px solid #D1FAE5' }}>
          {row.category}
        </span>
      )
    },
    {
      header: 'Tech Stack',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap', maxWidth: '280px' }}>
          {(row.tags || []).slice(0, 3).map((t, idx) => (
            <span
              key={idx}
              style={{ fontSize: '10.5px', fontWeight: 700, padding: '2px 7px', borderRadius: '6px', background: '#F3EDF9', color: '#5B5573' }}
            >
              {typeof t === 'string' ? t : t.name}
            </span>
          ))}
          {row.tags?.length > 3 && (
            <span style={{ fontSize: '10px', color: '#8C86A2', fontWeight: 750 }}>
              +{row.tags.length - 3}
            </span>
          )}
        </div>
      )
    },
    {
      header: 'Status',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleToggleStatus(row.id)}
          className={`admin-status-badge admin-status-${row.status === 'published' ? 'active' : 'inactive'}`}
          title="Click to toggle status"
          style={{ cursor: 'pointer', border: 'none', background: 'none' }}
        >
          <span className="dot" />
          {row.status === 'published' ? 'Published' : 'Draft'}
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
            background: row.isFeatured ? '#F0FDF4' : '#FFFFFF',
            borderColor: row.isFeatured ? '#A7F3D0' : '#E5E7EB',
            color: row.isFeatured ? '#059669' : '#8C86A2'
          }}
          title="Toggle featured showcase"
        >
          <Star size={14} style={{ fill: row.isFeatured ? '#059669' : 'none' }} />
        </button>
      )
    },
    {
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
          {row.link && (
            <a
              href={row.link}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-btn-icon"
              title="Open Live Website"
            >
              <ExternalLink size={14} />
            </a>
          )}
          <button
            type="button"
            onClick={() => handleOpenEdit(row)}
            className="admin-btn-icon"
            title="Edit Project"
          >
            <Edit2 size={14} />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            className="admin-btn-icon danger"
            title="Delete Project"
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
          <h1>Portfolio Projects</h1>
          <p>
            Manage showcase projects, client deliverables, tech stacks, and live application URLs.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="admin-btn admin-btn-primary"
        >
          <Plus size={16} /> Add Project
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
            placeholder="Search projects by title, client..."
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
              <option value="published">Published</option>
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

      {/* VIEW MODE 1: COMPACT INLINE CARDS GRID (Requested by user) */}
      {viewMode === 'grid' ? (
        filteredProjects.length === 0 ? (
          <div className="admin-card" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#F0FDF4', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
              <FolderGit2 size={24} />
            </div>
            <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#17152B' }}>No Projects Found</h3>
            <p style={{ fontSize: '13px', color: '#8C86A2', marginTop: '4px' }}>
              Try adjusting your search query or category filters.
            </p>
          </div>
        ) : (
          <div className="admin-projects-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="admin-project-card">
                {/* Thumbnail Header */}
                <div className="admin-project-card-thumb-wrap">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="admin-project-card-thumb"
                    />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8C86A2', fontSize: '13px', fontWeight: 800 }}>
                      No Preview
                    </div>
                  )}

                  {/* Category Pill Tag */}
                  <span className="admin-project-card-badge">
                    {project.category}
                  </span>

                  {/* Featured Star Button */}
                  <button
                    type="button"
                    onClick={() => handleToggleFeatured(project.id)}
                    className="admin-project-card-star"
                    title={project.isFeatured ? 'Featured Project' : 'Mark as Featured'}
                  >
                    <Star
                      size={14}
                      style={{
                        color: project.isFeatured ? '#059669' : '#8C86A2',
                        fill: project.isFeatured ? '#059669' : 'none'
                      }}
                    />
                  </button>
                </div>

                {/* Card Body */}
                <div className="admin-project-card-body">
                  <div className="admin-project-card-title">
                    <span>{project.title}</span>
                  </div>

                  <div className="admin-project-card-client">
                    Client: <strong style={{ color: '#5B5573' }}>{project.client || 'Internal Product'}</strong>
                  </div>

                  <p className="admin-project-card-desc">
                    {project.description}
                  </p>

                  {/* Tech Stack Tag Chips */}
                  <div className="admin-project-card-tags">
                    {(project.tags || []).slice(0, 3).map((t, idx) => (
                      <span key={idx} className="admin-project-card-tag">
                        {typeof t === 'string' ? t : t.name}
                      </span>
                    ))}
                    {project.tags?.length > 3 && (
                      <span style={{ fontSize: '10px', color: '#8C86A2', fontWeight: 800, alignSelf: 'center' }}>
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="admin-project-card-footer">
                  {/* Status Toggle */}
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(project.id)}
                    className={`admin-status-badge admin-status-${project.status === 'published' ? 'active' : 'inactive'}`}
                    style={{ cursor: 'pointer', border: 'none', background: 'none' }}
                    title="Click to toggle status"
                  >
                    <span className="dot" />
                    {project.status === 'published' ? 'Published' : 'Draft'}
                  </button>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="admin-btn-icon"
                        title="Open Live Project"
                      >
                        <ExternalLink size={13} />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(project)}
                      className="admin-btn-icon"
                      title="Edit Project"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(project)}
                      className="admin-btn-icon danger"
                      title="Delete Project"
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
        /* VIEW MODE 2: COMPACT TABLE VIEW */
        <DataTable
          columns={columns}
          data={filteredProjects}
          loading={loading}
          searchPlaceholder="Search in table..."
          emptyMessage="No portfolio projects match your filters."
        />
      )}

      {/* Create / Edit Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProject ? `Edit Project: ${editingProject.title}` : 'Add Portfolio Project'}
        size="md"
      >
        <form onSubmit={handleSave}>
          <div className="admin-form-group">
            <label className="admin-label">Project Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="admin-input"
              style={{ fontWeight: 750 }}
              placeholder="e.g. HealthPulse Telemedicine Suite"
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
              <label className="admin-label">Client / Organization</label>
              <input
                type="text"
                value={formData.client}
                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                className="admin-input"
                placeholder="e.g. HealthSync Global"
              />
            </div>
          </div>

          <div className="admin-form-group">
            <label className="admin-label">Project Description *</label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="admin-textarea"
              placeholder="Brief summary of challenges solved and business performance impact..."
            />
          </div>

          <div className="admin-form-row">
            <div className="admin-form-group">
              <label className="admin-label">Tech Stack (comma-separated)</label>
              <input
                type="text"
                value={formData.tagsString}
                onChange={(e) => setFormData({ ...formData, tagsString: e.target.value })}
                className="admin-input"
                placeholder="React.js, Node.js, AWS, Stripe"
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-label">Live Application URL</label>
              <input
                type="url"
                value={formData.link}
                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                className="admin-input"
                placeholder="https://example.com"
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderRadius: '10px', background: '#F0FDF4', border: '1px solid #E5E7EB', marginBottom: '18px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 600, color: '#17152B' }}>
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                style={{ accentColor: '#059669', width: '16px', height: '16px' }}
              />
              <span>Highlight as Featured Project</span>
            </label>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: '#6B7280' }}>Status:</span>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="admin-select"
                style={{ padding: '4px 10px', fontSize: '12.5px', width: 'auto' }}
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          {/* Project Screenshot / Cover Image */}
          <ImageUpload
            label="Project Cover / Laptop Mockup"
            value={formData.image}
            onChange={(val) => setFormData({ ...formData, image: val })}
            aspectRatio="video"
            helpText="PNG, JPG, WebP screenshot or modern laptop mockup"
          />

          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '12px',
              marginTop: '24px',
              paddingTop: '16px',
              borderTop: '1px solid #F3EDF9'
            }}
          >
            <button
              type="button"
              className="admin-btn admin-btn-outline"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="admin-btn admin-btn-primary">
              {editingProject ? 'Save Changes' : 'Publish Project'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Portfolio Project"
        message={`Are you sure you want to permanently delete "${deleteTarget?.title}"?`}
        confirmText="Delete Project"
        confirmVariant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
