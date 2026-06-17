import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'

const BookCard = ({ book }) => {
  const [requesting, setRequesting] = useState(false)
  const [requested, setRequested] = useState(false)

  const handleBorrow = async () => {
    // Basic confirmation
    if (!window.confirm(`Request to borrow "${book.title}"?`)) return

    try {
      setRequesting(true)
      // Call request API
      await api.post('/api/issue/request', { book_id: book.id }) // Use id not book_id
      setRequested(true)
      alert('Book requested successfully! Please wait for librarian approval.')
    } catch (err) {
      console.error(err)
      alert('Failed to request book: ' + (err.response?.data?.message || err.message))
    } finally {
      setRequesting(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800'
      case 'borrowed':
        return 'bg-red-100 text-red-800'
      case 'reserved':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'available':
        return 'Available'
      case 'borrowed':
        return 'Borrowed'
      case 'reserved':
        return 'Reserved'
      default:
        return 'Unknown'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="relative">
        <div className="w-full h-48 overflow-hidden bg-gray-100 flex items-center justify-center">
            {book.coverImage ? (
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = 'https://via.placeholder.com/200x300?text=No+Cover'
                  }}
                />
            ) : (
                <span className="text-gray-400">No Cover</span>
            )}
        </div>
        <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(book.status)}`}>
          {getStatusText(book.status)}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-lg mb-1 line-clamp-2">
          {book.title}
        </h3>
        <p className="text-gray-600 text-sm mb-2">
          by {book.author}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
            {book.category}
          </span>
          <div className="flex items-center text-xs text-gray-500">
            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {book.readingTime}
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(book.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-gray-500 ml-1">({book.rating})</span>
          </div>
          <span className="text-xs text-gray-500">
            ISBN: {book.isbn}
          </span>
        </div>

          <div className="flex gap-2">
            <button
              onClick={handleBorrow}
              disabled={book.status !== 'available' || requesting || requested}
              className={`flex-1 px-3 py-2 rounded text-sm font-medium transition-colors duration-200 ${
                book.status === 'available' && !requested
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {requested ? 'Requested' : (book.status === 'available' ? 'Borrow' : 'Unavailable')}
            </button>
            <Link
              to={`/books/${book.id}`}
              className="px-3 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              Details
            </Link>
          </div>
      </div>
    </div>
  )
}

export default BookCard
