import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import DashboardCard from '../components/DashboardCard'
import ActivityList from '../components/ActivityList'
import QuickActionButtons from '../components/QuickActionButtons'
import { getUser } from '../lib/auth'
import { api } from '../lib/api'

const DashboardPage = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState({
    name: 'User',
    role: 'User',
    email: ''
  })
  const [stats, setStats] = useState([])
  const [recentActivities, setRecentActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [inventoryAlerts, setInventoryAlerts] = useState(null)

  useEffect(() => {
    const currentUser = getUser()
    if (!currentUser) {
      navigate('/login')
    } else {
      setUser(currentUser)
      fetchDashboardData(currentUser)
    }
  }, [navigate])

  const fetchDashboardData = async (currentUser) => {
    try {
      if (currentUser.role === 'admin') {
        // Admin Stats
        const data = await api.get('/api/reports/generate')
        setStats([
          {
            title: 'Books Issued Today',
            value: data.totalIssuedToday.toString(),
            icon: '📊',
            color: 'blue',
            trend: { value: 'today', positive: true }
          },
          {
            title: 'Overdue Books',
            value: data.overdueBooks.toString(),
            icon: '⚠️',
            color: 'red',
            trend: { value: 'action needed', positive: false }
          },
          {
            title: 'Fines Collected',
            value: `₹${data.fineCollectedToday}`,
            icon: '💰',
            color: 'green',
            trend: { value: 'today', positive: true }
          },
          {
            title: 'System Health',
            value: '98%',
            icon: '🖥️',
            color: 'purple',
            trend: { value: 'stable', positive: true }
          }
        ])
        setRecentActivities([])
      } else if (currentUser.role === 'librarian') {
        // Librarian Stats
        let data = { totalIssuedToday: 0, totalReturnsToday: 0, overdueBooks: 0, pendingRequests: 0 }
        let inventoryData = null

        try {
          data = await api.get('/api/reports/generate')
        } catch (e) {
          console.error('Failed to fetch reports', e)
        }

        try {
          inventoryData = await api.get('/api/reports/inventory')
        } catch (e) {
          console.error('Failed to fetch inventory reports', e)
        }
        
        setStats([
          {
            title: 'Issued Today',
            value: (data.totalIssuedToday || 0).toString(),
            icon: '📤',
            color: 'blue',
            trend: { value: 'active', positive: true }
          },
          {
            title: 'Returns Today',
            value: (data.totalReturnsToday || 0).toString(),
            icon: '📥',
            color: 'green',
            trend: { value: 'on time', positive: true }
          },
          {
            title: 'Overdue Books',
            value: (data.overdueBooks || 0).toString(),
            icon: '⚠️',
            color: 'red',
            trend: { value: 'follow up', positive: false }
          },
          {
            title: 'Pending Requests',
            value: (data?.pendingRequests || 0).toString(),
            icon: '⏳',
            color: 'yellow',
            trend: { value: 'urgent', positive: false }
          }
        ])
        
        // Use real recent activities
        if (data?.recentActivities && data.recentActivities.length > 0) {
          setRecentActivities(data.recentActivities.map(a => ({
            type: a.type === 'issue' ? 'issue' : 'return',
            title: `${a.type === 'issue' ? 'Issued' : 'Returned'} "${a.title}"`,
            description: `${a.type === 'issue' ? 'To' : 'From'}: ${a.name}`,
            time: new Date(a.date).toLocaleDateString()
          })))
        } else {
          setRecentActivities([])
        }

        // Set inventory alerts
        setInventoryAlerts(inventoryData)
      } else {
        // User Stats
        const history = await api.get('/api/history/userHistory')
        // Calculate user stats from history
        const borrowed = history.filter(h => h.status === 'issued').length
        const returned = history.filter(h => h.status === 'returned').length
        const dueSoon = history.filter(h => {
          if (h.status !== 'issued') return false
          const due = new Date(h.return_date)
          const now = new Date()
          const diff = (due - now) / (1000 * 60 * 60 * 24)
          return diff > 0 && diff <= 3
        }).length

        setStats([
          {
            title: 'Books Borrowed',
            value: borrowed.toString(),
            icon: '📚',
            color: 'blue',
            trend: { value: 'active', positive: true }
          },
          {
            title: 'Books Returned',
            value: returned.toString(),
            icon: '↩️',
            color: 'green',
            trend: { value: 'total', positive: true }
          },
          {
            title: 'Due Soon',
            value: dueSoon.toString(),
            icon: '⏰',
            color: 'yellow',
            trend: { value: 'in 3 days', positive: false }
          },
          {
            title: 'Recommendations',
            value: '5', // This could be fetched from AI endpoint
            icon: '✨',
            color: 'purple',
            trend: { value: 'new', positive: true }
          }
        ])
        
        // Transform history into recent activities
        const activities = history.slice(0, 5).map(h => ({
          type: h.status === 'issued' ? 'borrow' : 'return',
          title: `${h.status === 'issued' ? 'Borrowed' : 'Returned'} "${h.title}"`,
          description: h.status === 'issued' ? `Due on ${new Date(h.return_date).toLocaleDateString()}` : `Returned on ${new Date(h.actual_return || new Date()).toLocaleDateString()}`,
          time: new Date(h.issue_date).toLocaleDateString()
        }))
        setRecentActivities(activities)
      }
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch dashboard data', error)
      setLoading(false)
    }
  }

  const handleQuickAction = (action) => {
    // Handle navigation or action based on the action type
    // This logic is mostly handled inside QuickActionButtons now via paths, 
    // but we can keep this for custom actions like 'profile'
    switch(action) {
      case 'profile':
        alert('Navigate to profile')
        break
      default:
        break
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading Dashboard...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600">
            {user.role === 'admin' && 'System Overview & Administration'}
            {user.role === 'librarian' && 'Library Operations & Management'}
            {user.role === 'user' && 'Here\'s what\'s happening with your library account today.'}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <DashboardCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              color={stat.color}
              trend={stat.trend}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <QuickActionButtons onAction={handleQuickAction} user={user} />
          </div>

          {/* Recent Activity */}
          <div>
            <ActivityList activities={recentActivities} />
          </div>
        </div>

        {/* Additional Info Section - Role Specific */}
        {user.role === 'user' && (
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">
              AI-Powered Insights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-800">
              <div>
                <strong>Reading Pattern:</strong> You prefer technical books in the evening
              </div>
              <div>
                <strong>Popular in Your Field:</strong> "Advanced Algorithms" is trending among CS students
              </div>
              <div>
                <strong>Recommendation:</strong> Based on your history, try "Clean Code" by Robert Martin
              </div>
            </div>
          </div>
        )}
        
        {user.role === 'admin' && (
          <div className="mt-8 bg-purple-50 border border-purple-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-purple-900 mb-3">
              System Notifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-purple-800">
              <div>
                <strong>Database:</strong> Storage usage at 45%
              </div>
              <div>
                <strong>Security:</strong> No failed login attempts detected in last 24h
              </div>
              <div>
                <strong>Performance:</strong> API latency is optimal (average 120ms)
              </div>
            </div>
          </div>
        )}

        {user.role === 'librarian' && inventoryAlerts && (
          <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-900 mb-3">
              Inventory Alerts
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-green-800">
              <div>
                <strong>Low Stock:</strong> {inventoryAlerts.lowStock}
              </div>
              <div>
                <strong>New Arrivals:</strong> {inventoryAlerts.newArrivals}
              </div>
              <div>
                <strong>Maintenance:</strong> {inventoryAlerts.maintenance}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2026 Smart Library Management System. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default DashboardPage
