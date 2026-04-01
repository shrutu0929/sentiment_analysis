import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const SentimentResult = ({ result }) => {
  const getSentimentIcon = () => {
    switch (result.label) {
      case 'positive':
        return <TrendingUp className="w-8 h-8 text-green-500" />
      case 'negative':
        return <TrendingDown className="w-8 h-8 text-red-500" />
      default:
        return <Minus className="w-8 h-8 text-gray-500" />
    }
  }

  const getSentimentBgColor = () => {
    switch (result.label) {
      case 'positive':
        return 'from-green-400 to-emerald-500'
      case 'negative':
        return 'from-red-400 to-rose-500'
      default:
        return 'from-gray-400 to-slate-500'
    }
  }

  const getSentimentTextColor = () => {
    switch (result.label) {
      case 'positive':
        return 'text-green-600 dark:text-green-400'
      case 'negative':
        return 'text-red-600 dark:text-red-400'
      default:
        return 'text-gray-600 dark:text-gray-400'
    }
  }

  return (
    <div className="glass-effect rounded-2xl p-6 shadow-lg card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className={`p-4 rounded-xl bg-gradient-to-br ${getSentimentBgColor()} shadow-lg`}>
            {getSentimentIcon()}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
              Sentiment Result
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {new Date(result.timestamp).toLocaleString()}
            </p>
          </div>
        </div>
        <div className="text-4xl">{result.emoji}</div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-lg font-semibold capitalize ${getSentimentTextColor()}`}>
            {result.label} Sentiment
          </span>
          <span className="text-2xl font-bold text-gray-800 dark:text-white">
            {result.percentage.toFixed(1)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${getSentimentBgColor()} transition-all duration-500 ease-out rounded-full`}
            style={{ width: `${result.percentage}%` }}
          />
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-slate-800/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
        <p className="text-gray-700 dark:text-gray-300 italic">"{result.text}"</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="text-center p-3 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
          <div className="text-2xl font-bold text-gray-800 dark:text-white">{result.score}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Score</div>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
          <div className="text-2xl font-bold text-gray-800 dark:text-white">
            {result.comparative.toFixed(3)}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Comparative</div>
        </div>
        <div className="text-center p-3 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
          <div className="text-2xl font-bold text-gray-800 dark:text-white">
            {result.tokens.length}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Words</div>
        </div>
      </div>
    </div>
  )
}

export default SentimentResult

