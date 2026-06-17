import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { getUser } from '../lib/auth'

const ProtectedRoute = ({ children, allowedRoles }) => {
  const user = getUser()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // If user is logged in but doesn't have permission, redirect to dashboard
    // with an alert (optional, but handled by the component logic usually)
    // For now, just redirect to dashboard
    return <Navigate to="/dashboard" replace />
  }

  return children
}

export default ProtectedRoute
