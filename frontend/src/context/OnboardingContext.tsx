import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react'

interface OnboardingData {
  fullName: string
  income: number | string
  incomePeriod: string
  savingsGoal: number
  savingsAggressiveness: string
  bufferPreference: string
  csvFile?: File | null
  csvData?: any[]
}

interface OnboardingContextType {
  onboardingData: OnboardingData
  setOnboardingData: (data: Partial<OnboardingData>) => void
  completeOnboarding: () => void
  isOnboardingComplete: boolean
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined)

export const OnboardingProvider = ({ children }: { children: ReactNode }) => {
  const [onboardingData, setOnboardingDataState] = useState<OnboardingData>({
    fullName: '',
    income: 0,
    incomePeriod: 'monthly',
    savingsGoal: 30,
    savingsAggressiveness: 'balanced',
    bufferPreference: 'medium',
  })

  const [isOnboardingComplete, setIsOnboardingComplete] = useState(() => {
    return !!localStorage.getItem('onboarding_completed')
  })

  // Load onboarding data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('onboarding_data')
    if (savedData) {
      try {
        const data = JSON.parse(savedData)
        setOnboardingDataState((prev) => ({ ...prev, ...data }))
      } catch (e) {
        console.error('Failed to load onboarding data:', e)
      }
    }

    // Load CSV data from localStorage if it exists
    const csvData = localStorage.getItem('onboarding_csv')
    if (csvData) {
      try {
        const parsedCsvData = JSON.parse(csvData)
        setOnboardingDataState((prev) => ({ ...prev, csvData: parsedCsvData }))
      } catch (e) {
        console.error('Failed to load CSV data:', e)
      }
    }
  }, [])

  // Watch for changes to onboarding_completed in localStorage (logout case)
  useEffect(() => {
    const handleStorageChange = () => {
      const isComplete = !!localStorage.getItem('onboarding_completed')
      setIsOnboardingComplete(isComplete)
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const setOnboardingData = (data: Partial<OnboardingData>) => {
    setOnboardingDataState((prev) => ({ ...prev, ...data }))
  }

  const completeOnboarding = () => {
    localStorage.setItem(
      'onboarding_data',
      JSON.stringify({
        fullName: onboardingData.fullName,
        income: typeof onboardingData.income === 'string' 
          ? parseFloat(onboardingData.income) 
          : onboardingData.income,
        incomePeriod: onboardingData.incomePeriod,
        savingsGoal: onboardingData.savingsGoal,
        savingsAggressiveness: onboardingData.savingsAggressiveness,
        bufferPreference: onboardingData.bufferPreference,
        csvFileName: onboardingData.csvFile?.name,
      }),
    )

    // Save CSV data to localStorage
    if (onboardingData.csvData && onboardingData.csvData.length > 0) {
      localStorage.setItem('onboarding_csv', JSON.stringify(onboardingData.csvData))
    }

    localStorage.setItem('onboarding_completed', 'true')
    setIsOnboardingComplete(true)
  }

  return (
    <OnboardingContext.Provider
      value={{
        onboardingData,
        setOnboardingData,
        completeOnboarding,
        isOnboardingComplete,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  )
}

export const useOnboarding = () => {
  const context = useContext(OnboardingContext)
  if (!context) {
    throw new Error('useOnboarding must be used within OnboardingProvider')
  }
  return context
}
