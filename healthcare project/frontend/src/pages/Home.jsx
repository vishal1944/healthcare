import { Link } from 'react-router-dom'
import { Heart, Shield, TrendingUp, Users } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: <Heart className="w-8 h-8 text-primary-600" />,
      title: 'AI-Powered Predictions',
      description: 'Advanced machine learning algorithms analyze your health data to provide accurate disease risk assessments.'
    },
    {
      icon: <Shield className="w-8 h-8 text-primary-600" />,
      title: 'Secure & Private',
      description: 'Your health data is encrypted and stored securely. We prioritize your privacy and data protection.'
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary-600" />,
      title: 'Real-time Analysis',
      description: 'Get instant predictions and personalized recommendations based on your current health metrics.'
    },
    {
      icon: <Users className="w-8 h-8 text-primary-600" />,
      title: 'Expert Insights',
      description: 'Receive professional healthcare recommendations and lifestyle suggestions from our medical database.'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Smart Healthcare
              <span className="text-primary-600"> Prediction System</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Leverage the power of artificial intelligence to predict potential health risks and receive personalized recommendations for a healthier lifestyle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/predict"
                className="btn-primary text-lg px-8 py-3"
              >
                Start Prediction
              </Link>
              <Link
                to="/admin/login"
                className="btn-secondary text-lg px-8 py-3"
              >
                Admin Access
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Our System?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our advanced healthcare prediction system combines cutting-edge technology with medical expertise to provide you with the most accurate health insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Get started with your health prediction today and receive personalized recommendations for a healthier future.
          </p>
          <Link
            to="/predict"
            className="bg-white text-primary-600 hover:bg-gray-50 font-semibold py-3 px-8 rounded-lg text-lg transition-colors duration-200"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
