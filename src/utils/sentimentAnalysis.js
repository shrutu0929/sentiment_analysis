import Sentiment from 'sentiment'

const sentiment = new Sentiment()

export const analyzeSentiment = (text) => {
  if (!text || text.trim().length === 0) {
    return null
  }

  const result = sentiment.analyze(text)
  
  // Calculate sentiment score
  const score = result.score
  const comparative = result.comparative
  
  // Determine sentiment label
  let label = 'neutral'
  let emoji = '😐'
  let color = 'gray'
  
  if (comparative > 0.1) {
    label = 'positive'
    emoji = '😊'
    color = 'green'
  } else if (comparative < -0.1) {
    label = 'negative'
    emoji = '😞'
    color = 'red'
  }
  
  // Calculate percentage (normalize to 0-100)
  const percentage = Math.min(Math.max((comparative + 1) * 50, 0), 100)
  
  return {
    text,
    score,
    comparative,
    label,
    emoji,
    color,
    percentage,
    words: result.words,
    positive: result.positive,
    negative: result.negative,
    tokens: result.tokens,
    timestamp: new Date().toISOString(),
  }
}

export const getSentimentColor = (label) => {
  const colors = {
    positive: 'green',
    negative: 'red',
    neutral: 'gray',
  }
  return colors[label] || 'gray'
}

export const getSentimentEmoji = (label) => {
  const emojis = {
    positive: '😊',
    negative: '😞',
    neutral: '😐',
  }
  return emojis[label] || '😐'
}

