import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function OnboardingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }

  const buttonVariants = {
    hover: { scale: 1.05, transition: { duration: 0.2 } },
    tap: { scale: 0.95 },
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <motion.div
        className="glass-fallback"
        style={{ maxWidth: 720 }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className="text-6xl font-bold mb-4 text-center" variants={itemVariants}>
          SaveMore
        </motion.h1>
        <motion.p className="text-xl text-gray-300 text-center mb-8" variants={itemVariants}>
          AI-Powered Budgeting Assistant
        </motion.p>
        <motion.p className="text-sm text-gray-400 text-center mb-8" variants={itemVariants}>
          Master your finances with intelligent budgeting powered by AI. Track spending, optimize savings, and achieve your financial goals.
        </motion.p>

        <motion.div className="flex flex-col gap-4" variants={itemVariants}>
          <motion.div
            whileHover="hover"
            whileTap="tap"
            variants={buttonVariants}
          >
            <Link
              to="/register"
              className="block w-full text-center px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-lg font-semibold transition duration-300"
            >
              Create Account
            </Link>
          </motion.div>
          <motion.div
            whileHover="hover"
            whileTap="tap"
            variants={buttonVariants}
          >
            <Link
              to="/login"
              className="block w-full text-center px-8 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition duration-300"
            >
              Sign In
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
