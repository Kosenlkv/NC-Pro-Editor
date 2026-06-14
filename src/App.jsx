import { useState, useMemo } from 'react'

const MOCK_TRENDS = [
  { id: 1, topic: 'ChatGPT Prompts for Small Business Owners', category: 'AI', score: 95, volume: 'High', questions: ['How to use AI for marketing?', 'Best ChatGPT prompts for sales?'] },
  { id: 2, topic: 'Zero-Waste Kitchen Transition Guide', category: 'Sustainability', score: 82, volume: 'Medium', questions: ['How to start zero waste?', 'Best plastic-free kitchen tools?'] },
  { id: 3, topic: 'Remote Work Ergonomics for Beginners', category: 'Health', score: 78, volume: 'Medium', questions: ['How to set up a home office?', 'Best ergonomic chairs for back pain?'] },
  { id: 4, topic: 'Budget Travel Planning in 2025', category: 'Finance', score: 88, volume: 'High', questions: ['How to travel on a budget?', 'Cheapest countries to visit in Europe?'] },
  { id: 5, topic: 'Vegan Meal Prep for Busy Professionals', category: 'Health', score: 91, volume: 'High', questions: ['How to meal prep as a vegan?', 'Easy vegan lunch ideas for work?'] },
  { id: 6, topic: 'Cryptocurrency Taxation Guide', category: 'Finance', score: 74, volume: 'Medium', questions: ['How is crypto taxed?', 'Do I need to report crypto trades?'] },
]

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTrends = useMemo(() => {
    if (!searchQuery) return MOCK_TRENDS
    return MOCK_TRENDS.filter(trend =>
      trend.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trend.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery])

  const handleSearch = (e) => {
    e.preventDefault()
    setSearchQuery(searchTerm)
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>PDF Trend Lab</h1>
        <p>Find winning PDF guide ideas using real-time search data</p>
      </header>

      <main className="main-content">
        <form className="search-section" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for a niche (e.g. Health, AI, Finance)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Analyze Trends</button>
        </form>

        <section className="results-section">
          <h2>Trending Opportunities</h2>
          <div className="trends-grid">
            {filteredTrends.length > 0 ? (
              filteredTrends.map(trend => (
                <div key={trend.id} className="trend-card">
                  <div className="trend-header">
                    <span className="category-tag">{trend.category}</span>
                    <span className="score-tag">Score: {trend.score}</span>
                  </div>
                  <h3>{trend.topic}</h3>
                  <div className="trend-details">
                    <p><strong>Search Volume:</strong> {trend.volume}</p>
                    <p><strong>Trending Questions:</strong></p>
                    <ul>
                      {trend.questions.map((q, idx) => <li key={idx}>{q}</li>)}
                    </ul>
                  </div>
                  <button className="create-btn">Create Guide Idea</button>
                </div>
              ))
            ) : (
              <p className="no-results">No trends found for "{searchQuery}". Try another search.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
