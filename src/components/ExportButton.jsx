import React, { useState } from 'react'

const ExportButton = ({ onExport, label = 'Export', size = 'medium', format = 'csv' }) => {
  const [loading, setLoading] = useState(false)

  const getSizeClasses = (size) => {
    switch (size) {
      case 'small':
        return 'px-3 py-1 text-sm'
      case 'large':
        return 'px-6 py-3 text-base'
      default:
        return 'px-4 py-2 text-sm'
    }
  }

  const handleExport = async () => {
    setLoading(true)
    
    try {
      if (onExport) {
        await onExport()
      } else {
        // Default export functionality
        await simulateExport()
      }
    } catch (error) {
      console.error('Export failed:', error)
      alert('Export failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const simulateExport = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate file download
        const data = `Sample export data\nGenerated on: ${new Date().toLocaleString()}`
        const blob = new Blob([data], { type: 'text/csv' })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `report_${Date.now()}.${format}`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        window.URL.revokeObjectURL(url)
        resolve()
      }, 1500)
    })
  }

  return (
    <button
      onClick={handleExport}
      disabled={loading}
      className={`inline-flex items-center font-medium rounded-md transition-all duration-200 ${
        getSizeClasses(size)
      } ${
        loading
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
          : 'bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
      }`}
    >
      {loading ? (
        <>
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Exporting...
        </>
      ) : (
        <>
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          {label}
        </>
      )}
    </button>
  )
}

export default ExportButton
