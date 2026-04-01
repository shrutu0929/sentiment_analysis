# Sentiment Analysis App 🚀

A beautiful, modern React-based sentiment analysis application with advanced features and an attractive UI. Analyze text sentiment in real-time with comprehensive visualizations and statistics.

## ✨ Features

### 🎯 Core Functionality
- **Single Text Analysis**: Analyze individual text inputs for sentiment (positive, negative, neutral)
- **Batch Analysis**: Process multiple texts simultaneously
- **Real-time Results**: Instant sentiment analysis with detailed scores
- **Visual Charts**: Interactive pie charts and bar charts for data visualization

### 📊 Advanced Features
- **History Management**: Save and review all past analyses
- **Statistics Dashboard**: Comprehensive analytics with time-series charts
- **Export Functionality**: Download analysis results as JSON
- **Dark Mode**: Beautiful dark/light theme toggle
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### 🎨 UI/UX Highlights
- Modern glassmorphism design
- Smooth animations and transitions
- Gradient color schemes
- Intuitive navigation with tabs
- Sample text suggestions
- Progress indicators and loading states

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Beautiful chart library
- **Sentiment.js** - Sentiment analysis library
- **Lucide React** - Modern icon library
- **Date-fns** - Date utility library

## 📦 Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd SentimentAnanalysis
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 🚀 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📖 Usage Guide

### Single Text Analysis
1. Navigate to the "Single Analysis" tab
2. Enter or paste your text in the textarea
3. Click "Analyze Sentiment" or press `Ctrl+Enter`
4. View detailed results with charts and word breakdowns

### Batch Analysis
1. Go to the "Batch Analysis" tab
2. Add multiple text fields using the "Add Text" button
3. Enter texts in each field
4. Click "Analyze" to process all texts at once
5. View summary statistics and individual results

### History
1. Access the "History" tab
2. View all past analyses
3. Filter by sentiment type
4. Export or delete individual or all entries

### Statistics
1. Open the "Statistics" tab
2. View comprehensive analytics
3. Filter by time range (7 days, 30 days, 90 days, or all time)
4. Analyze trends with interactive charts

## 🎯 Key Components

- **SentimentAnalyzer**: Main single-text analysis component
- **BatchAnalyzer**: Multi-text batch processing
- **History**: Analysis history management
- **StatsDashboard**: Analytics and statistics
- **SentimentResult**: Result display component
- **SentimentChart**: Visualization components

## 💾 Data Storage

All analysis history is stored in browser localStorage, allowing you to:
- Access your history across sessions
- Export data for backup
- Clear history when needed

## 🎨 Customization

The app uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Theme in `src/index.css`
- Component styles in individual component files

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork, modify, and enhance this project!

## 📧 Support

For issues or questions, please check the code comments or create an issue in your repository.

---

**Built with ❤️ using React and modern web technologies**

