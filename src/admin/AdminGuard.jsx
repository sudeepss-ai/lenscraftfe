import { Navigate } from 'react-router-dom'
import { getAdminAuth } from '../api/client'

const AdminGuard = ({ children }) => {
  const auth = getAdminAuth()
  if (!auth?.token || auth.user?.role !== 'admin') {
    return <Navigate to="/admin/login" replace />
  }
  return children
}

export default AdminGuard
