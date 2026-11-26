import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Mail, Phone, Calendar, DollarSign, Trash2, CheckCircle, Clock, Eye, MessageSquare } from 'lucide-react'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import {
  updateInquiryStatus,
  markInquiryRead,
  deleteInquiry
} from '../../store/slices/inquiriesSlice'
import { addToast } from '../../store/slices/uiSlice'

export default function AdminInquiries() {
  const dispatch = useDispatch()
  const { items: inquiries, stats, loading } = useSelector((state) => state.inquiries)

  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedInquiry, setSelectedInquiry] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  // Reply note editing inside detail modal
  const [replyNote, setReplyNote] = useState('')
  const [detailStatus, setDetailStatus] = useState('new')

  const handleOpenDetail = (inquiry) => {
    setSelectedInquiry(inquiry)
    setReplyNote(inquiry.replyNote || '')
    setDetailStatus(inquiry.status || 'new')

    // Automatically mark new as read when opened
    if (inquiry.status === 'new') {
      dispatch(markInquiryRead(inquiry.id))
      setDetailStatus('read')
    }
  }

  const handleSaveStatus = async () => {
    if (!selectedInquiry) return
    await dispatch(
      updateInquiryStatus({
        id: selectedInquiry.id,
        status: detailStatus,
        replyNote
      })
    )
    dispatch(
      addToast({
        type: 'success',
        title: 'Inquiry Updated',
        message: `Inquiry from ${selectedInquiry.fullName} updated.`
      })
    )
    setSelectedInquiry(null)
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    await dispatch(deleteInquiry(deleteTarget.id))
    dispatch(
      addToast({
        type: 'info',
        title: 'Inquiry Deleted',
        message: `Inquiry from ${deleteTarget.fullName} was deleted.`
      })
    )
    setDeleteTarget(null)
  }

  const filteredInquiries = inquiries.filter((inq) => {
    if (statusFilter === 'all') return true
    return inq.status === statusFilter
  })

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return (
          <span
            style={{
              padding: '4px 10px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 600,
              background: '#F0E7FF',
              color: '#059669',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#059669' }} />
            New
          </span>
        )
      case 'read':
        return (
          <span
            style={{
              padding: '4px 10px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 600,
              background: '#FEF3C7',
              color: '#D97706',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <Clock size={12} />
            Read
          </span>
        )
      case 'replied':
        return (
          <span
            style={{
              padding: '4px 10px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 600,
              background: '#ECFDF5',
              color: '#059669',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <CheckCircle size={12} />
            Replied
          </span>
        )
      default:
        return (
          <span
            style={{
              padding: '4px 10px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 600,
              background: '#F3F4F6',
              color: '#6B7280'
            }}
          >
            {status}
          </span>
        )
    }
  }

  const columns = [
    {
      header: 'Sender Information',
      render: (inq) => (
        <div>
          <div style={{ fontWeight: 600, color: '#17152B', fontSize: '14px' }}>{inq.fullName}</div>
          <div style={{ fontSize: '12px', color: '#66617A', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Mail size={12} />
              {inq.email}
            </span>
            {inq.phone && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Phone size={12} />
                {inq.phone}
              </span>
            )}
          </div>
        </div>
      )
    },
    {
      header: 'Service & Budget',
      render: (inq) => (
        <div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#17152B' }}>
            {inq.service || 'General Inquiry'}
          </div>
          {inq.budget && (
            <div style={{ fontSize: '12px', color: '#059669', fontWeight: 500, marginTop: '2px' }}>
              Budget: {inq.budget}
            </div>
          )}
        </div>
      )
    },
    {
      header: 'Message Preview',
      render: (inq) => (
        <div
          onClick={() => handleOpenDetail(inq)}
          style={{
            cursor: 'pointer',
            fontSize: '13px',
            color: '#4B465C',
            maxWidth: '320px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
          title="Click to view full message"
        >
          {inq.message}
        </div>
      )
    },
    {
      header: 'Received',
      render: (inq) => (
        <span style={{ fontSize: '12px', color: '#66617A' }}>
          {new Date(inq.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })}
        </span>
      )
    },
    {
      header: 'Status',
      render: (inq) => getStatusBadge(inq.status)
    },
    {
      header: 'Actions',
      align: 'right',
      render: (inq) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
          <button
            type="button"
            className="admin-btn-icon"
            onClick={() => handleOpenDetail(inq)}
            title="View Details & Reply Note"
          >
            <Eye size={15} />
          </button>
          <button
            type="button"
            className="admin-btn-icon danger"
            onClick={() => setDeleteTarget(inq)}
            title="Delete Inquiry"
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
          <h1 className="admin-page-title">Contact Inquiries & Leads</h1>
          <p className="admin-page-subtitle">
            Prospective clients reaching out via public website contact and project request forms.
          </p>
        </div>
      </div>

      {/* Mini Stat Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '20px' }}>
        <div className="admin-card" style={{ padding: '16px 20px' }}>
          <div style={{ fontSize: '12px', color: '#66617A', fontWeight: 500 }}>Total Leads</div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#17152B', marginTop: '4px' }}>
            {stats.total || inquiries.length}
          </div>
        </div>

        <div className="admin-card" style={{ padding: '16px 20px', borderLeft: '4px solid #059669' }}>
          <div style={{ fontSize: '12px', color: '#059669', fontWeight: 600 }}>New / Unread</div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#059669', marginTop: '4px' }}>
            {stats.new || 0}
          </div>
        </div>

        <div className="admin-card" style={{ padding: '16px 20px', borderLeft: '4px solid #F59E0B' }}>
          <div style={{ fontSize: '12px', color: '#D97706', fontWeight: 600 }}>Under Review (Read)</div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#D97706', marginTop: '4px' }}>
            {stats.read || 0}
          </div>
        </div>

        <div className="admin-card" style={{ padding: '16px 20px', borderLeft: '4px solid #10B981' }}>
          <div style={{ fontSize: '12px', color: '#059669', fontWeight: 600 }}>Replied / In Progress</div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#059669', marginTop: '4px' }}>
            {stats.replied || 0}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div
        className="admin-card"
        style={{
          padding: '12px 16px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', gap: '8px' }}>
          {[
            { id: 'all', label: 'All Inquiries' },
            { id: 'new', label: 'New' },
            { id: 'read', label: 'Read' },
            { id: 'replied', label: 'Replied' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: statusFilter === tab.id ? 600 : 500,
                background: statusFilter === tab.id ? '#059669' : 'transparent',
                color: statusFilter === tab.id ? '#FFFFFF' : '#66617A',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ fontSize: '13px', color: '#66617A' }}>
          Showing <strong>{filteredInquiries.length}</strong> inquiries
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={filteredInquiries}
        searchKey="fullName"
        searchPlaceholder="Search leads by client name..."
        emptyTitle="No inquiries found"
        emptyDescription="All new leads and contact form submissions will appear here automatically."
        loading={loading}
      />

      {/* Detail / Action Modal */}
      <Modal
        isOpen={Boolean(selectedInquiry)}
        onClose={() => setSelectedInquiry(null)}
        title={selectedInquiry ? `Inquiry from ${selectedInquiry.fullName}` : 'Inquiry Details'}
        size="md"
      >
        {selectedInquiry && (
          <div>
            <div
              style={{
                background: '#F8F7FC',
                padding: '16px',
                borderRadius: '12px',
                marginBottom: '20px',
                border: '1px solid #EAE1F5'
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#66617A', fontWeight: 600 }}>
                    Client Email
                  </div>
                  <a
                    href={`mailto:${selectedInquiry.email}`}
                    style={{ color: '#059669', fontWeight: 500, fontSize: '14px', textDecoration: 'none' }}
                  >
                    {selectedInquiry.email}
                  </a>
                </div>

                <div>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#66617A', fontWeight: 600 }}>
                    Phone Number
                  </div>
                  <div style={{ color: '#17152B', fontWeight: 500, fontSize: '14px' }}>
                    {selectedInquiry.phone || 'Not provided'}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#66617A', fontWeight: 600 }}>
                    Requested Service
                  </div>
                  <div style={{ color: '#17152B', fontWeight: 600, fontSize: '14px' }}>
                    {selectedInquiry.service || 'Custom Development'}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#66617A', fontWeight: 600 }}>
                    Project Budget
                  </div>
                  <div style={{ color: '#10B981', fontWeight: 600, fontSize: '14px' }}>
                    {selectedInquiry.budget || 'Not specified'}
                  </div>
                </div>
              </div>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Client Message</label>
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #EAE1F5',
                  borderRadius: '10px',
                  padding: '14px 16px',
                  fontSize: '14px',
                  lineHeight: 1.6,
                  color: '#17152B',
                  whiteSpace: 'pre-wrap'
                }}
              >
                {selectedInquiry.message}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px', marginTop: '16px' }}>
              <div className="admin-form-group">
                <label className="admin-form-label">Update Pipeline Status</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[
                    { id: 'new', label: 'New' },
                    { id: 'read', label: 'Read / In Review' },
                    { id: 'replied', label: 'Replied' }
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setDetailStatus(s.id)}
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        borderRadius: '8px',
                        fontSize: '13px',
                        fontWeight: detailStatus === s.id ? 600 : 500,
                        border: detailStatus === s.id ? '2px solid #059669' : '1px solid #EAE1F5',
                        background: detailStatus === s.id ? '#F0E7FF' : '#FFFFFF',
                        color: detailStatus === s.id ? '#059669' : '#66617A',
                        cursor: 'pointer'
                      }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Internal Follow-up / Reply Note</label>
                <textarea
                  className="admin-form-textarea"
                  rows={3}
                  placeholder="Record internal team notes (e.g. Sent quotation on March 10th, Client agreed to discovery session on Zoom...)"
                  value={replyNote}
                  onChange={(e) => setReplyNote(e.target.value)}
                />
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '24px',
                paddingTop: '16px',
                borderTop: '1px solid #EAE1F5'
              }}
            >
              <a
                href={`mailto:${selectedInquiry.email}?subject=Regarding Your Softonexa Project Inquiry`}
                className="admin-btn admin-btn-outline"
                style={{ textDecoration: 'none' }}
              >
                <Mail size={15} />
                Send Email to Client
              </a>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  className="admin-btn admin-btn-outline"
                  onClick={() => setSelectedInquiry(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn-primary"
                  onClick={handleSaveStatus}
                >
                  Save Status & Notes
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Inquiry"
        message={`Are you sure you want to permanently delete the inquiry from "${deleteTarget?.fullName}"?`}
        confirmText="Delete Record"
        confirmVariant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}

