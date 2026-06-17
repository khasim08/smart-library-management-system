import React from 'react'
import ExportButton from './ExportButton'

const ReportCard = ({ title, description, data, icon, color = 'blue', onExport }) => {
  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        icon: 'bg-blue-100 text-blue-600',
        title: 'text-blue-900'
      },
      green: {
        bg: 'bg-green-50',
        border: 'border-green-200',
        icon: 'bg-green-100 text-green-600',
        title: 'text-green-900'
      },
      red: {
        bg: 'bg-red-50',
        border: 'border-red-200',
        icon: 'bg-red-100 text-red-600',
        title: 'text-red-900'
      },
      purple: {
        bg: 'bg-purple-50',
        border: 'border-purple-200',
        icon: 'bg-purple-100 text-purple-600',
        title: 'text-purple-900'
      },
      yellow: {
        bg: 'bg-yellow-50',
        border: 'border-yellow-200',
        icon: 'bg-yellow-100 text-yellow-600',
        title: 'text-yellow-900'
      }
    }
    return colorMap[color] || colorMap.blue
  }

  const colorClasses = getColorClasses(color)

  const renderReportContent = () => {
    if (!data) return null

    switch (data.type) {
      case 'daily-summary':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{data.issued}</div>
                <div className="text-sm text-gray-600">Books Issued</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{data.returned}</div>
                <div className="text-sm text-gray-600">Books Returned</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{data.newUsers}</div>
                <div className="text-sm text-gray-600">New Users</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{data.activeUsers}</div>
                <div className="text-sm text-gray-600">Active Users</div>
              </div>
            </div>
          </div>
        )

      case 'overdue-books':
        return (
          <div className="space-y-3">
            {data.books?.slice(0, 5).map((book, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{book.title}</div>
                  <div className="text-sm text-gray-600">{book.user} • {book.daysOverdue} days overdue</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-red-600">${book.fine.toFixed(2)}</div>
                  <div className="text-xs text-gray-500">fine</div>
                </div>
              </div>
            ))}
            {data.books?.length > 5 && (
              <div className="text-center text-sm text-gray-600 pt-2">
                ... and {data.books.length - 5} more
              </div>
            )}
          </div>
        )

      case 'fine-collection':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-xl font-bold text-gray-900">${data.collected.toFixed(2)}</div>
                <div className="text-sm text-gray-600">Collected</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-xl font-bold text-gray-900">${data.pending.toFixed(2)}</div>
                <div className="text-sm text-gray-600">Pending</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-xl font-bold text-gray-900">{data.transactions}</div>
                <div className="text-sm text-gray-600">Transactions</div>
              </div>
            </div>
            <div className="p-3 bg-white rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Collection Rate</span>
                <span className="text-sm font-semibold text-green-600">{data.collectionRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-green-600 h-2 rounded-full" 
                  style={{ width: `${data.collectionRate}%` }}
                ></div>
              </div>
            </div>
          </div>
        )

      case 'demand-prediction':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-xl font-bold text-gray-900">{data.totalDemand}</div>
                <div className="text-sm text-gray-600">Total Demand</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-xl font-bold text-gray-900">{data.avgConfidence}%</div>
                <div className="text-sm text-gray-600">Avg. Confidence</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-700">Top Categories:</div>
              {data.categories?.slice(0, 3).map((cat, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-white rounded">
                  <span className="text-sm text-gray-900">{cat.name}</span>
                  <span className="text-sm font-semibold text-gray-900">{cat.demand}</span>
                </div>
              ))}
            </div>
          </div>
        )

      default:
        return (
          <div className="p-4 bg-white rounded-lg">
            <p className="text-gray-600">Report data will be displayed here</p>
          </div>
        )
    }
  }

  return (
    <div className={`${colorClasses.bg} ${colorClasses.border} border rounded-lg shadow-md overflow-hidden`}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className={`w-10 h-10 ${colorClasses.icon} rounded-full flex items-center justify-center mr-3`}>
              <span className="text-xl">{icon}</span>
            </div>
            <div>
              <h3 className={`text-lg font-semibold ${colorClasses.title}`}>{title}</h3>
              <p className="text-sm text-gray-600">{description}</p>
            </div>
          </div>
          {onExport && (
            <ExportButton 
              onExport={() => onExport(title, data)}
              label="Export"
              size="small"
            />
          )}
        </div>

        {/* Report Content */}
        <div className="mt-4">
          {renderReportContent()}
        </div>

        {/* Footer */}
        {data && data.lastUpdated && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center text-xs text-gray-500">
              <span>Last updated: {new Date(data.lastUpdated).toLocaleString()}</span>
              {data.type && (
                <span className="px-2 py-1 bg-white rounded-full">
                  {data.type.replace('-', ' ')}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ReportCard
