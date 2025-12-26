import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { healthAPI } from '../lib/api'
import { Loader2 } from 'lucide-react'

const PredictionForm = () => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    patient: {
      name: '',
      age: '',
      gender: '',
      contact: ''
    },
    vitals: {
      bloodPressure: '',
      sugarLevel: '',
      heartRate: '',
      bmi: ''
    },
    symptoms: ''
  })

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await healthAPI.createPrediction(formData)
      navigate(`/result/${response.data._id}`)
    } catch (error) {
      console.error('Prediction failed:', error)
      alert('Failed to create prediction. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const isFormValid = () => {
    const { patient, vitals } = formData
    return (
      patient.name.trim() &&
      patient.age &&
      patient.gender &&
      vitals.bloodPressure &&
      vitals.sugarLevel &&
      vitals.heartRate &&
      vitals.bmi
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Patient Information */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Patient Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              value={formData.patient.name}
              onChange={(e) => handleInputChange('patient', 'name', e.target.value)}
              className="input-field"
              placeholder="Enter your full name"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Age *
            </label>
            <input
              type="number"
              value={formData.patient.age}
              onChange={(e) => handleInputChange('patient', 'age', e.target.value)}
              className="input-field"
              placeholder="Enter your age"
              min="1"
              max="120"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Gender *
            </label>
            <select
              value={formData.patient.gender}
              onChange={(e) => handleInputChange('patient', 'gender', e.target.value)}
              className="input-field"
              required
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Contact Number (Optional)
            </label>
            <input
              type="tel"
              value={formData.patient.contact}
              onChange={(e) => handleInputChange('patient', 'contact', e.target.value)}
              className="input-field"
              placeholder="Enter contact number"
            />
          </div>
        </div>
      </div>

      {/* Vital Signs */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Vital Signs
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Blood Pressure (Systolic) *
            </label>
            <input
              type="number"
              value={formData.vitals.bloodPressure}
              onChange={(e) => handleInputChange('vitals', 'bloodPressure', e.target.value)}
              className="input-field"
              placeholder="e.g., 120"
              min="70"
              max="200"
              required
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Normal range: 90-140 mmHg
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Blood Sugar Level *
            </label>
            <input
              type="number"
              value={formData.vitals.sugarLevel}
              onChange={(e) => handleInputChange('vitals', 'sugarLevel', e.target.value)}
              className="input-field"
              placeholder="e.g., 100"
              min="50"
              max="300"
              required
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Normal range: 70-140 mg/dL
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Heart Rate *
            </label>
            <input
              type="number"
              value={formData.vitals.heartRate}
              onChange={(e) => handleInputChange('vitals', 'heartRate', e.target.value)}
              className="input-field"
              placeholder="e.g., 72"
              min="40"
              max="200"
              required
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Normal range: 60-100 bpm
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              BMI (Body Mass Index) *
            </label>
            <input
              type="number"
              value={formData.vitals.bmi}
              onChange={(e) => handleInputChange('vitals', 'bmi', e.target.value)}
              className="input-field"
              placeholder="e.g., 24.5"
              min="15"
              max="50"
              step="0.1"
              required
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Normal range: 18.5-24.9
            </p>
          </div>
        </div>
      </div>

      {/* Symptoms */}
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Symptoms
        </h3>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Describe your symptoms (Optional)
          </label>
          <textarea
            value={formData.symptoms}
            onChange={(e) => setFormData(prev => ({ ...prev, symptoms: e.target.value }))}
            className="input-field min-h-[120px] resize-none"
            placeholder="Describe any symptoms you're experiencing, such as fatigue, frequent urination, chest pain, etc."
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <button
          type="submit"
          disabled={!isFormValid() || isLoading}
          className="btn-primary text-lg px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
          <span>{isLoading ? 'Analyzing...' : 'Get Prediction'}</span>
        </button>
      </div>
    </form>
  )
}

export default PredictionForm
