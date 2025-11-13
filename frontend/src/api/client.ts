import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8001/api/v1'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authAPI = {
  register: (data: any) => apiClient.post('/auth/register', data),
  login: (data: any) => apiClient.post('/auth/login', data),
}

export const transactionAPI = {
  getTransactions: (page = 1, limit = 50) =>
    apiClient.get('/transactions', { params: { page, limit } }),
  createTransaction: (data: any) => apiClient.post('/transactions', data),
  getBreakdown: () => apiClient.get('/transactions/breakdown'),
}

export const dashboardAPI = {
  getStats: () => apiClient.get('/dashboard/stats'),
  getAlerts: () => apiClient.get('/dashboard/alerts'),
  getBudgetProgress: (monthYear: string) =>
    apiClient.get(`/dashboard/budget-progress?month_year=${monthYear}`),
}

export const chatAPI = {
  sendMessage: (data: any) => apiClient.post('/chat/message', data),
}

export default apiClient
