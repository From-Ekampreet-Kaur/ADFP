import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { authApi } from '../services/authApi'

const AuthContext = createContext(null)

const readStoredSession = () => {
  try {
    const token = localStorage.getItem('campusflow_token')
    const user = JSON.parse(localStorage.getItem('campusflow_user') || 'null')
    return { token, user }
  } catch {
    return { token: null, user: null }
  }
}

const persistSession = ({ token, user }) => {
  if (token) {
    localStorage.setItem('campusflow_token', token)
  }

  if (user) {
    localStorage.setItem('campusflow_user', JSON.stringify(user))
  }
}

const clearStoredSession = () => {
  localStorage.removeItem('campusflow_token')
  localStorage.removeItem('campusflow_user')
}

export const AuthProvider = ({ children }) => {
  const initialSession = readStoredSession()
  const [user, setUser] = useState(initialSession.user)
  const [isLoading, setIsLoading] = useState(Boolean(initialSession.token))
  const [authError, setAuthError] = useState('')

  const loadCurrentUser = useCallback(async () => {
    if (!readStoredSession().token) {
      setIsLoading(false)
      return
    }

    try {
      const result = await authApi.me()
      const currentUser = result.data?.user || result.user || result.data
      setUser(currentUser)
      persistSession({ token: readStoredSession().token, user: currentUser })
    } catch {
      clearStoredSession()
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadCurrentUser()
  }, [loadCurrentUser])

  const authenticate = async (request) => {
    setAuthError('')
    setIsLoading(true)

    try {
      const result = await request()
      const token = result.data?.token || result.token
      const nextUser = result.data?.user || result.user
      persistSession({ token, user: nextUser })
      setUser(nextUser)
      return nextUser
    } catch (error) {
      setAuthError(error.message || 'Authentication failed. Please check your details and try again.')
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } catch {
      // Local logout must still complete if the API is unavailable.
    } finally {
      clearStoredSession()
      setUser(null)
    }
  }

  const updateAuthUser = useCallback((nextUser) => {
    setUser(nextUser)
    persistSession({ token: readStoredSession().token, user: nextUser })
  }, [])

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    authError,
    login: (values) => authenticate(() => authApi.login(values)),
    register: (values) => authenticate(() => authApi.register(values)),
    logout,
    loadCurrentUser,
    updateAuthUser,
    clearAuthError: () => setAuthError(''),
  }), [authError, isLoading, loadCurrentUser, updateAuthUser, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}
