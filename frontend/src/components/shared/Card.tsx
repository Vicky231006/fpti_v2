import React from 'react'

export default function Card({ 
  children, 
  className = '', 
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`glass rounded-lg p-6 ${className}`}>
      {children}
    </div>
  )
}
