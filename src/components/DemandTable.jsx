import React, { useState } from 'react'

const DemandTable = ({ data, title = "High-Demand Books Prediction" }) => {
  const [sortField, setSortField] = useState('predictedDemand')
  const [sortDirection, setSortDirection] = useState('desc')

  // Mock demand data
  const mockData = [
    {
      id: 1,
      title: 'Introduction to Artificial Intelligence',
      author: 'Khasim Smith',
      category: 'Science',
      currentStock: 5,
      predictedDemand: 28,
      confidence: 92,
      trend: 'up',
      recommendation: 'Increase stock by 20 copies'
    },
    {
      id: 2,
      title: 'Machine Learning for Beginners',
      author: 'Sarah Khasimson',
      category: 'Technology',
      currentStock: 8,
      predictedDemand: 25,
      confidence: 88,
      trend: 'up',
      recommendation: 'Increase stock by 15 copies'
    },
    {
      id: 3,
      title: 'Business Strategy Guide',
      author: 'Michael Roberts',
      category: 'Business',
      currentStock: 12,
      predictedDemand: 22,
      confidence: 85,
      trend: 'stable',
      recommendation: 'Maintain current stock levels'
    },
    {
      id: 4,
      title: 'Data Science Fundamentals',
      author: 'Emily Chen',
      category: 'Science',
      currentStock: 3,
      predictedDemand: 20,
      confidence: 90,
      trend: 'up',
      recommendation: 'Urgent: Increase stock by 15 copies'
    },
    {
      id: 5,
      title: 'Clean Code',
      author: 'Robert Martin',
      category: 'Technology',
      currentStock: 15,
      predictedDemand: 18,
      confidence: 78,
      trend: 'down',
      recommendation: 'Reduce stock by 3 copies'
    },
    {
      id: 6,
      title: 'Advanced JavaScript',
      author: 'Lisa Thompson',
      category: 'Technology',
      currentStock: 7,
      predictedDemand: 16,
      confidence: 82,
      trend: 'up',
      recommendation: 'Increase stock by 8 copies'
    },
    {
      id: 7,
      title: 'Modern Art History',
      author: 'David Wilson',
      category: 'Arts',
      currentStock: 10,
      predictedDemand: 12,
      confidence: 70,
      trend: 'stable',
      recommendation: 'Maintain current stock levels'
    },
    {
      id: 8,
      title: 'Educational Psychology',
      author: 'Maria Garcia',
      category: 'Education',
      currentStock: 6,
      predictedDemand: 14,
      confidence: 75,
      trend: 'up',
      recommendation: 'Increase stock by 6 copies'
    }
  ]

  const tableData = data || mockData

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const sortedData = [...tableData].sort((a, b) => {
    let aValue = a[sortField]
    let bValue = b[sortField]

    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase()
      bValue = bValue.toLowerCase()
    }

    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })

  const getConfidenceColor = (confidence) => {
    if (confidence >= 85) return 'bg-green-100 text-green-800'
    if (confidence >= 70) return 'bg-yellow-100 text-yellow-800'
    return 'bg-red-100 text-red-800'
  }

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return ''
      case 'down':
        return ''
      default:
        return ''
    }
  }

  const getDemandLevel = (current, predicted) => {
    const ratio = predicted / current
    if (ratio > 2) return { color: 'text-red-600', label: 'Critical' }
    if (ratio > 1.5) return { color: 'text-orange-600', label: 'High' }
    if (ratio > 1.2) return { color: 'text-yellow-600', label: 'Moderate' }
    return { color: 'text-green-600', label: 'Normal' }
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600 mt-1">AI-powered demand forecasting for next 30 days</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th 
                onClick={() => handleSort('title')}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center">
                  Book Title
                  {sortField === 'title' && (
                    <span className="ml-1">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th 
                onClick={() => handleSort('predictedDemand')}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center">
                  Predicted Demand
                  {sortField === 'predictedDemand' && (
                    <span className="ml-1">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Current Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Demand Level
              </th>
              <th 
                onClick={() => handleSort('confidence')}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center">
                  Confidence
                  {sortField === 'confidence' && (
                    <span className="ml-1">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trend
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Recommendation
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedData.map((book) => {
              const demandLevel = getDemandLevel(book.currentStock, book.predictedDemand)
              return (
                <tr key={book.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{book.title}</div>
                      <div className="text-sm text-gray-500">{book.author}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                      {book.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-gray-900">{book.predictedDemand}</div>
                    <div className="text-xs text-gray-500">next 30 days</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{book.currentStock}</div>
                    <div className="text-xs text-gray-500">copies</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm font-semibold ${demandLevel.color}`}>
                      {demandLevel.label}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getConfidenceColor(book.confidence)}`}>
                      {book.confidence}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-lg">
                      {getTrendIcon(book.trend)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{book.recommendation}</div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Summary Statistics */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {sortedData.filter(book => getDemandLevel(book.currentStock, book.predictedDemand).label === 'Critical').length}
            </div>
            <div className="text-xs text-gray-600">Critical Demand</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-orange-600">
              {sortedData.filter(book => getDemandLevel(book.currentStock, book.predictedDemand).label === 'High').length}
            </div>
            <div className="text-xs text-gray-600">High Demand</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {Math.round(sortedData.reduce((acc, book) => acc + book.confidence, 0) / sortedData.length)}%
            </div>
            <div className="text-xs text-gray-600">Avg. Confidence</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-blue-600">
              {sortedData.reduce((acc, book) => acc + book.predictedDemand, 0)}
            </div>
            <div className="text-xs text-gray-600">Total Predicted Demand</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DemandTable
