import { useState } from 'react'
import { Send, Download, Plus, X, FileText } from 'lucide-react'
import { analyzeSentiment } from '../utils/sentimentAnalysis'
import { saveToHistory } from '../utils/storage'

const BatchAnalyzer = () => {
  const [texts, setTexts] = useState([''])
  const [results, setResults] = useState([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const addTextField = () => {
    setTexts([...texts, ''])
  }

  const removeTextField = (index) => {
    if (texts.length > 1) {
      setTexts(texts.filter((_, i) => i !== index))
    }
  }

  const updateText = (index, value) => {
    const newTexts = [...texts]
    newTexts[index] = value
    setTexts(newTexts)
  }

  const handleAnalyze = () => {
    const validTexts = texts.filter((t) => t.trim())
    if (validTexts.length === 0) return

    setIsAnalyzing(true)
    setTimeout(() => {
      const analyses = validTexts.map((text) => {
        const analysis = analyzeSentiment(text)
        if (analysis) {
          saveToHistory(analysis)
        }
        return analysis
      })
      setResults(analyses.filter((r) => r !== null))
      setIsAnalyzing(false)
    }, 500)
  }

  const handleClear = () => {
    setTexts([''])
    setResults([])
  }

  const handleExport = () => {
    if (results.length === 0) return
    const dataStr = JSON.stringify(results, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `batch-sentiment-analysis-${Date.now()}.json`
    link.click()
  }

  const getSummary = () => {
    if (results.length === 0) return null
    const positive = results.filter((r) => r.label === 'positive').length
    const negative = results.filter((r) => r.label === 'negative').length
    const neutral = results.filter((r) => r.label === 'neutral').length
    return { total: results.length, positive, negative, neutral }
  }

  const summary = getSummary()

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="glass-effect rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Batch Sentiment Analysis
          </h2>
          <button
            onClick={addTextField}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Text
          </button>
        </div>

        <div className="space-y-3">
          {texts.map((text, index) => (
            <div key={index} className="flex gap-2">
              <div className="flex-1">
                <textarea
                  value={text}
                  onChange={(e) => updateText(index, e.target.value)}
                  placeholder={`Text ${index + 1} - Enter text to analyze...`}
                  className="w-full h-24 px-4 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                />
              </div>
              {texts.length > 1 && (
                <button
                  onClick={() => removeTextField(index)}
                  className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors self-start"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-4">
          <button
            onClick={handleAnalyze}
            disabled={texts.every((t) => !t.trim()) || isAnalyzing}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
          >
            <Send className="w-5 h-5" />
            {isAnalyzing ? 'Analyzing...' : `Analyze ${texts.filter((t) => t.trim()).length} Text(s)`}
          </button>
          <button
            onClick={handleClear}
            className="px-6 py-3 bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="glass-effect rounded-xl p-4 shadow-lg">
          <h3 className="text-lg font-bold mb-3 text-gray-800 dark:text-white">Summary</h3>
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800 dark:text-white">
                {summary.total}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {summary.positive}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Positive</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                {summary.negative}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Negative</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600 dark:text-gray-400">
                {summary.neutral}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Neutral</div>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">Results</h3>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export Results
            </button>
          </div>
          {results.map((result, index) => (
            <div
              key={index}
              className="glass-effect rounded-xl p-4 shadow-lg card-hover"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Text {index + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className={`text-lg font-bold capitalize ${
                        result.label === 'positive'
                          ? 'text-green-600 dark:text-green-400'
                          : result.label === 'negative'
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}>
                        {result.label}
                      </span>
                      <span className="text-2xl">{result.emoji}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-800 dark:text-white">
                    {result.percentage.toFixed(1)}%
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Score: {result.score}</div>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 italic bg-gray-50 dark:bg-slate-800/50 p-2 rounded">
                "{result.text}"
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default BatchAnalyzer

