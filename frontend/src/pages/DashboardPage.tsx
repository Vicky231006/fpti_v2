import React, { useMemo, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@hooks/useAuth'
import { useOnboarding } from '@context/OnboardingContext'

export default function DashboardPage() {
  const { user, logout } = useAuth()
  const { onboardingData } = useOnboarding()
  const [csvData, setCsvData] = useState<any[] | null>(null)

  // Load CSV data from localStorage on mount
  useEffect(() => {
    const savedCsvData = localStorage.getItem('onboarding_csv')
    if (savedCsvData) {
      try {
        setCsvData(JSON.parse(savedCsvData))
      } catch (e) {
        console.error('Failed to load CSV data:', e)
      }
    }
  }, [])

  // Calculate stats from onboarding data and CSV transactions
  const calculatedStats = useMemo(() => {
    let totalIncome = 0
    let totalSpent = 0
    const transactions: any[] = []
    
    // Use CSV data from state (loaded from localStorage) or context
    const dataToUse = csvData || onboardingData.csvData

    // Parse CSV data if available
    if (dataToUse && Array.isArray(dataToUse)) {
      dataToUse.forEach((transaction: any) => {
        const amount = parseFloat(transaction.Amount || transaction.amount || '0')
        const type = (transaction.Type || transaction.type || 'expense').toLowerCase()

        if (type === 'income') {
          totalIncome += amount
        } else if (type === 'expense') {
          totalSpent += amount
        }

        transactions.push({
          date: transaction.Date || transaction.date || 'N/A',
          description: transaction.Description || transaction.description || 'Transaction',
          amount: amount,
          category: transaction.Category || transaction.category || 'Other',
          type: type,
        })
      })
    }

    // Add income from onboarding if no CSV transactions
    if (!dataToUse || dataToUse.length === 0) {
      const incomeValue = typeof onboardingData.income === 'string' 
        ? parseFloat(onboardingData.income) 
        : onboardingData.income || 0
      totalIncome = incomeValue
    } else {
      // Include onboarding income if CSV data doesn't have income transactions
      if (totalIncome === 0) {
        const incomeValue = typeof onboardingData.income === 'string' 
          ? parseFloat(onboardingData.income) 
          : onboardingData.income || 0
        totalIncome = incomeValue
      }
    }

    const currentSavings = totalIncome - totalSpent
    const savingsPercentage =
      totalIncome > 0 ? ((currentSavings / totalIncome) * 100).toFixed(1) : '0'
    const spentPercentage =
      totalIncome > 0 ? ((totalSpent / totalIncome) * 100).toFixed(1) : '0'

    // Calculate recommended budget
    const incomeNum = typeof onboardingData.income === 'string' 
      ? parseFloat(onboardingData.income) 
      : onboardingData.income || 0
    const recommendedBudgetValue = (
      (incomeNum * (onboardingData.savingsGoal / 100)) /
      (onboardingData.incomePeriod === 'monthly'
        ? 1
        : onboardingData.incomePeriod === 'weekly'
          ? 4.33
          : 30)
    )

    return {
      totalIncome: typeof totalIncome === 'number' ? totalIncome.toFixed(2) : '0.00',
      totalSpent: typeof totalSpent === 'number' ? totalSpent.toFixed(2) : '0.00',
      currentSavings: typeof currentSavings === 'number' ? currentSavings.toFixed(2) : '0.00',
      savingsPercentage,
      spentPercentage,
      recommendedBudget: typeof recommendedBudgetValue === 'number' ? recommendedBudgetValue.toFixed(2) : '0.00',
      transactions: transactions.slice(0, 5).sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      ),
    }
  }, [onboardingData, csvData])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  const stats = [
    { title: 'Total Income', value: `₹${calculatedStats.totalIncome}`, icon: '💰' },
    { title: 'Total Spent', value: `₹${calculatedStats.totalSpent}`, icon: '💸' },
    { title: 'Recommended Budget', value: `₹${calculatedStats.recommendedBudget}`, icon: '📊' },
    { title: 'Current Savings', value: `₹${calculatedStats.currentSavings}`, icon: '🎯' },
  ]

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <motion.div
        className="max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="flex justify-between items-center mb-8" variants={cardVariants}>
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-gray-400">Welcome back, {user?.username || 'User'}!</p>
          </div>
          <motion.button
            onClick={logout}
            className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Logout
          </motion.button>
        </motion.div>

        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" variants={containerVariants}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="glass-fallback"
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <p className="text-gray-400 text-sm mb-2">{stat.title}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="grid grid-cols-1 lg:grid-cols-3 gap-6" variants={containerVariants}>
          <motion.div className="lg:col-span-2 glass-fallback" variants={cardVariants}>
            <h2 className="text-2xl font-bold mb-4">Recent Transactions</h2>
            {calculatedStats.transactions.length > 0 ? (
              <div className="space-y-3">
                {calculatedStats.transactions.map((txn: any, idx: number) => (
                  <motion.div
                    key={idx}
                    className="flex justify-between items-center pb-3 border-b border-white/10 last:border-b-0"
                    variants={cardVariants}
                  >
                    <div className="flex-1">
                      <p className="font-semibold">{txn.description}</p>
                      <p className="text-sm text-gray-400">{txn.date}</p>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-bold ${
                          txn.type === 'income' ? 'text-green-400' : 'text-red-400'
                        }`}
                      >
                        {txn.type === 'income' ? '+' : '-'}₹{Math.abs(txn.amount).toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-400">{txn.category}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400">No transactions yet. Upload a CSV to get started!</p>
            )}
          </motion.div>

          <motion.div className="glass-fallback" variants={cardVariants}>
            <h2 className="text-2xl font-bold mb-4">Budget Insights</h2>
            <div className="space-y-4">
              <div>
                <p className="text-gray-400 text-sm mb-2">Spending Ratio</p>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <motion.div
                    className="bg-red-500 h-2 rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: `${Math.min(parseFloat(calculatedStats.spentPercentage), 100)}%` }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
                <p className="text-sm mt-1">{calculatedStats.spentPercentage}% of income spent</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-2">Savings Goal</p>
                <p className="text-xl font-bold text-green-400">
                  {onboardingData.savingsGoal}%
                </p>
                <p className="text-sm text-gray-400">
                  {onboardingData.savingsAggressiveness} savings strategy
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
