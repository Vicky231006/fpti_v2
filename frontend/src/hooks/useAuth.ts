import { useState, useCallback, useEffect } from 'react'
import { authAPI } from '@api/client'

interface AuthContextType {
  isAuthenticated: boolean
  user: any | null
  isLoading: boolean
  login: (username: string, password: string) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => void
}

export const useAuth = (): AuthContextType => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
  const [user, setUser] = useState<any | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  // Check if user is authenticated on mount
  const checkAuth = useCallback(async () => {
    try {
      const token = localStorage.getItem('access_token')
      const userData = localStorage.getItem('user')
      
      if (token && userData) {
        // User has stored auth data
        setIsAuthenticated(true)
        setUser(JSON.parse(userData))
      } else {
        // No stored auth data
        setIsAuthenticated(false)
        setUser(null)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      setIsAuthenticated(false)
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      localStorage.removeItem('user')
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Run initial auth check on mount
  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  const login = useCallback(async (username: string, password: string) => {
    try {
      const response = await authAPI.login({ username, password })

      localStorage.setItem('access_token', response.data.access_token)
      localStorage.setItem('refresh_token', response.data.refresh_token)
      localStorage.setItem(
        'user',
        JSON.stringify({ id: response.data.user_id, username: response.data.username }),
      )

      setIsAuthenticated(true)
      setUser({ id: response.data.user_id, username: response.data.username })
      
      // Don't navigate here - let App.tsx routing handle it based on state
    } catch (error) {
      throw error
    }
  }, [])

  const register = useCallback(async (data: any) => {
    try {
      const response = await authAPI.register(data)

      localStorage.setItem('access_token', response.data.access_token)
      localStorage.setItem('refresh_token', response.data.refresh_token)
      localStorage.setItem(
        'user',
        JSON.stringify({ id: response.data.user_id, username: response.data.username }),
      )

      setIsAuthenticated(true)
      setUser({ id: response.data.user_id, username: response.data.username })
      
      // Clear any existing onboarding data since this is a new user
      localStorage.removeItem('onboarding_completed')
      localStorage.removeItem('onboarding_data')
      
      // Don't navigate here - let App.tsx routing handle it based on state
    } catch (error) {
      throw error
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
    localStorage.removeItem('onboarding_completed')
    localStorage.removeItem('onboarding_data')
    
    setIsAuthenticated(false)
    setUser(null)
    
    // Don't navigate here - let App.tsx routing handle it based on state
  }, [])

  return {
    isAuthenticated,
    user,
    isLoading,
    login,
    register,
    logout,
  }
}
