import React, { useState } from 'react'
import StatusBadge from './StatusBadge'

const HistoryTable = ({ data, title = "Book History" }) => {
  const [sortField, setSortField] = useState('issueDate')
  const [sortDirection, setSortDirection] = useState('desc')
  const [filter, setFilter] = useState('all')

  // Mock history data
  const mockData = [
    {
      id: 1,
      title: 'Introduction to Artificial Intelligence',
      author: 'Khasim Smith',
      isbn: '978-0136042594',
      category: 'Science',
      issueDate: '2024-01-10',
      dueDate: '2024-01-24',
      returnDate: '2024-01-22',
      status: 'returned',
      fine: 0,
      daysBorrowed: 12,
      rating: 5
    },
    {
      id: 2,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      isbn: '978-0743273565',
      category: 'Fiction',
      issueDate: '2024-01-05',
      dueDate: '2024-01-19',
      returnDate: '2024-01-24',
      status: 'returned',
      fine: 5.00,
      daysBorrowed: 19,
      rating: 4
    },
    {
      id: 3,
      title: 'Machine Learning for Beginners',
      author: 'Sarah Khasimson',
      isbn: '978-1234567890',
      category: 'Technology',
      issueDate: '2024-01-15',
      dueDate: '2024-01-29',
      returnDate: null,
      status: 'issued',
      fine: 0,
      daysBorrowed: 8,
      rating: null
    },
    {
      id: 4,
      title: 'Business Strategy Guide',
      author: 'Michael Roberts',
      isbn: '978-1119496588',
      category: 'Business',
      issueDate: '2023-12-20',
      dueDate: '2024-01-03',
      returnDate: '2024-01-02',
      status: 'returned',
      fine: 0,
      daysBorrowed: 13,
      rating: 4
    },
    {
      id: 5,
      title: 'Data Science Fundamentals',
      author: 'Emily Chen',
      isbn: '978-3456789012',
      category: 'Science',
      issueDate: '2023-12-10',
      dueDate: '2023-12-24',
      returnDate: '2023-12-28',
      status: 'returned',
      fine: 4.00,
      daysBorrowed: 18,
      rating: 5
    },
    {
      id: 6,
      title: 'Clean Architecture',
      author: 'Robert C. Martin',
      isbn: '978-4567890123',
      category: 'Technology',
      issueDate: '2023-11-15',
      dueDate: '2023-11-29',
      returnDate: null,
      status: 'lost',
      fine: 50.00,
      daysBorrowed: 0,
      rating: null
    },
    {
      id: 7,
      title: 'Modern Art History',
      author: 'David Wilson',
      isbn: '978-5678901234',
      category: 'Arts',
      issueDate: '2023-11-01',
      dueDate: '2023-11-15',
      returnDate: '2023-11-14',
      status: 'returned',
      fine: 0,
      daysBorrowed: 13,
      rating: 3
    },
    {
      id: 8,
      title: 'Educational Psychology',
      author: 'Maria Garcia',
      isbn: '978-6789012345',
      category: 'Education',
      issueDate: '2023-10-20',
      dueDate: '2023-11-03',
      returnDate: '2023-11-05',
      status: 'returned',
      fine: 2.00,
      daysBorrowed: 16,
      rating: 4
    }
  ]

  const tableData = data || mockData

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const sortedData = [...tableData].sort((a, b) => {
    let aValue = a[sortField]
    let bValue = b[sortField]

    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase()
      bValue = bValue.toLowerCase()
    }

    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })

  const filteredData = filter === 'all' 
    ? sortedData 
    : sortedData.filter(item => item.status === filter)

  const filterOptions = [
    { value: 'all', label: 'All Books', count: tableData.length },
    { value: 'issued', label: 'Currently Issued', count: tableData.filter(item => item.status === 'issued').length },
    { value: 'returned', label: 'Returned', count: tableData.filter(item => item.status === 'returned').length },
    { value: 'overdue', label: 'Overdue', count: tableData.filter(item => item.status === 'overdue').length }
  ]

  const calculateOverdueDays = (dueDate, returnDate) => {
    if (!returnDate || new Date(returnDate) <= new Date(dueDate)) {
      return 0
    }
    const diffTime = Math.abs(new Date(returnDate) - new Date(dueDate))
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  const formatDate = (dateString) => {
    if (!dateString) return '-'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const renderStars = (rating) => {
    if (!rating) return '-'
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ★
      </span>
    ))
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-600 mt-1">Your complete borrowing history</p>
          </div>
          <div className="flex gap-2">
            {filterOptions.map(option => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value)}
                className={`px-3 py-1 text-sm rounded-md transition-colors duration-200 ${
                  filter === option.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {option.label} ({option.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th 
                onClick={() => handleSort('title')}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center">
                  Book Details
                  {sortField === 'title' && (
                    <span className="ml-1">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
              <th 
                onClick={() => handleSort('issueDate')}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center">
                  Issue Date
                  {sortField === 'issueDate' && (
                    <span className="ml-1">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
              <th 
                onClick={() => handleSort('dueDate')}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center">
                  Due Date
                  {sortField === 'dueDate' && (
                    <span className="ml-1">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
              <th 
                onClick={() => handleSort('returnDate')}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center">
                  Return Date
                  {sortField === 'returnDate' && (
                    <span className="ml-1">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th 
                onClick={() => handleSort('fine')}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center">
                  Fine
                  {sortField === 'fine' && (
                    <span className="ml-1">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rating
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredData.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{item.title}</div>
                    <div className="text-sm text-gray-500">{item.author}</div>
                    <div className="text-xs text-gray-400">{item.isbn}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {formatDate(item.issueDate)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {formatDate(item.dueDate)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {formatDate(item.returnDate)}
                  {item.returnDate && calculateOverdueDays(item.dueDate, item.returnDate) > 0 && (
                    <div className="text-xs text-red-600">
                      +{calculateOverdueDays(item.dueDate, item.returnDate)} days
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={item.status} size="small" />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    ${item.fine.toFixed(2)}
                  </div>
                  {item.fine > 0 && (
                    <div className="text-xs text-red-600">Paid</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    {renderStars(item.rating)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary Statistics */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <div className="grid grid-cols-5 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {filteredData.length}
            </div>
            <div className="text-xs text-gray-600">Total Books</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-blue-600">
              {filteredData.filter(item => item.status === 'issued').length}
            </div>
            <div className="text-xs text-gray-600">Currently Issued</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-green-600">
              {filteredData.filter(item => item.status === 'returned').length}
            </div>
            <div className="text-xs text-gray-600">Returned</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-red-600">
              ${filteredData.reduce((acc, item) => acc + item.fine, 0).toFixed(2)}
            </div>
            <div className="text-xs text-gray-600">Total Fines</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-yellow-600">
              {filteredData.filter(item => item.rating).length > 0 
                ? (filteredData.reduce((acc, item) => acc + (item.rating || 0), 0) / 
                   filteredData.filter(item => item.rating).length).toFixed(1)
                : '0'
              }
            </div>
            <div className="text-xs text-gray-600">Avg. Rating</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HistoryTable
