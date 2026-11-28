import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Settings, Save, Globe, Phone, Mail, Share2, Search, RotateCcw, ShieldCheck } from 'lucide-react'
import { fetchSettings, updateSettingsThunk } from '../../store/slices/settingsSlice'
import { addToast } from '../../store/slices/uiSlice'
import ConfirmDialog from '../components/ConfirmDialog'
import { resetAllData } from '../../services/db/localStorageDb'

export default function AdminSettings() {
  const dispatch = useDispatch()
  const { data: settingsData, loading } = useSelector((state) => state.settings)

  const [activeTab, setActiveTab] = useState('general')
  const [formData, setFormData] = useState(null)
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (!settingsData) {
      dispatch(fetchSettings())
    } else {
      setFormData(JSON.parse(JSON.stringify(settingsData)))
    }
  }, [dispatch, settingsData])

  if (!formData) {
    return (
      <div className="admin-page-container">
        <div style={{ padding: '60px', textAlign: 'center', color: '#66617A' }}>
          Loading website settings...
        </div>
      </div>
    )
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setIsSaving(true)
    try {
      await dispatch(updateSettingsThunk(formData))
      dispatch(
        addToast({
          type: 'success',
          title: 'Settings Saved',
          message: 'Website configuration updated successfully.'
        })
      )
    } finally {
      setIsSaving(false)
    }
  }

  const handleResetDemoData = async () => {
    resetAllData()
    dispatch(
      addToast({
        type: 'info',
        title: 'Database Reset',
        message: 'All entities and settings have been restored to initial demo defaults.'
      })
    )
    setIsResetConfirmOpen(false)
    // Reload page to re-seed and refresh all slices
    setTimeout(() => {
      window.location.reload()
    }, 600)
  }

  return (
    <div className="admin-page-container">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Website Settings</h1>
          <p className="admin-page-subtitle">
            Configure global company details, official contact channels, social handles, and SEO meta.
          </p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          onClick={handleSave}
          disabled={isSaving}
        >
          <Save size={16} />
          {isSaving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          borderBottom: '1px solid #EAE1F5',
          marginBottom: '24px',
          paddingBottom: '2px'
        }}
      >
        {[
          { id: 'general', label: 'General & Profile', icon: Globe },
          { id: 'contact', label: 'Contact Channels', icon: Phone },
          { id: 'socials', label: 'Social Handles', icon: Share2 },
          { id: 'seo', label: 'SEO & Search Meta', icon: Search },
          { id: 'system', label: 'System & Storage', icon: ShieldCheck }
        ].map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '8px 8px 0 0',
                fontSize: '13px',
                fontWeight: 600,
                color: isActive ? '#7600E8' : '#66617A',
                background: isActive ? '#FFFFFF' : 'transparent',
                border: 'none',
                borderBottom: isActive ? '2px solid #7600E8' : '2px solid transparent',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          )
        })}
      </div>

      <form onSubmit={handleSave}>
        {/* Tab 1: General */}
        {activeTab === 'general' && (
          <div className="admin-card" style={{ padding: '28px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#17152B', marginBottom: '20px' }}>
              Company Identity
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="admin-form-group">
                <label className="admin-form-label">Official Registered Name</label>
                <input
                  type="text"
                  className="admin-form-input"
                  value={formData.companyName || ''}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Brand Tagline</label>
                <input
                  type="text"
                  className="admin-form-input"
                  value={formData.tagline || ''}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                />
              </div>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Headquarters / Physical Address</label>
              <input
                type="text"
                className="admin-form-input"
                value={formData.officeAddress || ''}
                onChange={(e) => setFormData({ ...formData, officeAddress: e.target.value })}
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Standard Business Operating Hours</label>
              <input
                type="text"
                className="admin-form-input"
                value={formData.businessHours || ''}
                onChange={(e) => setFormData({ ...formData, businessHours: e.target.value })}
              />
            </div>
          </div>
        )}

        {/* Tab 2: Contact Channels */}
        {activeTab === 'contact' && (
          <div className="admin-card" style={{ padding: '28px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#17152B', marginBottom: '20px' }}>
              Official Communication Channels
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="admin-form-group">
                <label className="admin-form-label">Inquiry / Sales Email</label>
                <input
                  type="email"
                  className="admin-form-input"
                  value={formData.inquiryEmail || ''}
                  onChange={(e) => setFormData({ ...formData, inquiryEmail: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Technical Support Email</label>
                <input
                  type="email"
                  className="admin-form-input"
                  value={formData.supportEmail || ''}
                  onChange={(e) => setFormData({ ...formData, supportEmail: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="admin-form-group">
                <label className="admin-form-label">Direct Phone Line</label>
                <input
                  type="text"
                  className="admin-form-input"
                  value={formData.phone || ''}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">WhatsApp Business Number</label>
                <input
                  type="text"
                  className="admin-form-input"
                  value={formData.whatsapp || ''}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Social Handles */}
        {activeTab === 'socials' && (
          <div className="admin-card" style={{ padding: '28px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#17152B', marginBottom: '20px' }}>
              Social & Developer Profiles
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="admin-form-group">
                <label className="admin-form-label">LinkedIn Company Page</label>
                <input
                  type="url"
                  className="admin-form-input"
                  value={formData.socials?.linkedin || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      socials: { ...formData.socials, linkedin: e.target.value }
                    })
                  }
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Twitter / X Profile</label>
                <input
                  type="url"
                  className="admin-form-input"
                  value={formData.socials?.twitter || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      socials: { ...formData.socials, twitter: e.target.value }
                    })
                  }
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="admin-form-group">
                <label className="admin-form-label">GitHub Organization</label>
                <input
                  type="url"
                  className="admin-form-input"
                  value={formData.socials?.github || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      socials: { ...formData.socials, github: e.target.value }
                    })
                  }
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Instagram Handle / Page</label>
                <input
                  type="url"
                  className="admin-form-input"
                  value={formData.socials?.instagram || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      socials: { ...formData.socials, instagram: e.target.value }
                    })
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: SEO */}
        {activeTab === 'seo' && (
          <div className="admin-card" style={{ padding: '28px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#17152B', marginBottom: '20px' }}>
              Global Search Engine Optimization (SEO)
            </h3>

            <div className="admin-form-group">
              <label className="admin-form-label">Default Meta Title</label>
              <input
                type="text"
                className="admin-form-input"
                value={formData.seo?.metaTitle || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    seo: { ...formData.seo, metaTitle: e.target.value }
                  })
                }
              />
              <span style={{ fontSize: '12px', color: '#66617A', marginTop: '4px', display: 'block' }}>
                Recommended length: 50–60 characters. Current: {formData.seo?.metaTitle?.length || 0}
              </span>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Default Meta Description</label>
              <textarea
                className="admin-form-textarea"
                rows={3}
                value={formData.seo?.metaDescription || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    seo: { ...formData.seo, metaDescription: e.target.value }
                  })
                }
              />
              <span style={{ fontSize: '12px', color: '#66617A', marginTop: '4px', display: 'block' }}>
                Recommended length: 140–160 characters. Current: {formData.seo?.metaDescription?.length || 0}
              </span>
            </div>
          </div>
        )}

        {/* Tab 5: System & Storage */}
        {activeTab === 'system' && (
          <div className="admin-card" style={{ padding: '28px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#17152B', marginBottom: '8px' }}>
              Data Layer & Local Persistence
            </h3>
            <p style={{ fontSize: '13px', color: '#66617A', marginBottom: '24px' }}>
              The admin panel currently operates in full frontend persistence mode via isolated <strong>localStorage</strong> and binary <strong>IndexedDB</strong> object storage. In Phase 2, this abstraction layer can be seamlessly attached to Node.js & MongoDB APIs.
            </p>

            <div
              style={{
                border: '1px solid #FECACA',
                background: '#FEF2F2',
                borderRadius: '12px',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px'
              }}
            >
              <div>
                <div style={{ fontWeight: 600, color: '#991B1B', fontSize: '14px' }}>
                  Reset All Data to Factory Defaults
                </div>
                <div style={{ fontSize: '12px', color: '#B91C1C', marginTop: '4px' }}>
                  This will purge custom edits and restore the initial verified Softonexa demo dataset.
                </div>
              </div>

              <button
                type="button"
                className="admin-btn"
                style={{ background: '#DC2626', color: '#FFFFFF', border: 'none' }}
                onClick={() => setIsResetConfirmOpen(true)}
              >
                <RotateCcw size={15} />
                Reset All Demo Data
              </button>
            </div>
          </div>
        )}

        <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button
            type="submit"
            className="admin-btn admin-btn-primary"
            disabled={isSaving}
          >
            <Save size={16} />
            {isSaving ? 'Saving Changes...' : 'Save Website Settings'}
          </button>
        </div>
      </form>

      {/* Reset Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isResetConfirmOpen}
        title="Reset Entire Database?"
        message="This will reset all Services, Projects, Team members, Testimonials, Inquiries, Home Content, and Settings to initial demo data. This action cannot be undone."
        confirmText="Yes, Reset Everything"
        confirmVariant="danger"
        onConfirm={handleResetDemoData}
        onCancel={() => setIsResetConfirmOpen(false)}
      />
    </div>
  )
}

