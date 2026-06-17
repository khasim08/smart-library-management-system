import React, { useState } from 'react'

const FilterDropdown = ({ onFilterChange }) => {
  const [availability, setAvailability] = useState('all')
  const [category, setCategory] = useState('all')

  const availabilityOptions = [
    { value: 'all', label: 'All Books' },
    { value: 'available', label: 'Available Only' },
    { value: 'borrowed', label: 'Borrowed Books' }
  ]

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'fiction', label: 'Fiction' },
    { value: 'non-fiction', label: 'Non-Fiction' },
    { value: 'science', label: 'Science & Technology' },
    { value: 'business', label: 'Business & Economics' },
    { value: 'arts', label: 'Arts & Literature' },
    { value: 'education', label: 'Education' },
    { value: 'reference', label: 'Reference' }
  ]

  const handleAvailabilityChange = (e) => {
    const value = e.target.value
    setAvailability(value)
    if (onFilterChange) {
      onFilterChange({ availability: value, category })
    }
  }

  const handleCategoryChange = (e) => {
    const value = e.target.value
    setCategory(value)
    if (onFilterChange) {
      onFilterChange({ availability, category: value })
    }
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <div className="relative">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Availability
        </label>
        <select
          value={availability}
          onChange={handleAvailabilityChange}
          className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        >
          {availabilityOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none mt-6">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="relative">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Category
        </label>
        <select
          value={category}
          onChange={handleCategoryChange}
          className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        >
          {categoryOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none mt-6">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default FilterDropdown
