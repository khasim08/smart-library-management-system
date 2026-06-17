import React from 'react'
import BookPreview from './BookPreview'
import ConfidenceBar from './ConfidenceBar'

const RecommendationCard = ({ recommendation, onBorrow, onViewDetails }) => {
  const { book, confidence, reasons, type } = recommendation

  const getTypeIcon = (type) => {
    switch (type) {
      case 'history':
        return ''
      case 'category':
        return ''
      case 'trending':
        return ''
      case 'similar':
        return ''
      default:
        return ''
    }
  }

  const getTypeLabel = (type) => {
    switch (type) {
      case 'history':
        return 'Based on Your Reading History'
      case 'category':
        return 'Category Preference Match'
      case 'trending':
        return 'Trending in Your Field'
      case 'similar':
        return 'Similar Books You Liked'
      default:
        return 'AI Recommendation'
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'history':
        return 'bg-blue-100 text-blue-800'
      case 'category':
        return 'bg-green-100 text-green-800'
      case 'trending':
        return 'bg-red-100 text-red-800'
      case 'similar':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Header with recommendation type */}
      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <span className="text-2xl mr-2">{getTypeIcon(type)}</span>
            <div>
              <h3 className="font-semibold text-gray-900">{getTypeLabel(type)}</h3>
              <p className="text-sm text-gray-600">Personalized for you</p>
            </div>
          </div>
          <span className={`px-3 py-1 text-xs font-medium rounded-full ${getTypeColor(type)}`}>
            AI Powered
          </span>
        </div>
        
        {/* Confidence Bar */}
        <ConfidenceBar confidence={confidence} />
      </div>

      {/* Book Preview */}
      <div className="p-4">
        <BookPreview 
          book={book} 
          onBorrow={onBorrow}
          onViewDetails={onViewDetails}
        />
      </div>

      {/* Recommendation Reasons */}
      {reasons && reasons.length > 0 && (
        <div className="p-4 bg-blue-50 border-t border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-2 text-sm">Why you'll like this:</h4>
          <ul className="space-y-1">
            {reasons.map((reason, index) => (
              <li key={index} className="text-sm text-blue-800 flex items-start">
                <span className="mr-2">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Additional Insights */}
      {recommendation.insights && (
        <div className="p-4 bg-yellow-50 border-t border-yellow-200">
          <h4 className="font-semibold text-yellow-900 mb-2 text-sm">AI Insights:</h4>
          <p className="text-sm text-yellow-800">{recommendation.insights}</p>
        </div>
      )}
    </div>
  )
}

export default RecommendationCard
