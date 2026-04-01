import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, Cell } from 'recharts'
import { getHistory } from '../utils/storage'
import { TrendingUp, TrendingDown, Activity } from 'lucide-react'

const StatsDashboard = () => {
  const [history, setHistory] = useState([])
  const [timeRange, setTimeRange] = useState('all')

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = () => {
    setHistory(getHistory())
  }

  const getFilteredHistory = () => {
    if (timeRange === 'all') return history
    
    const now = new Date()
    const ranges = {
      '7d': 7,
      '30d': 30,
      '90d': 90,
    }
    const days = ranges[timeRange] || 0
    const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000)
    
    return history.filter((item) => new Date(item.timestamp) >= cutoff)
  }

  const filteredHistory = getFilteredHistory()

  const getSentimentDistribution = () => {
    const distribution = {
      positive: filteredHistory.filter((h) => h.label === 'positive').length,
      negative: filteredHistory.filter((h) => h.label === 'negative').length,
      neutral: filteredHistory.filter((h) => h.label === 'neutral').length,
    }
    return [
      { name: 'Positive', value: distribution.positive, color: '#10b981' },
      { name: 'Negative', value: distribution.negative, color: '#ef4444' },
      { name: 'Neutral', value: distribution.neutral, color: '#6b7280' },
    ]
  }

  const getAverageScores = () => {
    if (filteredHistory.length === 0) return { score: 0, comparative: 0 }
    const totalScore = filteredHistory.reduce((sum, h) => sum + h.score, 0)
    const totalComparative = filteredHistory.reduce((sum, h) => sum + h.comparative, 0)
    return {
      score: (totalScore / filteredHistory.length).toFixed(2),
      comparative: (totalComparative / filteredHistory.length).toFixed(4),
    }
  }

  const getTimeSeriesData = () => {
    const grouped = {}
    filteredHistory.forEach((item) => {
      const date = new Date(item.timestamp).toLocaleDateString()
      if (!grouped[date]) {
        grouped[date] = { date, positive: 0, negative: 0, neutral: 0 }
      }
      grouped[date][item.label]++
    })
    return Object.values(grouped).sort((a, b) => new Date(a.date) - new Date(b.date))
  }

  const distribution = getSentimentDistribution()
  const averages = getAverageScores()
  const timeSeries = getTimeSeriesData()

  return (
    <div className="space-y-6">
      {/* Time Range Selector */}
      <div className="glass-effect rounded-xl p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Statistics Dashboard</h2>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Time</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-effect rounded-xl p-6 card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Total Analyses</p>
              <p className="text-3xl font-bold text-gray-800 dark:text-white">
                {filteredHistory.length}
              </p>
            </div>
            <Activity className="w-12 h-12 text-blue-500 opacity-50" />
          </div>
        </div>
        <div className="glass-effect rounded-xl p-6 card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Avg Score</p>
              <p className="text-3xl font-bold text-gray-800 dark:text-white">{averages.score}</p>
            </div>
            <TrendingUp className="w-12 h-12 text-green-500 opacity-50" />
          </div>
        </div>
        <div className="glass-effect rounded-xl p-6 card-hover">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Avg Comparative</p>
              <p className="text-3xl font-bold text-gray-800 dark:text-white">
                {averages.comparative}
              </p>
            </div>
            <TrendingDown className="w-12 h-12 text-purple-500 opacity-50" />
          </div>
        </div>
      </div>

      {/* Sentiment Distribution Chart */}
      <div className="glass-effect rounded-xl p-6 shadow-lg">
        <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
          Sentiment Distribution
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={distribution}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value">
              {distribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Time Series Chart */}
      {timeSeries.length > 0 && (
        <div className="glass-effect rounded-xl p-6 shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
            Sentiment Trends Over Time
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timeSeries}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="positive"
                stroke="#10b981"
                strokeWidth={2}
                name="Positive"
              />
              <Line
                type="monotone"
                dataKey="negative"
                stroke="#ef4444"
                strokeWidth={2}
                name="Negative"
              />
              <Line
                type="monotone"
                dataKey="neutral"
                stroke="#6b7280"
                strokeWidth={2}
                name="Neutral"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {filteredHistory.length === 0 && (
        <div className="glass-effect rounded-xl p-12 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            No data available. Start analyzing texts to see statistics!
          </p>
        </div>
      )}
    </div>
  )
}

export default StatsDashboard

