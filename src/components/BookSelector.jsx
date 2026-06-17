import React, { useState, useEffect } from 'react'
import { api } from '../lib/api'

const BookSelector = ({ onBookSelect, selectedBook }) => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true)
      try {
        const data = await api.get('/api/books/search')
        const mapped = (data.results || [])
          .filter(b => b.quantity > 0)
          .map(b => ({
            id: b.book_id,
            title: b.title,
            author: b.author,
            isbn: '-',
            category: b.category || '',
            available: b.quantity > 0,
          }))
        setBooks(mapped)
        setLoading(false)
      } catch {
        setBooks([])
        setLoading(false)
      }
    }
    fetchBooks()
  }, [])

  const handleChange = (e) => {
    const bookId = parseInt(e.target.value)
    const book = books.find(b => b.id === bookId)
    if (onBookSelect) {
      onBookSelect(book)
    }
  }

  return (
    <div className="mb-6">
      <label htmlFor="book-select" className="block text-sm font-medium text-gray-700 mb-2">
        Select Book <span className="text-red-500">*</span>
      </label>
      {loading ? (
        <div className="animate-pulse">
          <div className="h-10 bg-gray-200 rounded-md"></div>
        </div>
      ) : (
        <select
          id="book-select"
          value={selectedBook?.id || ''}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        >
          <option value="">Choose a book...</option>
          {books.map(book => (
            <option key={book.id} value={book.id}>
              {book.title} by {book.author} ({book.isbn})
            </option>
          ))}
        </select>
      )}

      {selectedBook && (
        <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-md">
          <div className="text-sm">
            <p className="font-semibold text-green-900">Selected Book:</p>
            <p className="text-green-800">
              <strong>Title:</strong> {selectedBook.title}<br />
              <strong>Author:</strong> {selectedBook.author}<br />
              <strong>ISBN:</strong> {selectedBook.isbn}<br />
              <strong>Category:</strong> {selectedBook.category}<br />
              <strong>Status:</strong> <span className="text-green-600 font-medium">Available</span>
            </p>
          </div>
        </div>
      )}

      {books.length === 0 && !loading && (
        <p className="text-sm text-red-600 mt-2">No books are currently available for issuing.</p>
      )}
    </div>
  )
}

export default BookSelector
