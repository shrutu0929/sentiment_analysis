import { useState } from 'react'
import { Moon, Sun, Sparkles } from 'lucide-react'
import SentimentAnalyzer from './components/SentimentAnalyzer'
import History from './components/History'
import BatchAnalyzer from './components/BatchAnalyzer'
import StatsDashboard from './components/StatsDashboard'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeTab, setActiveTab] = useState('analyze')

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark' : ''}`}>
      {/* Header */}
      <header className="glass-effect sticky top-0 z-50 shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">Sentiment Analysis</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">AI-Powered Text Emotion Detection</p>
              </div>
            </div>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {[
            { id: 'analyze', label: '📝 Single Analysis' },
            { id: 'batch', label: '📊 Batch Analysis' },
            { id: 'history', label: '📜 History' },
            { id: 'stats', label: '📈 Statistics' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === 'analyze' && <SentimentAnalyzer />}
          {activeTab === 'batch' && <BatchAnalyzer />}
          {activeTab === 'history' && <History />}
          {activeTab === 'stats' && <StatsDashboard />}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 py-6 text-center text-gray-600 dark:text-gray-400">
        <p>Built with React & Vite • Powered by Sentiment Analysis</p>
      </footer>
    </div>
  )
}

export default App

