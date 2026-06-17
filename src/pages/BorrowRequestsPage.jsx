import React, { useState, useEffect } from 'react'
import { api } from '../lib/api'
import Navbar from '../components/Navbar'
import StatusBadge from '../components/StatusBadge'

const BorrowRequestsPage = () => {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchRequests = async () => {
    try {
      const data = await api.get('/api/issue/listRequests')
      setRequests(data)
    } catch (error) {
      console.error('Failed to fetch requests', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  const handleAction = async (recordId, action) => {
    if (!window.confirm(`Are you sure you want to ${action} this request?`)) return
    try {
      await api.post('/api/issue/approve', { record_id: recordId, action })
      alert(`Request ${action}ed successfully`)
      fetchRequests() // Refresh list
    } catch (error) {
      alert(`Failed to ${action}: ` + (error.response?.data?.message || error.message))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Borrow Requests</h1>
        
        {loading ? (
          <div className="text-center py-12">Loading requests...</div>
        ) : requests.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
            No pending borrow requests found.
          </div>
        ) : (
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Book</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Requested</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {requests.map((req) => (
                  <tr key={req.record_id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{req.title}</div>
                      <div className="text-sm text-gray-500">ID: {req.book_id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{req.user_name}</div>
                      <div className="text-sm text-gray-500">User ID: {req.user_id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {req.student_id || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(req.issue_date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                      <button
                        onClick={() => handleAction(req.record_id, 'approve')}
                        className="text-green-600 hover:text-green-900 font-semibold"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleAction(req.record_id, 'reject')}
                        className="text-red-600 hover:text-red-900 font-semibold"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default BorrowRequestsPage
