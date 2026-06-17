import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { api } from '../lib/api'

const DemandPredictionPage = () => {
  const [loading, setLoading] = useState(true)
  const [predictionData, setPredictionData] = useState(null)

  useEffect(() => {
    const fetchPredictions = async () => {
      setLoading(true)
      try {
        console.log('Fetching predictions and books...')
        const [pred, booksResp] = await Promise.all([
          api.post('/api/ai/predictDemand', {}),
          api.get('/api/books/search'),
        ])
        
        console.log('API Response pred:', pred)
        console.log('API Response booksResp:', booksResp)

        const results = Array.isArray(pred.results) ? pred.results : []
        const history = Array.isArray(pred.history) ? pred.history : []
        const aiInsights = pred.insights || { findings: [], actions: [] }

        const bookIndex = new Map((booksResp.results || []).map(b => [b.book_id, b]))
        console.log('Mapped book index size:', bookIndex.size)

        const topDemandBooks = results
          .sort((a, b) => (b.predicted_demand || 0) - (a.predicted_demand || 0))
          .slice(0, 10)
          .map(r => {
            const b = bookIndex.get(r.book_id) || {}
            return {
              title: b.title || `Book #${r.book_id}`,
              predictedDemand: parseFloat(r.predicted_demand || 0).toFixed(1),
              confidence: Math.round((r.confidence || 0) * 100),
              trend: r.trend || 'stable',
              stock: r.stock || 0,
              totalBorrows: r.total_borrows || 0
            }
          })
        
        console.log('Processed topDemandBooks count:', topDemandBooks.length)

        const catMap = new Map()
        for (const r of results) {
          const b = bookIndex.get(r.book_id) || {}
          const cat = b.category || 'General'
          if (!catMap.has(cat)) catMap.set(cat, [])
          catMap.get(cat).push(r)
        }
        
        const categoryData = Array.from(catMap.entries()).map(([category, arr]) => {
          const demand = arr.reduce((acc, x) => acc + (x.predicted_demand || 0), 0)
          const confidence = Math.round((arr.reduce((acc, x) => acc + (x.confidence || 0), 0) / arr.length) * 100)
          
          const increasing = arr.filter(x => x.trend === 'increasing').length
          const decreasing = arr.filter(x => x.trend === 'decreasing').length
          let growth = 'Stable'
          if (increasing > decreasing) growth = '+ Increasing'
          else if (decreasing > increasing) growth = '- Decreasing'
          
          return { category, demand: demand.toFixed(1), growth, confidence }
        })

        setPredictionData({ categoryData, topDemandBooks, history, aiInsights })
        console.log('Prediction data state updated successfully.')
      } catch (err) {
        console.error('Error fetching predictions:', err)
        setPredictionData({ 
          categoryData: [], 
          topDemandBooks: [], 
          history: [], 
          aiInsights: { findings: [], actions: [] } 
        })
      } finally {
        setLoading(false)
      }
    }
    fetchPredictions()
  }, [])

  const getConfidenceColor = (confidence) => {
    if (confidence >= 85) return 'text-green-600'
    if (confidence >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getGrowthColor = (growth) => {
    if (growth.includes('+') || growth.includes('Increasing')) return 'text-green-600'
    if (growth.includes('-') || growth.includes('Decreasing')) return 'text-red-600'
    return 'text-gray-600'
  }

  // Generate Dynamic Insights
  const insights = predictionData?.aiInsights || { findings: [], actions: [] }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <svg className="animate-spin -ml-1 mr-3 h-12 w-12 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-lg text-gray-600 mt-4">AI is analyzing demand patterns...</p>
            <p className="text-sm text-gray-500 mt-2">Processing historical data and trends</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Top High-Demand Books
          </h1>
          <p className="text-lg text-gray-600">
            AI-powered forecasting based on your library's borrowing and return history
          </p>
        </div>

        {/* Simplified High-Demand List */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-100 bg-linear-to-r from-blue-600 to-indigo-700">
            <h3 className="text-xl font-bold text-white">Recommended Inventory Priority</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {predictionData.topDemandBooks.length > 0 ? (
              predictionData.topDemandBooks.map((book, index) => (
                <div key={index} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-lg font-bold text-blue-600 mr-4 shrink-0">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-1">{book.title}</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                          <div className="bg-green-50 px-3 py-2 rounded-md">
                            <p className="text-xs text-green-600 uppercase font-bold tracking-wider">Current Stock</p>
                            <p className="text-sm font-semibold text-green-900">{book.stock} available</p>
                          </div>
                          <div className="bg-purple-50 px-3 py-2 rounded-md">
                            <p className="text-xs text-purple-600 uppercase font-bold tracking-wider">Total Borrows</p>
                            <p className="text-sm font-semibold text-purple-900">{book.totalBorrows} historical</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-gray-500 italic">
                {loading ? 'AI is processing patterns...' : 'No high-demand patterns detected yet.'}
              </div>
            )}
          </div>
        </div>

        {/* AI Analysis Summary */}
        <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-6">
          <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center">
            <span className="mr-2">🧠</span> AI Strategic Insights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <ul className="space-y-2">
              {insights.findings.length > 0 ? (
                insights.findings.map((f, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-blue-400 mr-2">•</span>
                    <span className="text-blue-800">{f}</span>
                  </li>
                ))
              ) : (
                <li className="text-blue-400">AI is analyzing historical data...</li>
              )}
            </ul>
            <ul className="space-y-2">
              {insights.actions.length > 0 ? (
                insights.actions.map((a, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-blue-800 font-medium">{a}</span>
                  </li>
                ))
              ) : (
                <li className="text-blue-400">Generating strategic actions...</li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2024 Smart Library Management System. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default DemandPredictionPage
