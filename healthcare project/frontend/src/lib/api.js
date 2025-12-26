import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken')
      window.location.href = '/admin/login'
    }
    return Promise.reject(error)
  }
)

export const healthAPI = {
  // Predictions
  createPrediction: (data) => api.post('/api/predictions', data),
  getPrediction: (id) => api.get(`/api/predictions/${id}`),
  
  // Admin
  login: (credentials) => api.post('/api/auth/login', credentials),
  getPredictions: (params = {}) => api.get('/api/predictions', { params }),
  getAnalytics: () => api.get('/api/admin/analytics'),
  exportExcel: () => api.get('/api/exports/submissions.xlsx', { responseType: 'blob' }),
  getPDFReport: (id) => api.get(`/api/reports/${id}.pdf`, { responseType: 'blob' }),
}

export default api
