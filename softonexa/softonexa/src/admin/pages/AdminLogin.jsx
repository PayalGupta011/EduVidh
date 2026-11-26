import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react'
import { loginAdmin, clearAuthError } from '../../store/slices/authSlice'
import ToastContainer from '../components/ToastContainer'
import { addToast } from '../../store/slices/uiSlice'

export default function AdminLogin({ onLoginSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)

  const dispatch = useDispatch()
  const { loading, error } = useSelector((state) => state.auth)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) {
      dispatch(
        addToast({
          type: 'error',
          title: 'Missing Credentials',
          message: 'Please enter both administrator email and password.'
        })
      )
      return
    }

    const res = await dispatch(loginAdmin({ email, password, rememberMe }))
    if (res.meta.requestStatus === 'fulfilled') {
      dispatch(
        addToast({
          type: 'success',
          title: 'Welcome Back!',
          message: `Signed in successfully as ${res.payload.user.name}.`
        })
      )
      if (onLoginSuccess) onLoginSuccess()
    }
  }

  return (
    <div className="admin-login-page">
      <ToastContainer />

      {/* Ambient background spheres */}
      <div className="admin-login-orb admin-login-orb-1" />
      <div className="admin-login-orb admin-login-orb-2" />

      {/* Main Login Card */}
      <div className="admin-login-card">
        {/* Brand Header */}
        <div className="admin-login-header">
          <div className="admin-login-logo-box">
            S
          </div>

          <h1 className="admin-login-title">
            SOFTONEXA Admin
          </h1>
          <p className="admin-login-subtitle">
            Enter authorized administrator credentials to manage your digital ecosystem.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="admin-login-alert">
            <ShieldCheck size={16} style={{ flexShrink: 0, marginTop: '2px', color: '#EF4444' }} />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="admin-login-form">
          {/* Email Field */}
          <div className="admin-login-field">
            <div className="admin-login-label-row">
              <label className="admin-login-label">Admin Email</label>
            </div>
            <div className="admin-login-input-wrap">
              <span className="admin-login-input-icon">
                <Mail size={16} />
              </span>
              <input
                type="email"
                placeholder="admin@softonexa.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) dispatch(clearAuthError())
                }}
                className="admin-login-input"
                autoComplete="email"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="admin-login-field">
            <div className="admin-login-label-row">
              <label className="admin-login-label">Password</label>
            </div>
            <div className="admin-login-input-wrap">
              <span className="admin-login-input-icon">
                <Lock size={16} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (error) dispatch(clearAuthError())
                }}
                className="admin-login-input"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="admin-login-eye-btn"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="admin-login-meta-row">
            <label className="admin-login-checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="admin-login-checkbox"
              />
              <span>Remember this browser</span>
            </label>
          </div>

          {/* Submit Button (Vibrant, Bold & Guaranteed Visible) */}
          <button
            type="submit"
            disabled={loading}
            className="admin-login-submit-btn"
            style={{
              width: '100%',
              height: '52px',
              marginTop: '10px',
              borderRadius: '14px',
              border: 'none',
              fontSize: '15px',
              fontWeight: 800,
              letterSpacing: '0.01em',
              color: '#FFFFFF',
              backgroundColor: '#059669',
              background: 'linear-gradient(135deg, #059669 0%, #9333EA 50%, #10B981 100%)',
              boxShadow: '0 10px 28px -4px rgba(118, 0, 232, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: loading ? 'not-allowed' : 'pointer',
              outline: 'none',
              visibility: 'visible',
              opacity: loading ? 0.75 : 1
            }}
          >
            {loading ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#FFFFFF' }}>
                <div className="admin-login-spinner" style={{ width: '18px', height: '18px', border: '2.5px solid rgba(255,255,255,0.3)', borderTopColor: '#FFFFFF', borderRadius: '50%' }} />
                <span>Verifying Session...</span>
              </span>
            ) : (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#FFFFFF', fontSize: '15px', fontWeight: 800 }}>
                <span>Access Dashboard</span>
                <ArrowRight size={17} style={{ color: '#FFFFFF' }} />
              </span>
            )}
          </button>
        </form>

        {/* Back to Public Website */}
        <div className="admin-login-back-wrap">
          <button
            type="button"
            onClick={() => {
              window.location.hash = '#home'
            }}
            className="admin-login-back-btn"
          >
            ← Return to Public Website
          </button>
        </div>
      </div>
    </div>
  )
}
