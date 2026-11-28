import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Users, Edit2, Trash2, Eye, EyeOff, Mail } from 'lucide-react'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import ImageUpload from '../components/ImageUpload'
import {
  createMember,
  updateMember,
  deleteMember,
  toggleStatusMember
} from '../../store/slices/teamSlice'
import { addToast } from '../../store/slices/uiSlice'

export default function AdminTeam() {
  const dispatch = useDispatch()
  const { items: teamMembers, loading } = useSelector((state) => state.team)

  // Filters
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingMember, setEditingMember] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    department: 'Engineering',
    bio: '',
    avatar: '',
    email: '',
    linkedin: '',
    github: '',
    status: 'active'
  })

  const departments = [
    'Leadership & Strategy',
    'Leadership & Architecture',
    'Leadership & Operations',
    'Engineering & Development',
    'Engineering & Infrastructure',
    'Design & Experience',
    'Management & Delivery'
  ]

  const handleOpenAdd = () => {
    setEditingMember(null)
    setFormData({
      name: '',
      role: '',
      department: 'Engineering',
      bio: '',
      avatar: '',
      email: '',
      linkedin: '',
      github: '',
      status: 'active'
    })
    setIsModalOpen(true)
  }

  const handleOpenEdit = (member) => {
    setEditingMember(member)
    setFormData({
      name: member.name || '',
      role: member.role || '',
      department: member.department || 'Engineering',
      bio: member.bio || '',
      avatar: member.avatar || '',
      email: member.email || '',
      linkedin: member.linkedin || '',
      github: member.github || '',
      status: member.status || 'active'
    })
    setIsModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.role.trim()) {
      alert('Please provide member name and role.')
      return
    }

    if (editingMember) {
      await dispatch(updateMember({ id: editingMember.id, updates: formData }))
      dispatch(
        addToast({
          type: 'success',
          title: 'Member Updated',
          message: `${formData.name}'s profile has been updated.`
        })
      )
    } else {
      await dispatch(createMember(formData))
      dispatch(
        addToast({
          type: 'success',
          title: 'Member Added',
          message: `${formData.name} was added to the team.`
        })
      )
    }
    setIsModalOpen(false)
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    await dispatch(deleteMember(deleteTarget.id))
    dispatch(
      addToast({
        type: 'info',
        title: 'Member Removed',
        message: `${deleteTarget.name} has been removed from the team.`
      })
    )
    setDeleteTarget(null)
  }

  const handleToggleStatus = async (member) => {
    await dispatch(toggleStatusMember(member.id))
    const nextStatus = member.status === 'active' ? 'inactive' : 'active'
    dispatch(
      addToast({
        type: 'info',
        title: 'Status Updated',
        message: `${member.name} is now ${nextStatus}.`
      })
    )
  }

  // Filter items
  const filteredMembers = teamMembers.filter((m) => {
    const matchDept = departmentFilter === 'all' || m.department === departmentFilter
    const matchStatus = statusFilter === 'all' || m.status === statusFilter
    return matchDept && matchStatus
  })

  const columns = [
    {
      header: 'Member',
      render: (m) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img
            src={m.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
            alt={m.name}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid #EAE1F5',
              flexShrink: 0
            }}
          />
          <div>
            <div style={{ fontWeight: 600, color: '#17152B', fontSize: '14px' }}>{m.name}</div>
            <div style={{ fontSize: '12px', color: '#66617A' }}>{m.role}</div>
          </div>
        </div>
      )
    },
    {
      header: 'Department',
      render: (m) => (
        <span
          style={{
            display: 'inline-block',
            padding: '4px 10px',
            borderRadius: '999px',
            fontSize: '12px',
            fontWeight: 500,
            background: '#F0E7FF',
            color: '#7600E8'
          }}
        >
          {m.department}
        </span>
      )
    },
    {
      header: 'Contact & Social',
      render: (m) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {m.email && (
            <a
              href={`mailto:${m.email}`}
              title={m.email}
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '6px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#F8F7FC',
                color: '#66617A',
                border: '1px solid #EAE1F5'
              }}
            >
              <Mail size={13} />
            </a>
          )}
          {m.linkedin && (
            <a
              href={m.linkedin}
              target="_blank"
              rel="noreferrer"
              title="LinkedIn"
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '6px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#F8F7FC',
                color: '#0A66C2',
                border: '1px solid #EAE1F5'
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          )}
          {m.github && (
            <a
              href={m.github}
              target="_blank"
              rel="noreferrer"
              title="GitHub"
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '6px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#F8F7FC',
                color: '#17152B',
                border: '1px solid #EAE1F5'
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
              </svg>
            </a>
          )}
        </div>
      )
    },
    {
      header: 'Status',
      render: (m) => (
        <button
          type="button"
          onClick={() => handleToggleStatus(m)}
          className={`admin-status-badge admin-status-${m.status}`}
          title="Click to toggle status"
          style={{ cursor: 'pointer', border: 'none', background: 'none' }}
        >
          <span className="dot" />
          {m.status === 'active' ? 'Active' : 'Inactive'}
        </button>
      )
    },
    {
      header: 'Actions',
      align: 'right',
      render: (m) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
          <button
            type="button"
            className="admin-btn-icon"
            onClick={() => handleToggleStatus(m)}
            title={m.status === 'active' ? 'Deactivate' : 'Activate'}
          >
            {m.status === 'active' ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
          <button
            type="button"
            className="admin-btn-icon"
            onClick={() => handleOpenEdit(m)}
            title="Edit Member"
          >
            <Edit2 size={15} />
          </button>
          <button
            type="button"
            className="admin-btn-icon danger"
            onClick={() => setDeleteTarget(m)}
            title="Delete Member"
          >
            <Trash2 size={15} />
          </button>
        </div>
      )
    }
  ]

  return (
    <div className="admin-page-container">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Team Management</h1>
          <p className="admin-page-subtitle">
            Manage your company leaders, engineers, designers, and squad profiles.
          </p>
        </div>
        <button type="button" className="admin-btn admin-btn-primary" onClick={handleOpenAdd}>
          <Users size={16} />
          Add Team Member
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
              Department
            </label>
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="admin-form-input"
              style={{ width: '200px', padding: '6px 12px', fontSize: '13px' }}
            >
              <option value="all">All Departments</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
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
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div style={{ fontSize: '13px', color: '#66617A' }}>
          Showing <strong>{filteredMembers.length}</strong> of <strong>{teamMembers.length}</strong> members
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={filteredMembers}
        searchKey="name"
        searchPlaceholder="Search team members by name..."
        emptyTitle="No team members found"
        emptyDescription="Add a new member or adjust your filter parameters."
        loading={loading}
      />

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingMember ? `Edit Member: ${editingMember.name}` : 'Add New Team Member'}
        size="md"
      >
        <form onSubmit={handleSave}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="admin-form-group">
              <label className="admin-form-label">Full Name *</label>
              <input
                type="text"
                required
                className="admin-form-input"
                placeholder="e.g. Aman Patel"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Role / Job Title *</label>
              <input
                type="text"
                required
                className="admin-form-input"
                placeholder="e.g. Chief Technology Officer"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="admin-form-group">
              <label className="admin-form-label">Department</label>
              <select
                className="admin-form-input"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              >
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Status</label>
              <select
                className="admin-form-input"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="active">Active (Visible)</option>
                <option value="inactive">Inactive (Hidden)</option>
              </select>
            </div>
          </div>

          <div className="admin-form-group">
            <label className="admin-form-label">Professional Bio</label>
            <textarea
              className="admin-form-textarea"
              rows={3}
              placeholder="Brief summary of domain expertise, responsibilities, and achievements..."
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
            <div className="admin-form-group">
              <label className="admin-form-label">Email Address</label>
              <input
                type="email"
                className="admin-form-input"
                placeholder="user@softonexa.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="admin-form-group">
              <label className="admin-form-label">LinkedIn URL</label>
              <input
                type="url"
                className="admin-form-input"
                placeholder="https://linkedin.com/in/..."
                value={formData.linkedin}
                onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
              />
            </div>
            <div className="admin-form-group">
              <label className="admin-form-label">GitHub URL</label>
              <input
                type="url"
                className="admin-form-input"
                placeholder="https://github.com/..."
                value={formData.github}
                onChange={(e) => setFormData({ ...formData, github: e.target.value })}
              />
            </div>
          </div>

          <div className="admin-form-group">
            <label className="admin-form-label">Profile Avatar / Photo</label>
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
              {editingMember ? 'Save Changes' : 'Create Member'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Remove Team Member"
        message={`Are you sure you want to remove "${deleteTarget?.name}"? Their profile will no longer be visible on the public website.`}
        confirmText="Remove Member"
        confirmVariant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
