import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Save, Sparkles, RotateCcw, Eye } from 'lucide-react'
import { updateHomeContentThunk } from '../../store/slices/contentSlice'
import { addToast } from '../../store/slices/uiSlice'
import { INITIAL_HOME_CONTENT } from '../../services/db/initialData'

export default function AdminHomeContent() {
  const dispatch = useDispatch()
  const content = useSelector((state) => state.content.home)

  const [form, setForm] = useState(INITIAL_HOME_CONTENT)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (content) {
      setForm(content)
    }
  }, [content])

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleStatChange = (index, field, value) => {
    setForm((prev) => {
      const stats = [...prev.stats]
      stats[index] = { ...stats[index], [field]: value }
      return { ...prev, stats }
    })
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setIsSaving(true)
    await dispatch(updateHomeContentThunk(form))
    setIsSaving(false)
    dispatch(
      addToast({
        type: 'success',
        title: 'Home Hero Updated',
        message: 'Changes are now live on the public website homepage.'
      })
    )
  }

  const handleReset = () => {
    if (window.confirm('Reset homepage hero copy to default values?')) {
      setForm(INITIAL_HOME_CONTENT)
      dispatch(updateHomeContentThunk(INITIAL_HOME_CONTENT))
      dispatch(
        addToast({
          type: 'info',
          title: 'Reset Completed',
          message: 'Default hero content restored.'
        })
      )
    }
  }

  return (
    <div>
      {/* Header with Save actions */}
      <div className="admin-page-header">
        <div className="admin-heading-group">
          <h1>Homepage Hero Content</h1>
          <p>
            Update typography, highlight gradient terms, and floating statistics on the public homepage.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            onClick={handleReset}
            className="admin-btn admin-btn-secondary"
          >
            <RotateCcw size={14} /> Reset Default
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="admin-btn admin-btn-primary"
          >
            <Save size={15} />
            {isSaving ? 'Saving Changes...' : 'Save & Publish Live'}
          </button>
        </div>
      </div>

      <div className="admin-content-grid">
        {/* Left (2 cols): Form Inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Hero Headings Card */}
          <div className="admin-card" style={{ marginBottom: 0 }}>
            <h3 className="admin-card-title" style={{ marginBottom: '20px' }}>
              <Sparkles size={17} style={{ color: '#7600E8' }} />
              <span>Hero Headline & Badges</span>
            </h3>

            <div className="admin-form-group">
              <label className="admin-label">Pill Badge Text</label>
              <input
                type="text"
                value={form.badgeText || ''}
                onChange={(e) => handleChange('badgeText', e.target.value)}
                className="admin-input"
                placeholder="Next-Gen Software Engineering"
              />
            </div>

            <div className="admin-form-row">
              <div className="admin-form-group">
                <label className="admin-label">Heading Line 1 (Prefix)</label>
                <input
                  type="text"
                  value={form.headingLine1 || ''}
                  onChange={(e) => handleChange('headingLine1', e.target.value)}
                  className="admin-input"
                  placeholder="Engineering Next-Gen"
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-label">Gradient Highlight Word</label>
                <input
                  type="text"
                  value={form.headingHighlight || ''}
                  onChange={(e) => handleChange('headingHighlight', e.target.value)}
                  className="admin-input"
                  style={{ color: '#7600E8', fontWeight: 750 }}
                  placeholder="Software"
                />
              </div>
            </div>

            <div className="admin-form-group">
              <label className="admin-label">Heading Line 2 (Suffix)</label>
              <input
                type="text"
                value={form.headingLine2 || ''}
                onChange={(e) => handleChange('headingLine2', e.target.value)}
                className="admin-input"
                placeholder="That Scales Your Vision."
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-label">Hero Paragraph / Subtitle</label>
              <textarea
                value={form.subheading || ''}
                onChange={(e) => handleChange('subheading', e.target.value)}
                className="admin-textarea"
                rows={4}
                placeholder="Description of Softonexa's core value proposition..."
              />
            </div>
          </div>

          {/* CTA Buttons & Stats Card */}
          <div className="admin-card" style={{ marginBottom: 0 }}>
            <h3 className="admin-card-title" style={{ marginBottom: '20px' }}>
              Hero Call To Action & Metrics
            </h3>

            <div className="admin-form-row" style={{ marginBottom: '10px' }}>
              <div className="admin-form-group">
                <label className="admin-label">Primary CTA Button</label>
                <input
                  type="text"
                  value={form.ctaPrimaryText || ''}
                  onChange={(e) => handleChange('ctaPrimaryText', e.target.value)}
                  className="admin-input"
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-label">Secondary CTA Button</label>
                <input
                  type="text"
                  value={form.ctaSecondaryText || ''}
                  onChange={(e) => handleChange('ctaSecondaryText', e.target.value)}
                  className="admin-input"
                />
              </div>
            </div>

            <div style={{ borderTop: '1px solid #F3EDF9', paddingTop: '18px', marginTop: '6px' }}>
              <label className="admin-label" style={{ marginBottom: '12px' }}>
                3 Floating Stat Badges (Shown below CTA on Home Hero)
              </label>

              <div className="admin-stat-edit-grid">
                {form.stats?.map((stat, idx) => (
                  <div key={stat.id || idx} className="admin-stat-edit-card">
                    <span className="admin-stat-tag">Stat #{idx + 1}</span>
                    <input
                      type="text"
                      value={stat.number}
                      onChange={(e) => handleStatChange(idx, 'number', e.target.value)}
                      className="admin-input"
                      style={{ fontWeight: 800, fontSize: '15px' }}
                      placeholder="e.g. 99.4%"
                    />
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                      className="admin-input"
                      style={{ fontSize: '12.5px', color: '#5B5573' }}
                      placeholder="e.g. On-Time Sprint SLA"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right (1 col): Live Interactive Preview */}
        <div className="admin-preview-card">
          <div className="admin-preview-badge-pill">
            <Eye size={13} />
            <span>Live Public Preview Card</span>
          </div>

          {/* Simulated Hero Preview Frame */}
          <div className="admin-preview-frame">
            {/* Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                borderRadius: '9999px',
                background: '#FFFFFF',
                color: '#7600E8',
                fontSize: '11px',
                fontWeight: 700,
                border: '1px solid #E9D5FF',
                boxShadow: '0 1px 4px rgba(118, 0, 232, 0.08)',
                marginBottom: '12px'
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#7600E8' }} />
              <span>{form.badgeText || 'Badge'}</span>
            </div>

            {/* Headings */}
            <h2 className="admin-preview-title">
              {form.headingLine1}{' '}
              <span className="admin-preview-highlight">
                {form.headingHighlight}
              </span>{' '}
              {form.headingLine2}
            </h2>

            {/* Subheading */}
            <p className="admin-preview-desc">
              {form.subheading}
            </p>

            {/* CTA Buttons */}
            <div className="admin-preview-cta-row">
              <div className="admin-preview-cta-primary">
                {form.ctaPrimaryText}
              </div>
              <div className="admin-preview-cta-secondary">
                {form.ctaSecondaryText}
              </div>
            </div>

            {/* Stats Preview */}
            <div className="admin-preview-stats-row">
              {form.stats?.map((stat, i) => (
                <div key={i}>
                  <div className="admin-preview-stat-number">{stat.number}</div>
                  <div className="admin-preview-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '20px', paddingTop: '14px', borderTop: '1px solid #F3EDF9', fontSize: '12px', color: '#8C86A2' }}>
            <strong style={{ color: '#17152B' }}>Note:</strong> Saving updates changes in real time across the public website.
          </div>
        </div>
      </div>
    </div>
  )
}
