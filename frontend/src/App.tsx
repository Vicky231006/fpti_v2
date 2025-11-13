import React, { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'sonner'
import OnboardingSurveyPage from '@pages/OnboardingSurveyPage'
import DashboardPage from '@pages/DashboardPage'
import LoginPage from '@pages/LoginPage'
import RegisterPage from '@pages/RegisterPage'
import { useAuth } from '@hooks/useAuth'

function App() {
  const { isAuthenticated, isLoading } = useAuth()
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')
  const [routeKey, setRouteKey] = useState(0)
  // Re-read onboarding state on every render to ensure it's fresh
  const isOnboardingComplete = !!localStorage.getItem('onboarding_completed')

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark'
    if (savedTheme) {
      setTheme(savedTheme)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  // Reset onboarding state when user logs out AND force route re-evaluation
  useEffect(() => {
    if (!isAuthenticated) {
      // User logged out - clear onboarding state
      localStorage.removeItem('onboarding_completed')
      localStorage.removeItem('onboarding_data')
      localStorage.removeItem('onboarding_csv')
    }
    // Force Routes component to re-evaluate by changing key
    setRouteKey((prev) => prev + 1)
  }, [isAuthenticated])

  // Listen for changes to onboarding_completed in localStorage
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'onboarding_completed' || e.key === 'onboarding_data') {
        // Force re-render by updating route key
        setRouteKey((prev) => prev + 1)
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <div className="animate-spin-slow">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full"></div>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark bg-black text-white' : 'bg-white text-black'}`}>
      <Routes key={routeKey}>
        {!isAuthenticated ? (
          // Not authenticated - show login/register/onboarding
          <>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/*" element={<Navigate to="/register" replace />} />
          </>
        ) : isOnboardingComplete ? (
          // Authenticated AND onboarding complete - show dashboard
          <>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/onboarding" element={<Navigate to="/dashboard" replace />} />
            <Route path="/*" element={<Navigate to="/dashboard" replace />} />
          </>
        ) : (
          // Authenticated BUT onboarding NOT complete - show survey
          <>
            <Route path="/onboarding" element={<OnboardingSurveyPage />} />
            <Route path="/*" element={<Navigate to="/onboarding" replace />} />
          </>
        )}
      </Routes>
      <Toaster position="top-right" />
    </div>
  )
}

export default App
