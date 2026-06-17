import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import ReportCard from '../components/ReportCard'
import ExportButton from '../components/ExportButton'
import { api } from '../lib/api'
import { getUser } from '../lib/auth'

const ReportsPage = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState('today')
  const [reports, setReports] = useState({})

  const periods = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' }
  ]

  const buildReports = (server) => {
    const today = new Date().toISOString()
    const base = {
      dailySummary: {
        type: 'daily-summary',
        issued: server.totalIssuedToday || 0,
        returned: 0,
        newUsers: 0,
        activeUsers: 0,
        lastUpdated: today
      },
      overdueBooks: {
        type: 'overdue-books',
        books: [],
        lastUpdated: today
      },
      fineCollection: {
        type: 'fine-collection',
        collected: Number(server.fineCollectedToday || 0),
        pending: 0,
        transactions: 0,
        collectionRate: 0,
        lastUpdated: today
      },
      demandPrediction: {
        type: 'demand-prediction',
        totalDemand: 0,
        avgConfidence: 0,
        categories: [],
        lastUpdated: today
      }
    }
    return {
      today: base,
      week: base,
      month: base,
      quarter: base
    }
  }

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.get('/api/reports/generate')
        setReports(buildReports(data))
        setLoading(false)
      } catch {
        setReports(buildReports({}))
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleExport = (reportName, data) => {
    console.log(`Exporting ${reportName}:`, data)
    // The ExportButton component will handle the actual file download
  }

  const handleExportAll = async () => {
    const reportData = reports[selectedPeriod]
    if (!reportData) return

    const allData = {
      period: selectedPeriod,
      generatedAt: new Date().toISOString(),
      reports: reportData
    }

    // Create CSV content
    const csvContent = generateCSV(allData)
    
    // Download file
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    const ts = new Date(allData.generatedAt).toISOString().replace(/[:.]/g, '-')
    a.download = `library_reports_${selectedPeriod}_${ts}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  const generateCSV = (data) => {
    let csv = `Library Management Reports - ${data.period}\n`
    csv += `Generated: ${new Date(data.generatedAt).toLocaleString()}\n\n`

    // Daily Summary
    if (data.reports.dailySummary) {
      const ds = data.reports.dailySummary
      csv += `Daily Summary\n`
      csv += `Books Issued,${ds.issued}\n`
      csv += `Books Returned,${ds.returned}\n`
      csv += `New Users,${ds.newUsers}\n`
      csv += `Active Users,${ds.activeUsers}\n\n`
    }

    // Fine Collection
    if (data.reports.fineCollection) {
      const fc = data.reports.fineCollection
      csv += `Fine Collection\n`
      csv += `Collected,$${fc.collected.toFixed(2)}\n`
      csv += `Pending,$${fc.pending.toFixed(2)}\n`
      csv += `Transactions,${fc.transactions}\n`
      csv += `Collection Rate,${fc.collectionRate}%\n\n`
    }

    // Overdue Books
    if (data.reports.overdueBooks && data.reports.overdueBooks.books) {
      csv += `Overdue Books\n`
      csv += `Title,User,Days Overdue,Fine\n`
      data.reports.overdueBooks.books.forEach(book => {
        csv += `"${book.title}","${book.user}",${book.daysOverdue},$${book.fine.toFixed(2)}\n`
      })
      csv += '\n'
    }

    return csv
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <svg className="animate-spin -ml-1 mr-3 h-8 w-8 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-lg text-gray-600 mt-4">Generating reports...</p>
            <p className="text-sm text-gray-500 mt-2">Collecting data from all library systems</p>
          </div>
        </div>
      </div>
    )
  }

  const currentReports = reports[selectedPeriod] || {}

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Library Reports
            </h1>
            <p className="text-lg text-gray-600">
              Comprehensive analytics and insights for library management
            </p>
          </div>
          <div className="flex gap-3">
            <ExportButton 
              onExport={handleExportAll}
              label="Export All Reports"
              size="large"
            />
          </div>
        </div>

        {/* Period Selector */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Report Period</h3>
            <div className="flex gap-2">
              {periods.map(period => (
                <button
                  key={period.value}
                  onClick={() => setSelectedPeriod(period.value)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    selectedPeriod === period.value
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {period.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Daily Issue / Return Report */}
          <ReportCard
            title="Daily Issue / Return Report"
            description="Summary of books issued and returned"
            data={currentReports.dailySummary}
            icon=""
            color="blue"
            onExport={(title, data) => handleExport(title, data)}
          />

          {/* Overdue Books Report */}
          <ReportCard
            title="Overdue Books Report"
            description="Books currently overdue with fine details"
            data={currentReports.overdueBooks}
            icon=""
            color="red"
            onExport={(title, data) => handleExport(title, data)}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Fine Collection Report */}
          <ReportCard
            title="Fine Collection Report"
            description="Revenue from fines and payment status"
            data={currentReports.fineCollection}
            icon=""
            color="green"
            onExport={(title, data) => handleExport(title, data)}
          />

          {/* Demand Prediction Report */}
          <ReportCard
            title="Demand Prediction Report"
            description="AI-powered demand forecasting insights"
            data={currentReports.demandPrediction}
            icon=""
            color="purple"
            onExport={(title, data) => handleExport(title, data)}
          />
        </div>

        {/* Summary Statistics */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {currentReports.dailySummary?.issued || 0}
              </div>
              <div className="text-sm text-gray-600">Total Books Issued</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                ${currentReports.fineCollection?.collected?.toFixed(2) || '0.00'}
              </div>
              <div className="text-sm text-gray-600">Fines Collected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {currentReports.overdueBooks?.books?.length || 0}
              </div>
              <div className="text-sm text-gray-600">Overdue Books</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {currentReports.dailySummary?.activeUsers || 0}
              </div>
              <div className="text-sm text-gray-600">Active Users</div>
            </div>
          </div>
        </div>

        {/* Report Information */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">📋 Report Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-blue-800 mb-2">Available Reports:</h4>
              <ul className="space-y-1 text-sm text-blue-700">
                <li>• Daily Issue / Return - Track book circulation</li>
                <li>• Overdue Books - Monitor late returns and fines</li>
                <li>• Fine Collection - Revenue and payment tracking</li>
                <li>• Demand Prediction - AI-powered forecasting</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-blue-800 mb-2">Export Options:</h4>
              <ul className="space-y-1 text-sm text-blue-700">
                <li>• Individual report export (CSV format)</li>
                <li>• Combined reports export</li>
                <li>• Automated daily/weekly/monthly reports</li>
                <li>• Custom date range reports</li>
              </ul>
            </div>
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

export default ReportsPage
