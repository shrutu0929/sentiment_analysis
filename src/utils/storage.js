const STORAGE_KEY = 'sentiment_analysis_history'

export const saveToHistory = (analysis) => {
  const history = getHistory()
  const newHistory = [analysis, ...history].slice(0, 100) // Keep last 100 analyses
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory))
  return newHistory
}

export const getHistory = () => {
  try {
    const history = localStorage.getItem(STORAGE_KEY)
    return history ? JSON.parse(history) : []
  } catch (error) {
    console.error('Error reading history:', error)
    return []
  }
}

export const clearHistory = () => {
  localStorage.removeItem(STORAGE_KEY)
  return []
}

export const deleteFromHistory = (timestamp) => {
  const history = getHistory()
  const filtered = history.filter((item) => item.timestamp !== timestamp)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
  return filtered
}

