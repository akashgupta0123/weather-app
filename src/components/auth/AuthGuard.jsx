import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

/**
 * AuthGuard Component
 * Redirects authenticated users away from auth pages
 */
const AuthGuard = ({ children }) => {
  const { currentUser } = useAuth()

  if (currentUser) {
    return <Navigate to="/dashboard" />
  }

  return children
}

export default AuthGuard