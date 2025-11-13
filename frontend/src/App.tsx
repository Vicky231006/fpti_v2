import React, { useEffect, useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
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
  const navigate = useNavigate()

  // Dynamically track onboarding completion
  const [isOnboardingComplete, setIsOnboardingComplete] = useState(
    !!localStorage.getItem('onboarding_completed')
  )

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

  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.removeItem('onboarding_completed')
      localStorage.removeItem('onboarding_data')
      localStorage.removeItem('onboarding_csv')
      setIsOnboardingComplete(false)
    }
    setRouteKey((prev) => prev + 1)
  }, [isAuthenticated])

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'onboarding_completed') {
        setIsOnboardingComplete(!!e.newValue)
        setRouteKey((prev) => prev + 1)
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  useEffect(() => {
    if (isAuthenticated && isOnboardingComplete) {
      navigate('/dashboard', { replace: true })
    }
  }, [isAuthenticated, isOnboardingComplete, navigate])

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
