import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import RecommendationCard from '../components/RecommendationCard'
import { api } from '../lib/api'

const AIRecommendationPage = () => {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const fetchRecs = async () => {
      try {
        const resp = await api.get('/api/ai/recommend')
        
        // Handle the single recommendation object from the API
        const items = Array.isArray(resp.items) ? resp.items : []
        const list = items.map((item, idx) => ({
          id: `${resp.category}-${idx}`,
          type: resp.category === 'Trending' ? 'trending' : 'history', 
          confidence: Math.round((resp.confidence || 0.8) * 100),
          book: {
            id: item.book_id,
            title: item.title,
            author: item.author,
            category: resp.category || item.category || 'General',
            rating: 0,
            readingTime: '—',
            available: (item.quantity || 0) > 0,
            coverImage: item.image_url_m || '',
            isbn: item.isbn || '-',
          },
          reasons: [
            resp.category === 'Trending' ? 'This book is currently popular in the library' : `Based on your interest in ${resp.category || item.category}`,
            `Matching your borrowing patterns`
          ],
          insights: 'This book is currently available in stock.',
        }))
        
        setRecommendations(list)
        setLoading(false)
      } catch (err) {
        console.error('Failed to fetch recommendations:', err)
        setRecommendations([])
        setLoading(false)
      }
    }
    fetchRecs()
  }, [])

  const handleBorrow = async (book) => {
    if (!window.confirm(`Request to borrow "${book.title}"?`)) return

    try {
      setLoading(true)
      await api.post('/api/issue/request', { book_id: book.id })
      alert('Book requested successfully! Please wait for librarian approval.')
      
      // Update the recommendation list to show it's no longer available for this user
      setRecommendations(prev => prev.map(rec => {
        if (rec.book.id === book.id) {
          return { ...rec, book: { ...rec.book, available: false } }
        }
        return rec
      }))
    } catch (err) {
      console.error(err)
      alert('Failed to request book: ' + (err.response?.data?.message || err.message))
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetails = (book) => {
    alert(`Viewing details for "${book.title}"\n\nThis would navigate to the book details page with full information, reviews, and availability status.`)
  }

  const filteredRecommendations = filter === 'all' 
    ? recommendations 
    : recommendations.filter(rec => rec.type === filter)

  const filterOptions = [
    { value: 'all', label: 'All Recommendations', count: recommendations.length },
    { value: 'history', label: 'Based on History', count: recommendations.filter(r => r.type === 'history').length },
    { value: 'category', label: 'Category Match', count: recommendations.filter(r => r.type === 'category').length },
    { value: 'trending', label: 'Trending', count: recommendations.filter(r => r.type === 'trending').length },
    { value: 'similar', label: 'Similar Books', count: recommendations.filter(r => r.type === 'similar').length }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            AI Recommendations
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Personalized book recommendations powered by machine learning, based on your reading history, preferences, and trending patterns
          </p>
        </div>

        {/* AI Insights Summary */}
        <div className="mb-8 bg-linear-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">{recommendations.length}</div>
              <div className="text-sm text-gray-600">Total Recommendations</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">
                {recommendations.length ? Math.round(recommendations.reduce((acc, rec) => acc + rec.confidence, 0) / recommendations.length) : 0}%
              </div>
              <div className="text-sm text-gray-600">Avg. Confidence</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">
                {recommendations.filter(r => r.book.available).length}
              </div>
              <div className="text-sm text-gray-600">Available Now</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">
                {recommendations.filter(r => r.book.rating >= 4.5).length}
              </div>
              <div className="text-sm text-gray-600">Highly Rated (4.5+)</div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {filterOptions.map(option => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  filter === option.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {option.label} ({option.count})
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="text-lg text-gray-600">AI is analyzing your reading patterns...</span>
            </div>
          </div>
        ) : (
          <>
            {/* Recommendations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {filteredRecommendations.map(recommendation => (
                <RecommendationCard
                  key={recommendation.id}
                  recommendation={recommendation}
                  onBorrow={handleBorrow}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>

            {filteredRecommendations.length === 0 && (
              <div className="text-center py-12">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No recommendations found</h3>
                <p className="text-gray-500">Try adjusting your filters or check back later for new recommendations.</p>
              </div>
            )}
          </>
        )}

        {/* How AI Works */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">How AI Recommendations Work</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl"></span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Reading History</h4>
              <p className="text-sm text-gray-600">Analyzes your past borrowings, ratings, and reading patterns to understand your preferences.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl"></span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Category Preferences</h4>
              <p className="text-sm text-gray-600">Identifies your favorite genres and subjects to find similar content you'll enjoy.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl"></span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Popularity Trends</h4>
              <p className="text-sm text-gray-600">Considers what's trending among users with similar interests and academic backgrounds.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2026 Smart Library Management System. @SCET.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AIRecommendationPage
