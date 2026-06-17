import React from 'react'

const ConfidenceBar = ({ confidence, label = "AI Confidence" }) => {
  const getConfidenceColor = (score) => {
    if (score >= 80) return 'bg-green-500'
    if (score >= 60) return 'bg-yellow-500'
    if (score >= 40) return 'bg-orange-500'
    return 'bg-red-500'
  }

  const getConfidenceText = (score) => {
    if (score >= 80) return 'Very High'
    if (score >= 60) return 'High'
    if (score >= 40) return 'Medium'
    return 'Low'
  }

  const getConfidenceTextColor = (score) => {
    if (score >= 80) return 'text-green-700'
    if (score >= 60) return 'text-yellow-700'
    if (score >= 40) return 'text-orange-700'
    return 'text-red-700'
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className={`text-sm font-semibold ${getConfidenceTextColor(confidence)}`}>
          {getConfidenceText(confidence)} ({confidence}%)
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-500 ease-out ${getConfidenceColor(confidence)}`}
          style={{ width: `${confidence}%` }}
        ></div>
      </div>
    </div>
  )
}

export default ConfidenceBar
