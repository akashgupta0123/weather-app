import React from 'react'

/**
 * Card Component
 * Reusable card container
 */
const Card = ({ children, className = '', hoverable = false, ...props }) => {
  return (
    <div
      className={`card ${hoverable ? 'hover:shadow-xl hover:-translate-y-1' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card