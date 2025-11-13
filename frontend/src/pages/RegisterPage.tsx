import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '@hooks/useAuth'

export default function RegisterPage() {
  const { register } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      console.log('Registering user:', { username, email })
      await register({ username, password, email })
      console.log('Registration successful, should redirect to dashboard')
    } catch (err: any) {
      console.error('Registration error:', err?.response || err?.message || err)
      const errorMsg = err?.response?.data?.detail || err?.message || 'Registration failed'
      setError(errorMsg)
      setLoading(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.4 },
    }),
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <motion.div
        className="glass-fallback"
        style={{ maxWidth: 500 }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h2 className="text-3xl font-bold mb-1 text-center" custom={0} variants={itemVariants}>
          Create Account
        </motion.h2>
        <motion.p className="text-gray-400 text-center mb-6 text-sm" custom={1} variants={itemVariants}>
          Join SaveMore and start budgeting smarter
        </motion.p>

        {error && (
          <motion.div
            className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded text-red-200 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <motion.div custom={2} variants={itemVariants}>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full px-4 py-3 rounded bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none transition"
              required
            />
          </motion.div>
          <motion.div custom={3} variants={itemVariants}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full px-4 py-3 rounded bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none transition"
              required
            />
          </motion.div>
          <motion.div custom={4} variants={itemVariants}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-3 rounded bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none transition"
              required
            />
          </motion.div>
          <motion.button
            type="submit"
            className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded font-semibold transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            custom={5}
            variants={itemVariants}
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </motion.button>
        </form>

        <motion.div className="mt-6 text-center text-sm" custom={6} variants={itemVariants}>
          <span className="text-gray-400">Already have an account? </span>
          <Link to="/login" className="text-blue-400 hover:text-blue-300 font-semibold">
            Sign in
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
