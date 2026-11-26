import React, { useState, useRef } from 'react'
import { UploadCloud, Trash2, RefreshCw } from 'lucide-react'

export default function ImageUpload({
  label = 'Upload Image',
  value,
  onChange,
  onRemove,
  aspectRatio = 'video', // 'video' | 'square' | 'avatar'
  helpText = 'PNG, JPG, WebP up to 5MB'
}) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const handleFile = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPG, WebP).')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const dataUrl = e.target.result
      onChange(dataUrl)
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  return (
    <div className="admin-form-group">
      {label && <label className="admin-form-label">{label}</label>}

      {value ? (
        <div
          style={{
            border: '1px solid #ECE7F5',
            borderRadius: '14px',
            overflow: 'hidden',
            background: '#F0FDF4',
            padding: '12px'
          }}
        >
          <div
            className="admin-image-preview-wrap"
            style={{
              height: aspectRatio === 'square' ? '160px' : aspectRatio === 'avatar' ? '110px' : '180px',
              width: aspectRatio === 'avatar' ? '110px' : '100%',
              margin: aspectRatio === 'avatar' ? '0 auto' : '0',
              borderRadius: aspectRatio === 'avatar' ? '50%' : '10px'
            }}
          >
            <img
              src={value}
              alt="Preview"
              className="admin-image-preview-img"
              style={{ borderRadius: aspectRatio === 'avatar' ? '50%' : '10px' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '10px' }}>
            <button
              type="button"
              className="admin-btn admin-btn-outline"
              style={{ fontSize: '12px', padding: '6px 14px' }}
              onClick={() => fileInputRef.current?.click()}
            >
              <RefreshCw size={13} /> Replace
            </button>
            <button
              type="button"
              className="admin-btn"
              style={{ background: '#FEF2F2', color: '#EF4444', border: '1px solid #FECACA', fontSize: '12px', padding: '6px 14px' }}
              onClick={() => {
                if (onRemove) onRemove()
                else onChange('')
              }}
            >
              <Trash2 size={13} /> Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          className="admin-image-upload-zone"
          style={{ borderColor: isDragging ? '#059669' : '#A7F3D0', background: isDragging ? '#ECFDF5' : '#F0FDF4' }}
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '14px',
              background: '#F0FDF4',
              color: '#059669',
              border: '1px solid #D1FAE5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 10px auto'
            }}
          >
            <UploadCloud size={22} />
          </div>
          <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#17152B' }}>
            Click to upload or drag and drop
          </div>
          <div style={{ fontSize: '12px', color: '#8C86A2', marginTop: '4px' }}>{helpText}</div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0])
          }
        }}
        style={{ display: 'none' }}
      />
    </div>
  )
}
