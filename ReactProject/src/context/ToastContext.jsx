import { createContext, useContext, useState } from 'react'

const ToastContext = createContext()

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const showToast = (message, type = 'success') => {
    const id = Date.now()

    const toast = { id, message, type }

    setToasts(prev => [...prev, toast])

    // Auto remove after 3 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }

  return (
    <ToastContext.Provider
      value={{ showToast }}
    >
      {children}

      {/* Toast container */}
      <div className="fixed top-4 right-4 z-[9999] space-y-3">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`min-w-[280px] max-w-sm rounded-2xl px-4 py-3 shadow-2xl border backdrop-blur ${
              toast.type === 'success'
                ? 'bg-green-50/95 border-green-200 text-green-800'
                : toast.type === 'error'
                ? 'bg-red-50/95 border-red-200 text-red-800'
                : 'bg-slate-50/95 border-slate-200 text-slate-800'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium text-sm">
                {toast.message}
              </p>

              <button
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-slate-600"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}