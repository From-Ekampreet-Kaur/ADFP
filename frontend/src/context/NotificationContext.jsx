import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { api } from '../services/api'

const NotificationContext = createContext(null)

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([])
  const [toasts, setToasts] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const loadNotifications = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const result = await api.get('/notifications')
      setNotifications(result.data || result)
    } catch (requestError) {
      setError(requestError.message || 'Unable to load notifications.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const addToast = useCallback((message, variant = 'info') => {
    const toast = { id: crypto.randomUUID(), message, variant }
    setToasts((current) => [...current, toast])
    return toast.id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const markAsRead = useCallback(async (id) => {
    await api.put(`/notifications/${id}/read`)
    setNotifications((current) => current.map((item) => (
      item.id === id ? { ...item, read: true } : item
    )))
  }, [])

  const value = useMemo(() => ({
    notifications,
    toasts,
    isLoading,
    error,
    loadNotifications,
    addToast,
    removeToast,
    markAsRead,
    clearNotificationError: () => setError(''),
  }), [addToast, error, isLoading, loadNotifications, markAsRead, notifications, removeToast, toasts])

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}

export const useNotifications = () => {
  const context = useContext(NotificationContext)

  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider')
  }

  return context
}
