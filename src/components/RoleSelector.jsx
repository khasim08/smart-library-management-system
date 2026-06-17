import React from 'react'

const RoleSelector = ({ value, onChange }) => {
  return (
    <div className="mb-4">
      <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
        Role <span className="text-red-500">*</span>
      </label>
      <select
        id="role"
        name="role"
        value={value}
        onChange={onChange}
        required
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
      >
        <option value="">Select a role</option>
        <option value="user">Student / Faculty</option>
        <option value="librarian">Librarian</option>
        <option value="admin">Admin (Dev/Test)</option>
      </select>
      <p className="mt-1 text-sm text-gray-500">
        Note: Admin accounts are created manually by system administrators
      </p>
    </div>
  )
}

export default RoleSelector
