import { useState } from 'react'
import { Send, TrendingUp, TrendingDown, Minus, Download } from 'lucide-react'
import { analyzeSentiment } from '../utils/sentimentAnalysis'
import { saveToHistory } from '../utils/storage'
import SentimentResult from './SentimentResult'
import SentimentChart from './SentimentChart'

const SentimentAnalyzer = () => {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = () => {
    if (!text.trim()) return

    setIsAnalyzing(true)
    // Simulate slight delay for better UX
    setTimeout(() => {
      const analysis = analyzeSentiment(text)
      if (analysis) {
        setResult(analysis)
        saveToHistory(analysis)
      }
      setIsAnalyzing(false)
    }, 300)
  }

  const handleClear = () => {
    setText('')
    setResult(null)
  }

  const handleExport = () => {
    if (!result) return
    
    const dataStr = JSON.stringify(result, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `sentiment-analysis-${Date.now()}.json`
    link.click()
  }

  const sampleTexts = [
    "I love this product! It's amazing and works perfectly.",
    "This is terrible. I'm very disappointed with the service.",
    "The weather is okay today, nothing special.",
  ]

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="glass-effect rounded-2xl p-6 shadow-lg card-hover">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
          Analyze Text Sentiment
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Enter your text
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste your text here to analyze its sentiment..."
              className="w-full h-40 px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              onKeyDown={(e) => {
                if (e.ctrlKey && e.key === 'Enter') {
                  handleAnalyze()
                }
              }}
            />
            <p className="text-xs text-gray-500 mt-1">
              Press Ctrl+Enter to analyze
            </p>
          </div>

          {/* Sample Texts */}
          <div>
            <p className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
              Try sample texts:
            </p>
            <div className="flex flex-wrap gap-2">
              {sampleTexts.map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => setText(sample)}
                  className="px-3 py-1 text-xs bg-gray-100 dark:bg-slate-700 rounded-full hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors text-gray-700 dark:text-gray-300"
                >
                  {sample.substring(0, 30)}...
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleAnalyze}
              disabled={!text.trim() || isAnalyzing}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
            >
              <Send className="w-5 h-5" />
              {isAnalyzing ? 'Analyzing...' : 'Analyze Sentiment'}
            </button>
            <button
              onClick={handleClear}
              className="px-6 py-3 bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      {result && (
        <div className="space-y-6">
          {/* Main Result Card */}
          <SentimentResult result={result} />

          {/* Chart Visualization */}
          <div className="glass-effect rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
              Sentiment Visualization
            </h3>
            <SentimentChart result={result} />
          </div>

          {/* Detailed Analysis */}
          <div className="glass-effect rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                Detailed Analysis
              </h3>
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2 text-green-600 dark:text-green-400 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Positive Words ({result.positive.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.positive.length > 0 ? (
                    result.positive.map((word, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm"
                      >
                        {word}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">None detected</span>
                  )}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2 text-red-600 dark:text-red-400 flex items-center gap-2">
                  <TrendingDown className="w-4 h-4" />
                  Negative Words ({result.negative.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.negative.length > 0 ? (
                    result.negative.map((word, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full text-sm"
                      >
                        {word}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">None detected</span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <strong>Score:</strong> {result.score} | <strong>Comparative:</strong>{' '}
                {result.comparative.toFixed(4)} | <strong>Tokens:</strong> {result.tokens.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SentimentAnalyzer

