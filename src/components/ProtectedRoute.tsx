import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'


function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth()
  if (loading) {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="text-slate-600">Loading your account...</p>
    </div>
  )
}

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute