import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Loader } from '../ui/Loader'

export const ProtectedRoute = ({ allowedRoles, children }) => {
  const location = useLocation()
  const { user, isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <Loader label="Checking secure access" fullPage />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (allowedRoles?.length && !allowedRoles.includes(user?.role)) {
    const fallbackPath = user?.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'
    return <Navigate to={fallbackPath} replace />
  }

  return children
}
