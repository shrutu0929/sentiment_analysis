import { useState, useEffect } from 'react'
import { Trash2, Download, Filter } from 'lucide-react'
import { getHistory, clearHistory, deleteFromHistory } from '../utils/storage'
import SentimentResult from './SentimentResult'

const History = () => {
  const [history, setHistory] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = () => {
    setHistory(getHistory())
  }

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      clearHistory()
      loadHistory()
    }
  }

  const handleDelete = (timestamp) => {
    deleteFromHistory(timestamp)
    loadHistory()
  }

  const handleExport = () => {
    const dataStr = JSON.stringify(history, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `sentiment-history-${Date.now()}.json`
    link.click()
  }

  const filteredHistory =
    filter === 'all'
      ? history
      : history.filter((item) => item.label === filter)

  const stats = {
    total: history.length,
    positive: history.filter((h) => h.label === 'positive').length,
    negative: history.filter((h) => h.label === 'negative').length,
    neutral: history.filter((h) => h.label === 'neutral').length,
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-effect rounded-xl p-4 text-center card-hover">
          <div className="text-3xl font-bold text-gray-800 dark:text-white">{stats.total}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Total Analyses</div>
        </div>
        <div className="glass-effect rounded-xl p-4 text-center card-hover">
          <div className="text-3xl font-bold text-green-600 dark:text-green-400">
            {stats.positive}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Positive</div>
        </div>
        <div className="glass-effect rounded-xl p-4 text-center card-hover">
          <div className="text-3xl font-bold text-red-600 dark:text-red-400">
            {stats.negative}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Negative</div>
        </div>
        <div className="glass-effect rounded-xl p-4 text-center card-hover">
          <div className="text-3xl font-bold text-gray-600 dark:text-gray-400">
            {stats.neutral}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Neutral</div>
        </div>
      </div>

      {/* Controls */}
      <div className="glass-effect rounded-xl p-4 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Sentiments</option>
              <option value="positive">Positive Only</option>
              <option value="negative">Negative Only</option>
              <option value="neutral">Neutral Only</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleExport}
              disabled={history.length === 0}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Download className="w-4 h-4" />
              Export All
            </button>
            <button
              onClick={handleClear}
              disabled={history.length === 0}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
          </div>
        </div>
      </div>

      {/* History List */}
      <div className="space-y-4">
        {filteredHistory.length === 0 ? (
          <div className="glass-effect rounded-xl p-12 text-center">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              {history.length === 0
                ? 'No analysis history yet. Start analyzing some text!'
                : `No ${filter === 'all' ? '' : filter} sentiment analyses found.`}
            </p>
          </div>
        ) : (
          filteredHistory.map((item, idx) => (
            <div key={idx} className="relative">
              <SentimentResult result={item} />
              <button
                onClick={() => handleDelete(item.timestamp)}
                className="absolute top-6 right-6 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-lg"
                aria-label="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default History

