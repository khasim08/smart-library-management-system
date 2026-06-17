import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import SearchBar from '../components/SearchBar'
import FilterDropdown from '../components/FilterDropdown'
import BookList from '../components/BookList'
import { api } from '../lib/api'

const BookSearchPage = () => {
  const navigate = useNavigate()
  const [filteredBooks, setFilteredBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    availability: 'all',
    category: 'all'
  })

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true)
      try {
        const data = await api.get('/api/books/search')
        const mapped = (data.results || []).map(b => ({
          id: b.book_id,
          title: b.title,
          author: b.author,
          category: (b.category || '').toLowerCase(),
          status: b.quantity > 0 ? 'available' : 'borrowed',
          rating: 4.5,
          readingTime: '8 hours',
          isbn: b.isbn || '-',
          coverImage: b.image_url_m || b.image_url_l || b.image_url_s || ''
        }))
        setFilteredBooks(mapped)
        setLoading(false)
      } catch {
        setFilteredBooks([])
        setLoading(false)
      }
    }
    fetchBooks()
  }, [])

  useEffect(() => {
    const search = async () => {
      setLoading(true)
      try {
        const qp = searchTerm ? `?q=${encodeURIComponent(searchTerm)}` : ''
        const data = await api.get(`/api/books/search${qp}`)
        let mapped = (data.results || []).map(b => ({
          id: b.book_id,
          title: b.title,
          author: b.author,
          category: (b.category || '').toLowerCase(),
          status: b.quantity > 0 ? 'available' : 'borrowed',
          rating: 4.5,
          readingTime: '8 hours',
          isbn: b.isbn || '-',
          coverImage: b.image_url_m || b.image_url_l || b.image_url_s || ''
        }))
        if (filters.availability !== 'all') {
          mapped = mapped.filter(book => book.status === filters.availability)
        }
        if (filters.category !== 'all') {
          mapped = mapped.filter(book => book.category === filters.category)
        }
        setFilteredBooks(mapped)
        setLoading(false)
      } catch {
        setFilteredBooks([])
        setLoading(false)
      }
    }
    search()
  }, [searchTerm, filters])

  const handleSearch = (term) => {
    setSearchTerm(term)
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Book Search
          </h1>
          <p className="text-gray-600">
            Find your next favorite book from our extensive collection
          </p>
        </div>

        {/* Search Section */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Filters Section */}
        <div className="mb-8">
          <FilterDropdown onFilterChange={handleFilterChange} />
        </div>

        {/* Results Summary */}
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">
            {filteredBooks.length} {filteredBooks.length === 1 ? 'Book' : 'Books'} Found
          </h2>
          <div className="text-sm text-gray-500">
            {searchTerm && `Searching for "${searchTerm}"`}
            {filters.availability !== 'all' && ` • ${filters.availability} books`}
            {filters.category !== 'all' && ` • ${filters.category}`}
          </div>
        </div>

        {/* Book List */}
        <BookList books={filteredBooks} loading={loading} />

        {/* Search Tips */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            Search Tips
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Search by book title, author name, or category</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Use filters to narrow down your search results</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Click on "Details" to see more information about any book</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Only available books can be borrowed immediately</span>
            </li>
          </ul>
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

export default BookSearchPage
