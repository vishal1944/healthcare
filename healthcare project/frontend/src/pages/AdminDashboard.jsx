import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { healthAPI } from '../lib/api'
import { LogOut, Loader2 } from 'lucide-react'
import StatsCards from '../components/StatsCards'
import ChartPanel from '../components/ChartPanel'
import DataTable from '../components/DataTable'

const AdminDashboard = () => {
  const navigate = useNavigate()
  const [predictions, setPredictions] = useState([])
  const [analytics, setAnalytics] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (!token) {
      navigate('/admin/login')
      return
    }

    fetchData()
  }, [navigate])

  const fetchData = async () => {
    try {
      const [predictionsRes, analyticsRes] = await Promise.all([
        healthAPI.getPredictions(),
        healthAPI.getAnalytics()
      ])
      
      setPredictions(predictionsRes.data)
      setAnalytics(analyticsRes.data)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
      if (error.response?.status === 401) {
        localStorage.removeItem('adminToken')
        navigate('/admin/login')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    navigate('/admin/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-300">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Admin Dashboard
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Smart Healthcare Prediction System
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="btn-secondary flex items-center space-x-2"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="mb-8">
          <StatsCards stats={analytics} />
        </div>

        {/* Charts */}
        <div className="mb-8">
          <ChartPanel analytics={analytics} />
        </div>

        {/* Data Table */}
        <div>
          <DataTable 
            predictions={predictions} 
            onRefresh={fetchData}
          />
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
