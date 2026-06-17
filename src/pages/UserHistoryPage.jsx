import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import HistoryTable from '../components/HistoryTable'
import StatusBadge from '../components/StatusBadge'
import { api } from '../lib/api'

const UserHistoryPage = () => {
  const [loading, setLoading] = useState(true)
  const [historyData, setHistoryData] = useState(null)
  const [stats, setStats] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.get('/api/history/userHistory')
        const history = (data.history || []).map(r => ({
          id: r.record_id,
          title: r.title,
          author: r.author,
          isbn: '-',
          category: r.category || 'General',
          issueDate: r.issue_date,
          dueDate: r.return_date,
          returnDate: r.actual_return,
          status: r.status,
          fine: Number(r.fine || 0),
          daysBorrowed: 0,
          rating: null
        }))
        const totalBooksBorrowed = history.length
        const currentlyIssued = history.filter(h => h.status === 'issued').length
        const totalFines = history.reduce((acc, h) => acc + (h.fine || 0), 0)
        const catCounts = history.reduce((acc, h) => {
          acc[h.category] = (acc[h.category] || 0) + 1
          return acc
        }, {})
        const favoriteCategory = Object.keys(catCounts).sort((a, b) => catCounts[b] - catCounts[a])[0] || 'N/A'
        setHistoryData(history)
        setStats({
          totalBooksBorrowed,
          currentlyIssued,
          totalFines: Number(totalFines.toFixed(2)),
          averageRating: 0,
          favoriteCategory,
          longestBook: '-',
          fastestReturn: '-',
        })
        setLoading(false)
      } catch {
        setHistoryData([])
        setStats({
          totalBooksBorrowed: 0,
          currentlyIssued: 0,
          totalFines: 0,
          averageRating: 0,
          favoriteCategory: 'N/A',
          longestBook: '-',
          fastestReturn: '-',
        })
        setLoading(false)
      }
    }
    load()
  }, [])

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
            <p className="text-lg text-gray-600 mt-4">Loading your reading history...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            My Reading History
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Track your borrowed books, return dates, and fine history all in one place
          </p>
        </div>

        {/* User Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <span className="text-2xl"></span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Books</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalBooksBorrowed}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <span className="text-2xl"></span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Currently Issued</p>
                <p className="text-2xl font-bold text-gray-900">{stats.currentlyIssued}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-3 bg-red-100 rounded-full">
                <span className="text-2xl"></span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Fines</p>
                <p className="text-2xl font-bold text-gray-900">${stats.totalFines}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-full">
                <span className="text-2xl"></span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg. Rating</p>
                <p className="text-2xl font-bold text-gray-900">{stats.averageRating}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-full">
                <span className="text-2xl"></span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Favorite</p>
                <p className="text-lg font-bold text-gray-900">{stats.favoriteCategory}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 rounded-full">
                <span className="text-2xl"></span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">This Month</p>
                <p className="text-2xl font-bold text-gray-900">4</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reading Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Reading Achievements</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center">
                  <span className="text-2xl mr-3"></span>
                  <div>
                    <div className="font-medium text-gray-900">Speed Reader</div>
                    <div className="text-sm text-gray-600">Returned "{stats.fastestReturn}" in record time</div>
                  </div>
                </div>
                <StatusBadge status="Achieved" size="small" />
              </div>
              
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <span className="text-2xl mr-3"></span>
                  <div>
                    <div className="font-medium text-gray-900">Bookworm</div>
                    <div className="text-sm text-gray-600">Borrowed 20+ books this year</div>
                  </div>
                </div>
                <StatusBadge status="Achieved" size="small" />
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center">
                  <span className="text-2xl mr-3"></span>
                  <div>
                    <div className="font-medium text-gray-900">Critical Reader</div>
                    <div className="text-sm text-gray-600">Rated 15+ books</div>
                  </div>
                </div>
                <StatusBadge status="Achieved" size="small" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Reading Insights</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Most Read Category</span>
                  <span className="text-sm font-bold text-gray-900">{stats.favoriteCategory}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">On-time Returns</span>
                  <span className="text-sm font-bold text-green-600">85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Average Reading Time</span>
                  <span className="text-sm font-bold text-gray-900">14 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <h4 className="font-medium text-gray-900 mb-2">Reading Streak</h4>
                <div className="flex items-center">
                  <span className="text-3xl mr-3"></span>
                  <div>
                    <div className="text-lg font-bold text-orange-600">12 days</div>
                    <div className="text-sm text-gray-600">Keep it up!</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* History Table */}
        <div className="mb-8">
          <HistoryTable data={historyData || []} />
        </div>

        {/* Fine History
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fine History</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">The Great Gatsby</div>
                <div className="text-sm text-gray-600">Overdue by 5 days • Returned Jan 24, 2024</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-red-600">$5.00</div>
                <div className="text-xs text-gray-500">Paid</div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Data Science Fundamentals</div>
                <div className="text-sm text-gray-600">Overdue by 4 days • Returned Dec 28, 2023</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-red-600">$4.00</div>
                <div className="text-xs text-gray-500">Paid</div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Clean Architecture</div>
                <div className="text-sm text-gray-600">Lost book • Replacement cost</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-red-600">$50.00</div>
                <div className="text-xs text-gray-500">Paid</div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Educational Psychology</div>
                <div className="text-sm text-gray-600">Overdue by 2 days • Returned Nov 5, 2023</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-red-600">$2.00</div>
                <div className="text-xs text-gray-500">Paid</div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm font-medium text-gray-600">Total Fines Paid</div>
                <div className="text-xs text-gray-500">Since account creation</div>
              </div>
              <div className="text-xl font-bold text-gray-900">${stats.totalFines}</div>
            </div>
          </div>
        </div> */}

        {/* Reading Tips */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Reading Tips & Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-blue-800 mb-2">Based on Your History:</h4>
              <ul className="space-y-1 text-sm text-blue-700">
                <li>• You love Science books - try "Quantum Computing Basics"</li>
                <li>• Great on-time return record - keep it up!</li>
                <li>• Consider setting up reminders for due dates</li>
                <li>• Your average reading time is 14 days - perfect for most books</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-blue-800 mb-2">Ways to Improve:</h4>
              <ul className="space-y-1 text-sm text-blue-700">
                <li>• Rate more books to get better recommendations</li>
                <li>• Try exploring new categories like Business or Arts</li>
                <li>• Return books a few days early to avoid fines</li>
                <li>• Join our reading community for book discussions</li>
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

export default UserHistoryPage
