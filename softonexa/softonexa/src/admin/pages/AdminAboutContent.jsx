import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Save, Info, RotateCcw, Target, Eye, Diamond, BookOpen } from 'lucide-react'
import { updateAboutContentThunk } from '../../store/slices/contentSlice'
import { addToast } from '../../store/slices/uiSlice'
import { INITIAL_ABOUT_CONTENT } from '../../services/db/initialData'

export default function AdminAboutContent() {
  const dispatch = useDispatch()
  const content = useSelector((state) => state.content.about)

  const [form, setForm] = useState(INITIAL_ABOUT_CONTENT)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (content) {
      setForm(content)
    }
  }, [content])

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setIsSaving(true)
    await dispatch(updateAboutContentThunk(form))
    setIsSaving(false)
    dispatch(
      addToast({
        type: 'success',
        title: 'About Content Updated',
        message: 'Changes are now live on the public About page.'
      })
    )
  }

  const handleReset = () => {
    if (window.confirm('Reset About page copy to default values?')) {
      setForm(INITIAL_ABOUT_CONTENT)
      dispatch(updateAboutContentThunk(INITIAL_ABOUT_CONTENT))
      dispatch(
        addToast({
          type: 'info',
          title: 'Reset Completed',
          message: 'Default About page content restored.'
        })
      )
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="admin-page-header">
        <div className="admin-heading-group">
          <h1>About Page Content</h1>
          <p>
            Manage the brand introduction, mission, vision, core values, and company journey copy.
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
        {/* Left Column (2 cols): Form Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Hero Section Copy */}
          <div className="admin-card" style={{ marginBottom: 0 }}>
            <h3 className="admin-card-title" style={{ marginBottom: '20px' }}>
              <Info size={17} style={{ color: '#059669' }} />
              <span>About Hero Section</span>
            </h3>

            <div className="admin-form-group">
              <label className="admin-label">Pill Badge Text</label>
              <input
                type="text"
                value={form.badgeText || ''}
                onChange={(e) => handleChange('badgeText', e.target.value)}
                className="admin-input"
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-label">Main Heading</label>
              <input
                type="text"
                value={form.heading || ''}
                onChange={(e) => handleChange('heading', e.target.value)}
                className="admin-input"
                style={{ fontWeight: 750 }}
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-label">Subheading / Introduction</label>
              <textarea
                value={form.subheading || ''}
                onChange={(e) => handleChange('subheading', e.target.value)}
                className="admin-textarea"
                rows={3}
              />
            </div>
          </div>

          {/* Three Pillars (Mission, Vision, Values) */}
          <div className="admin-card" style={{ marginBottom: 0 }}>
            <h3 className="admin-card-title" style={{ marginBottom: '20px' }}>
              Core Foundations (3 Hero Pillars)
            </h3>

            <div className="admin-form-group">
              <label className="admin-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Target size={14} style={{ color: '#059669' }} />
                <span>Our Mission</span>
              </label>
              <textarea
                value={form.mission || ''}
                onChange={(e) => handleChange('mission', e.target.value)}
                className="admin-textarea"
                rows={2}
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Eye size={14} style={{ color: '#059669' }} />
                <span>Our Vision</span>
              </label>
              <textarea
                value={form.vision || ''}
                onChange={(e) => handleChange('vision', e.target.value)}
                className="admin-textarea"
                rows={2}
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Diamond size={14} style={{ color: '#059669' }} />
                <span>Our Core Values</span>
              </label>
              <input
                type="text"
                value={form.values || ''}
                onChange={(e) => handleChange('values', e.target.value)}
                className="admin-input"
              />
            </div>
          </div>

          {/* Company Story & Evolution */}
          <div className="admin-card" style={{ marginBottom: 0 }}>
            <h3 className="admin-card-title" style={{ marginBottom: '20px' }}>
              <BookOpen size={17} style={{ color: '#059669' }} />
              <span>Softonexa Evolution Story</span>
            </h3>

            <div className="admin-form-group">
              <label className="admin-label">Story Headline</label>
              <input
                type="text"
                value={form.storyHeading || ''}
                onChange={(e) => handleChange('storyHeading', e.target.value)}
                className="admin-input"
                style={{ fontWeight: 700 }}
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-label">Story Narrative Paragraph</label>
              <textarea
                value={form.storyParagraph || ''}
                onChange={(e) => handleChange('storyParagraph', e.target.value)}
                className="admin-textarea"
                rows={5}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Live Preview Card */}
        <div className="admin-preview-card">
          <div className="admin-preview-badge-pill">
            <Eye size={13} />
            <span>Live Public About Preview</span>
          </div>

          <div className="admin-preview-frame">
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                borderRadius: '9999px',
                background: '#FFFFFF',
                color: '#059669',
                fontSize: '11px',
                fontWeight: 700,
                border: '1px solid #D1FAE5',
                marginBottom: '12px'
              }}
            >
              <span>{form.badgeText || '● About Us'}</span>
            </div>

            <h2 className="admin-preview-title">
              {form.heading}
            </h2>

            <p className="admin-preview-desc">
              {form.subheading}
            </p>

            <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid #E2D9F3', paddingTop: '14px' }}>
              <div style={{ background: '#FFFFFF', padding: '10px 12px', borderRadius: '10px', border: '1px solid #ECE7F5' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#059669', textTransform: 'uppercase' }}>Mission:</span>
                <p style={{ fontSize: '11.5px', color: '#5B5573', marginTop: '2px' }}>{form.mission}</p>
              </div>

              <div style={{ background: '#FFFFFF', padding: '10px 12px', borderRadius: '10px', border: '1px solid #ECE7F5' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#059669', textTransform: 'uppercase' }}>Vision:</span>
                <p style={{ fontSize: '11.5px', color: '#5B5573', marginTop: '2px' }}>{form.vision}</p>
              </div>

              <div style={{ background: '#FFFFFF', padding: '10px 12px', borderRadius: '10px', border: '1px solid #ECE7F5' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#059669', textTransform: 'uppercase' }}>Values:</span>
                <p style={{ fontSize: '11.5px', color: '#5B5573', marginTop: '2px' }}>{form.values}</p>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '20px', paddingTop: '14px', borderTop: '1px solid #F3EDF9', fontSize: '12px', color: '#8C86A2' }}>
            <strong style={{ color: '#17152B' }}>Sync Status:</strong> Changes update the About page instantly upon saving.
          </div>
        </div>
      </div>
    </div>
  )
}
