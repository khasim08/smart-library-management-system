import React, { useState, useEffect } from 'react'
import { api } from '../lib/api'

const UserSelector = ({ onUserSelect, selectedUser }) => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true)
      try {
        const data = await api.get('/api/users/list')
        const mapped = (data.users || []).map(u => ({
          id: u.id,
          name: u.name,
          email: u.email,
          studentId: u.student_employee_id || '',
          role: u.role,
        }))
        setUsers(mapped)
        setLoading(false)
      } catch {
        setUsers([])
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  const handleChange = (e) => {
    const userId = parseInt(e.target.value)
    const user = users.find(u => u.id === userId)
    if (onUserSelect) {
      onUserSelect(user)
    }
  }

  return (
    <div className="mb-6">
      <label htmlFor="user-select" className="block text-sm font-medium text-gray-700 mb-2">
        Select User <span className="text-red-500">*</span>
      </label>
      {loading ? (
        <div className="animate-pulse">
          <div className="h-10 bg-gray-200 rounded-md"></div>
        </div>
      ) : (
        <select
          id="user-select"
          value={selectedUser?.id || ''}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        >
          <option value="">Choose a user...</option>
          {users.map(user => (
            <option key={user.id} value={user.id}>
              {user.name} ({user.studentId}) - {user.email}
            </option>
          ))}
        </select>
      )}
      
      {selectedUser && (
        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-md">
          <div className="text-sm">
            <p className="font-semibold text-blue-900">Selected User:</p>
            <p className="text-blue-800">
              <strong>Name:</strong> {selectedUser.name}<br />
              <strong>ID:</strong> {selectedUser.studentId}<br />
              <strong>Email:</strong> {selectedUser.email}<br />
              <strong>Role:</strong> {selectedUser.role}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserSelector
