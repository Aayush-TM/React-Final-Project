import { Navigate } from 'react-router-dom'

export default function AgeGateRoute({ children }) {
  const isVerified = localStorage.getItem('isAgeVerified') === 'true'

  // Allow access to /verify itself
  if (window.location.pathname === '/verify') {
    return children
  }

  // Block all other routes
  if (!isVerified) {
    return <Navigate to="/verify" replace />
  }

  return children
}
