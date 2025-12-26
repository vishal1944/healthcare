import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { healthAPI } from '../lib/api'
import { Download, ArrowLeft, CheckCircle, AlertTriangle, Info } from 'lucide-react'

const Result = () => {
  const { id } = useParams()
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    const fetchPrediction = async () => {
      try {
        const response = await healthAPI.getPrediction(id)
        setPrediction(response.data)
      } catch (error) {
        console.error('Failed to fetch prediction:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPrediction()
  }, [id])

  const handleDownloadPDF = async () => {
    setDownloading(true)
    try {
      const response = await healthAPI.getPDFReport(id)
      const blob = new Blob([response.data], { type: 'application/pdf' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `health-prediction-${id}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Failed to download PDF:', error)
      alert('Failed to download PDF. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  const getRiskColor = (probability) => {
    if (probability >= 0.7) return 'text-red-600 dark:text-red-400'
    if (probability >= 0.4) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-green-600 dark:text-green-400'
  }

  const getRiskLevel = (probability) => {
    if (probability >= 0.7) return 'High Risk'
    if (probability >= 0.4) return 'Moderate Risk'
    return 'Low Risk'
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading prediction results...</p>
        </div>
      </div>
    )
  }

  if (!prediction) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-300 mb-4">Prediction not found</p>
          <Link to="/predict" className="btn-primary">
            Start New Prediction
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/predict"
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Form</span>
          </Link>
          
          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="btn-primary flex items-center space-x-2"
          >
            <Download size={20} />
            <span>{downloading ? 'Downloading...' : 'Download PDF'}</span>
          </button>
        </div>

        {/* Result Card */}
        <div className="card p-8 mb-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Health Prediction Results
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Analysis completed on {new Date(prediction.createdAt).toLocaleDateString()}
            </p>
          </div>

          {/* Prediction Result */}
          <div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 mb-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                {prediction.result.probability >= 0.7 ? (
                  <AlertTriangle className="w-16 h-16 text-red-500" />
                ) : prediction.result.probability >= 0.4 ? (
                  <Info className="w-16 h-16 text-yellow-500" />
                ) : (
                  <CheckCircle className="w-16 h-16 text-green-500" />
                )}
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {prediction.result.condition}
              </h2>
              
              <div className="flex items-center justify-center space-x-4 mb-4">
                <span className={`text-3xl font-bold ${getRiskColor(prediction.result.probability)}`}>
                  {(prediction.result.probability * 100).toFixed(1)}%
                </span>
                <span className="text-lg text-gray-600 dark:text-gray-300">
                  {getRiskLevel(prediction.result.probability)}
                </span>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300">
                Based on your health data, there is a {getRiskLevel(prediction.result.probability).toLowerCase()} of {prediction.result.condition.toLowerCase()}.
              </p>
            </div>
          </div>

          {/* Patient Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Patient Information
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Name:</span>
                  <p className="text-gray-900 dark:text-white">{prediction.patient.name}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Age:</span>
                  <p className="text-gray-900 dark:text-white">{prediction.patient.age} years</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Gender:</span>
                  <p className="text-gray-900 dark:text-white capitalize">{prediction.patient.gender}</p>
                </div>
                {prediction.patient.contact && (
                  <div>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Contact:</span>
                    <p className="text-gray-900 dark:text-white">{prediction.patient.contact}</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Vital Signs
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Blood Pressure:</span>
                  <p className="text-gray-900 dark:text-white">{prediction.vitals.bloodPressure} mmHg</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Blood Sugar:</span>
                  <p className="text-gray-900 dark:text-white">{prediction.vitals.sugarLevel} mg/dL</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Heart Rate:</span>
                  <p className="text-gray-900 dark:text-white">{prediction.vitals.heartRate} bpm</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">BMI:</span>
                  <p className="text-gray-900 dark:text-white">{prediction.vitals.bmi}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Symptoms */}
          {prediction.symptoms && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Reported Symptoms
              </h3>
              <p className="text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                {prediction.symptoms}
              </p>
            </div>
          )}

          {/* Recommendations */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Recommendations
            </h3>
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
              <ul className="space-y-3">
                {prediction.result.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="card p-6 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
          <div className="flex items-start space-x-3">
            <Info className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                Important Disclaimer
              </h4>
              <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                This prediction is for informational purposes only and should not replace professional medical advice. 
                Please consult with a healthcare provider for proper diagnosis and treatment. This system is a demonstration 
                and should not be used for actual medical decisions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Result
