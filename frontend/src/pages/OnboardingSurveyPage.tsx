import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useOnboarding } from '@context/OnboardingContext'

export default function OnboardingSurveyPage() {
  const navigate = useNavigate()
  const { onboardingData, setOnboardingData, completeOnboarding } = useOnboarding()
  const [currentStep, setCurrentStep] = useState(1)
  const [csvFile, setCsvFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setOnboardingData({
      [name]: name === 'savingsGoal' ? parseInt(value) : value,
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0]
      setCsvFile(file)
      setOnboardingData({ csvFile: file })
    }
  }

  const parseCSV = (content: string) => {
    const lines = content.split('\n')
    const headers = lines[0].split(',').map((h) => h.trim())
    const data = []

    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim()) {
        const values = lines[i].split(',').map((v) => v.trim())
        const row: any = {}
        headers.forEach((header, idx) => {
          row[header] = values[idx]
        })
        data.push(row)
      }
    }
    return data
  }

  const handleNext = () => {
    if (currentStep === 1 && !onboardingData.fullName) {
      setError('Please enter your full name')
      return
    }
    if (currentStep === 2 && !onboardingData.income) {
      setError('Please enter your income')
      return
    }
    setError(null)
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    setError(null)
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = async () => {
    setLoading(true)
    try {
      // Parse CSV if provided
      if (csvFile) {
        const content = await csvFile.text()
        const csvData = parseCSV(content)
        setOnboardingData({ csvData })
      }

      // Save all onboarding data
      completeOnboarding()

      // Navigate to dashboard
      setTimeout(() => {
        navigate('/dashboard')
      }, 300)
    } catch (err) {
      setError('Failed to process CSV file')
      setLoading(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  const stepVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <motion.div
        className="max-w-2xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="mb-8 text-center" variants={stepVariants}>
          <h1 className="text-4xl font-bold mb-2">Set Up Your Budget</h1>
          <p className="text-gray-400">Step {currentStep} of 4</p>
          <div className="w-full bg-gray-800 rounded-full h-2 mt-4">
            <motion.div
              className="bg-blue-500 h-2 rounded-full"
              initial={{ width: '25%' }}
              animate={{ width: `${(currentStep / 4) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            className="mb-6 p-3 bg-red-500/20 border border-red-500/50 rounded text-red-200 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.div>
        )}

        {/* Steps */}
        <motion.div className="glass-fallback" variants={stepVariants}>
          {/* Step 1: Personal Info */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold mb-4">Personal Information</h2>
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={onboardingData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2 rounded bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                />
              </div>
              <p className="text-gray-400 text-sm">This helps us personalize your experience</p>
            </div>
          )}

          {/* Step 2: Income */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold mb-4">Monthly Income</h2>
              <div>
                <label className="block text-sm font-medium mb-2">Income Amount (₹)</label>
                <input
                  type="number"
                  name="income"
                  value={onboardingData.income}
                  onChange={handleInputChange}
                  placeholder="Enter your monthly income"
                  className="w-full px-4 py-2 rounded bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Income Period</label>
                <select
                  name="incomePeriod"
                  value={onboardingData.incomePeriod}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <p className="text-gray-400 text-sm">We'll use this to create personalized budget recommendations</p>
            </div>
          )}

          {/* Step 3: Goals & Preferences */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold mb-4">Savings Goals & Preferences</h2>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Savings Goal: {onboardingData.savingsGoal}% of income
                </label>
                <input
                  type="range"
                  min="10"
                  max="70"
                  name="savingsGoal"
                  value={onboardingData.savingsGoal}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Savings Aggressiveness</label>
                <select
                  name="savingsAggressiveness"
                  value={onboardingData.savingsAggressiveness}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                >
                  <option value="aggressive">Aggressive (Save more)</option>
                  <option value="balanced">Balanced</option>
                  <option value="passive">Passive (Save less)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Emergency Buffer Preference</label>
                <select
                  name="bufferPreference"
                  value={onboardingData.bufferPreference}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded bg-white/5 border border-white/10 focus:border-blue-500 outline-none"
                >
                  <option value="low">Low (Less savings buffer)</option>
                  <option value="medium">Medium</option>
                  <option value="high">High (Large savings buffer)</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 4: Upload CSV */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold mb-4">Upload Your Transactions</h2>
              <p className="text-gray-400 text-sm mb-4">
                Upload a CSV file with your past transactions (optional). Format: Date, Description, Amount, Category, Type (income/expense)
              </p>
              <div className="border-2 border-dashed border-blue-500 rounded-lg p-8 text-center cursor-pointer hover:bg-blue-500/10 transition">
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileChange}
                  className="hidden"
                  id="csv-input"
                />
                <label htmlFor="csv-input" className="cursor-pointer">
                  <div className="text-4xl mb-2">📁</div>
                  <p className="font-medium">
                    {csvFile ? csvFile.name : 'Click or drag CSV file here'}
                  </p>
                  <p className="text-gray-400 text-sm">CSV file only</p>
                </label>
              </div>
              <p className="text-gray-400 text-sm">You can skip this and add transactions later</p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            <motion.button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed rounded font-semibold transition"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Previous
            </motion.button>
            {currentStep < 4 ? (
              <motion.button
                onClick={handleNext}
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded font-semibold transition"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Next
              </motion.button>
            ) : (
              <motion.button
                onClick={handleComplete}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 rounded font-semibold transition"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {loading ? 'Completing...' : 'Complete Setup'}
              </motion.button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
