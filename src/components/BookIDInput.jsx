import React, { useState } from 'react'
import { api } from '../lib/api'

const BookIDInput = ({ onBookFound, onClear }) => {
  const [bookId, setBookId] = useState('')
  const [loading, setLoading] = useState(false)
  const [foundBook, setFoundBook] = useState(null)
  const [error, setError] = useState('')

  const calcDaysOverdue = (dueDate) => {
    const due = new Date(dueDate)
    const today = new Date()
    const diff = Math.floor((today.getTime() - due.getTime()) / (1000 * 60 * 60 * 24))
    return diff > 0 ? diff : 0
  }

  const handleInputChange = (e) => {
    const value = e.target.value
    setBookId(value)
    setError('')
    
    if (value.length === 0) {
      setFoundBook(null)
      if (onClear) {
        onClear()
      }
    }
  }

  const handleSearch = async () => {
    if (!bookId.trim()) {
      setError('Please enter a book ID or ISBN')
      return
    }

    setLoading(true)
    setError('')

    try {
      let numericId = Number(bookId)
      let rec = null
      if (!Number.isNaN(numericId) && numericId > 0) {
        const resp = await api.get(`/api/issue/findActive?book_id=${numericId}`)
        rec = resp.record
      } else {
        const search = await api.get(`/api/books/search?q=${encodeURIComponent(bookId)}`)
        const first = (search.results || [])[0]
        if (first) {
          const resp = await api.get(`/api/issue/findActive?book_id=${first.book_id}`)
          rec = resp.record
        }
      }
      if (rec) {
        const mapped = {
          id: String(rec.book_id),
          title: rec.title,
          author: rec.author,
          issuedTo: `${rec.user_name} (ID: ${rec.student_employee_id})`,
          issueDate: rec.issue_date,
          dueDate: rec.return_date,
          daysOverdue: calcDaysOverdue(rec.return_date),
          record_id: rec.record_id,
          book_id: rec.book_id,
        }
        setFoundBook(mapped)
        if (onBookFound) onBookFound(mapped)
      } else {
        setError('No issued book found with this ID')
        setFoundBook(null)
      }
    } catch (e) {
      setError(e?.message || 'No issued book found with this ID')
      setFoundBook(null)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const handleClear = () => {
    setBookId('')
    setFoundBook(null)
    setError('')
    if (onClear) {
      onClear()
    }
  }

  return (
    <div className="mb-6">
      <label htmlFor="book-id" className="block text-sm font-medium text-gray-700 mb-2">
        Book ID / ISBN <span className="text-red-500">*</span>
      </label>
      
      <div className="flex gap-2">
        <input
          id="book-id"
          type="text"
          value={bookId}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder="Enter book ID or ISBN (e.g., 978-0136042594)"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {loading ? (
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            'Search'
          )}
        </button>
        {foundBook && (
          <button
            onClick={handleClear}
            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200"
          >
            Clear
          </button>
        )}
      </div>

      {error && (
        <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {foundBook && (
        <div className="mt-3 p-4 bg-green-50 border border-green-200 rounded-md">
          <div className="text-sm">
            <p className="font-semibold text-green-900 mb-2">Book Found:</p>
            <div className="text-green-800">
              <p><strong>Title:</strong> {foundBook.title}</p>
              <p><strong>Author:</strong> {foundBook.author}</p>
              <p><strong>ID/ISBN:</strong> {foundBook.id}</p>
              <p><strong>Issued to:</strong> {foundBook.issuedTo}</p>
              <p><strong>Issue Date:</strong> {foundBook.issueDate}</p>
              <p><strong>Due Date:</strong> {foundBook.dueDate}</p>
              {foundBook.daysOverdue > 0 && (
                <p className="text-red-600 font-medium">
                  <strong>Overdue by:</strong> {foundBook.daysOverdue} days
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BookIDInput
