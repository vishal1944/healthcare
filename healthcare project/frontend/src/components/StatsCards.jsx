import { Users, Activity, TrendingUp, AlertTriangle } from 'lucide-react'

const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Predictions',
      value: stats?.totalPredictions || 0,
      icon: <Users className="w-6 h-6" />,
      color: 'bg-blue-500',
      textColor: 'text-blue-600 dark:text-blue-400'
    },
    {
      title: 'High Risk Cases',
      value: stats?.highRiskCases || 0,
      icon: <AlertTriangle className="w-6 h-6" />,
      color: 'bg-red-500',
      textColor: 'text-red-600 dark:text-red-400'
    },
    {
      title: 'This Month',
      value: stats?.thisMonth || 0,
      icon: <Activity className="w-6 h-6" />,
      color: 'bg-green-500',
      textColor: 'text-green-600 dark:text-green-400'
    },
    {
      title: 'Avg. Risk Score',
      value: `${((stats?.averageRisk || 0) * 100).toFixed(1)}%`,
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'bg-purple-500',
      textColor: 'text-purple-600 dark:text-purple-400'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div key={index} className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {card.title}
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                {card.value}
              </p>
            </div>
            <div className={`p-3 rounded-lg ${card.color} bg-opacity-10`}>
              <div className={card.textColor}>
                {card.icon}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsCards
