import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { MessageSquare, Star, Edit2, Trash2, CheckCircle2, XCircle } from 'lucide-react'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import ImageUpload from '../components/ImageUpload'
import {
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  toggleStatusTestimonial
} from '../../store/slices/testimonialsSlice'
import { addToast } from '../../store/slices/uiSlice'

export default function AdminTestimonials() {
  const dispatch = useDispatch()
  const { items: testimonials, loading } = useSelector((state) => state.testimonials)

  // Filters
  const [ratingFilter, setRatingFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    company: '',
    content: '',
    rating: 5,
    verified: true,
    avatar: '',
    status: 'approved'
  })

  const handleOpenAdd = () => {
    setEditingItem(null)
    setFormData({
      name: '',
      role: '',
      company: '',
      content: '',
      rating: 5,
      verified: true,
      avatar: '',
      status: 'approved'
    })
    setIsModalOpen(true)
  }

  const handleOpenEdit = (item) => {
    setEditingItem(item)
    setFormData({
      name: item.name || '',
      role: item.role || '',
      company: item.company || '',
      content: item.content || '',
      rating: item.rating || 5,
      verified: Boolean(item.verified),
      avatar: item.avatar || '',
      status: item.status || 'approved'
    })
    setIsModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.content.trim()) {
      alert('Please provide client name and review content.')
      return
    }

    if (editingItem) {
      await dispatch(updateTestimonial({ id: editingItem.id, updates: formData }))
      dispatch(
        addToast({
          type: 'success',
          title: 'Testimonial Updated',
          message: `Testimonial from ${formData.name} updated.`
        })
      )
    } else {
      await dispatch(createTestimonial(formData))
      dispatch(
        addToast({
          type: 'success',
          title: 'Testimonial Added',
          message: `New testimonial from ${formData.name} added.`
        })
      )
    }
    setIsModalOpen(false)
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    await dispatch(deleteTestimonial(deleteTarget.id))
    dispatch(
      addToast({
        type: 'info',
        title: 'Testimonial Deleted',
        message: `Testimonial from ${deleteTarget.name} has been deleted.`
      })
    )
    setDeleteTarget(null)
  }

  const handleToggleStatus = async (item) => {
    await dispatch(toggleStatusTestimonial(item.id))
    const nextStatus = item.status === 'approved' ? 'pending' : 'approved'
    dispatch(
      addToast({
        type: 'info',
        title: 'Status Updated',
        message: `Review is now ${nextStatus}.`
      })
    )
  }

  const filteredTestimonials = testimonials.filter((t) => {
    const matchRating = ratingFilter === 'all' || String(t.rating) === String(ratingFilter)
    const matchStatus = statusFilter === 'all' || t.status === statusFilter
    return matchRating && matchStatus
  })

  const columns = [
    {
      header: 'Client & Company',
      render: (t) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img
            src={t.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
            alt={t.name}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid #EAE1F5',
              flexShrink: 0
            }}
          />
          <div>
            <div style={{ fontWeight: 600, color: '#17152B', fontSize: '14px' }}>
              {t.name}
              {t.verified && (
                <span
                  style={{
                    marginLeft: '6px',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: '#10B981',
                    background: '#ECFDF5',
                    padding: '2px 6px',
                    borderRadius: '4px'
                  }}
                >
                  Verified
                </span>
              )}
            </div>
            <div style={{ fontSize: '12px', color: '#66617A' }}>
              {t.role} {t.company && `• ${t.company}`}
            </div>
          </div>
        </div>
      )
    },
    {
      header: 'Review Content',
      render: (t) => (
        <p
          style={{
            margin: 0,
            fontSize: '13px',
            color: '#4B465C',
            lineHeight: 1.4,
            maxWidth: '380px',
            whiteSpace: 'normal',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
          title={t.content}
        >
          "{t.content}"
        </p>
      )
    },
    {
      header: 'Rating',
      render: (t) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              style={{
                color: i < (t.rating || 5) ? '#F59E0B' : '#EAE1F5',
                fill: i < (t.rating || 5) ? '#F59E0B' : 'none'
              }}
            />
          ))}
          <span style={{ fontSize: '12px', fontWeight: 600, marginLeft: '4px', color: '#17152B' }}>
            {t.rating || 5}.0
          </span>
        </div>
      )
    },
    {
      header: 'Status',
      render: (t) => (
        <button
          type="button"
          onClick={() => handleToggleStatus(t)}
          className={`admin-status-badge admin-status-${t.status === 'approved' ? 'active' : 'inactive'}`}
          title="Click to toggle approval"
          style={{ cursor: 'pointer', border: 'none', background: 'none' }}
        >
          <span className="dot" />
          {t.status === 'approved' ? 'Approved' : 'Pending'}
        </button>
      )
    },
    {
      header: 'Actions',
      align: 'right',
      render: (t) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
          <button
            type="button"
            className="admin-btn-icon"
            onClick={() => handleToggleStatus(t)}
            title={t.status === 'approved' ? 'Unapprove' : 'Approve'}
          >
            {t.status === 'approved' ? <XCircle size={15} /> : <CheckCircle2 size={15} />}
          </button>
          <button
            type="button"
            className="admin-btn-icon"
            onClick={() => handleOpenEdit(t)}
            title="Edit Testimonial"
          >
            <Edit2 size={15} />
          </button>
          <button
            type="button"
            className="admin-btn-icon danger"
            onClick={() => setDeleteTarget(t)}
            title="Delete Testimonial"
          >
            <Trash2 size={15} />
          </button>
        </div>
      )
    }
  ]

  return (
    <div className="admin-page-container">
      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Client Testimonials</h1>
          <p className="admin-page-subtitle">
            Manage client reviews, star ratings, and credibility quotes shown on the public site.
          </p>
        </div>
        <button type="button" className="admin-btn admin-btn-primary" onClick={handleOpenAdd}>
          <MessageSquare size={16} />
          Add Testimonial
        </button>
      </div>

      {/* Filter Bar */}
      <div
        className="admin-card"
        style={{
          padding: '16px 20px',
          marginBottom: '20px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
          <div>
            <label style={{ fontSize: '12px', fontWeight: 600, color: '#66617A', display: 'block', marginBottom: '4px' }}>
              Rating
            </label>
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className="admin-form-input"
              style={{ width: '150px', padding: '6px 12px', fontSize: '13px' }}
            >
              <option value="all">All Ratings</option>
              <option value="5">5 Stars ★★★★★</option>
              <option value="4">4 Stars ★★★★☆</option>
              <option value="3">3 Stars ★★★☆☆</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 600, color: '#66617A', display: 'block', marginBottom: '4px' }}>
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="admin-form-input"
              style={{ width: '150px', padding: '6px 12px', fontSize: '13px' }}
            >
              <option value="all">All Statuses</option>
              <option value="approved">Approved (Public)</option>
              <option value="pending">Pending (Hidden)</option>
            </select>
          </div>
        </div>

        <div style={{ fontSize: '13px', color: '#66617A' }}>
          Showing <strong>{filteredTestimonials.length}</strong> of <strong>{testimonials.length}</strong> testimonials
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={filteredTestimonials}
        searchKey="name"
        searchPlaceholder="Search reviews by client name..."
        emptyTitle="No testimonials found"
        emptyDescription="Add a new client testimonial or adjust your active filters."
        loading={loading}
      />

      {/* Modal Form */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? `Edit Testimonial: ${editingItem.name}` : 'Add Client Testimonial'}
        size="md"
      >
        <form onSubmit={handleSave}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="admin-form-group">
              <label className="admin-form-label">Client Full Name *</label>
              <input
                type="text"
                required
                className="admin-form-input"
                placeholder="e.g. Ananya Roy"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Client Role / Title</label>
              <input
                type="text"
                className="admin-form-input"
                placeholder="e.g. Chief Product Officer"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div className="admin-form-group">
              <label className="admin-form-label">Company / Organization</label>
              <input
                type="text"
                className="admin-form-input"
                placeholder="e.g. FinTrack Global"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Rating</label>
              <select
                className="admin-form-input"
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
              >
                <option value={5}>5 Stars ★★★★★</option>
                <option value={4}>4 Stars ★★★★☆</option>
                <option value={3}>3 Stars ★★★☆☆</option>
                <option value={2}>2 Stars ★★☆☆☆</option>
                <option value={1}>1 Star ★☆☆☆☆</option>
              </select>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Status</label>
              <select
                className="admin-form-input"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="approved">Approved (Public)</option>
                <option value="pending">Pending (Hidden)</option>
              </select>
            </div>
          </div>

          <div className="admin-form-group">
            <label className="admin-form-label">Testimonial Quote / Feedback *</label>
            <textarea
              required
              rows={4}
              className="admin-form-textarea"
              placeholder="What did the client say about Softonexa's services and deliverables?..."
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <input
              type="checkbox"
              id="verifiedReview"
              checked={formData.verified}
              onChange={(e) => setFormData({ ...formData, verified: e.target.checked })}
              style={{ accentColor: '#059669', width: '16px', height: '16px', cursor: 'pointer' }}
            />
            <label htmlFor="verifiedReview" style={{ fontSize: '13px', color: '#17152B', cursor: 'pointer', fontWeight: 500 }}>
              Mark as Verified Client Review
            </label>
          </div>

          <div className="admin-form-group">
            <label className="admin-form-label">Client Headshot / Photo</label>
            <ImageUpload
              value={formData.avatar}
              onChange={(avatar) => setFormData({ ...formData, avatar })}
              aspectRatio="square"
            />
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '12px',
              marginTop: '24px',
              paddingTop: '16px',
              borderTop: '1px solid #EAE1F5'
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
              {editingItem ? 'Save Changes' : 'Add Testimonial'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Testimonial"
        message={`Are you sure you want to permanently delete the testimonial from "${deleteTarget?.name}"?`}
        confirmText="Delete Review"
        confirmVariant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}

