import PredictionForm from '../components/PredictionForm'

const Predict = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Health Prediction Form
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Please provide your health information below. Our AI system will analyze your data and provide personalized health predictions and recommendations.
          </p>
        </div>

        <PredictionForm />
      </div>
    </div>
  )
}

export default Predict
