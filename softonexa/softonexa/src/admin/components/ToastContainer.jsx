import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeToast } from '../../store/slices/uiSlice'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'

export default function ToastContainer() {
  const toasts = useSelector((state) => state.ui.toasts)
  const dispatch = useDispatch()

  return (
    <div className="admin-toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onClose={() => dispatch(removeToast(toast.id))}
        />
      ))}
    </div>
  )
}

function ToastItem({ toast, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, toast.duration || 4000)
    return () => clearTimeout(timer)
  }, [toast, onClose])

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-purple-600 flex-shrink-0" />
  }

  return (
    <div className={`admin-toast ${toast.type || 'info'}`}>
      {icons[toast.type] || icons.info}
      <div className="flex-1 min-w-0">
        {toast.title && <div className="text-xs font-bold text-gray-900">{toast.title}</div>}
        <div className="text-xs text-gray-600 mt-0.5 leading-relaxed">{toast.message}</div>
      </div>
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-gray-600 p-1 rounded-md transition-colors"
        aria-label="Close"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}

