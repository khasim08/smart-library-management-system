import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import UserSelector from '../components/UserSelector'
import BookSelector from '../components/BookSelector'
import IssueButton from '../components/IssueButton'
import { api } from '../lib/api'

const IssueBookPage = () => {
  const [selectedUser, setSelectedUser] = useState(null)
  const [selectedBook, setSelectedBook] = useState(null)
  const [loading, setLoading] = useState(false)
  const [issueHistory, setIssueHistory] = useState([])

  // Auto-calculated dates
  const [issueDate] = useState(() => new Date().toISOString().split('T')[0])
  const [returnDate] = useState(() => {
    const now = new Date()
    return new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  })

  const handleIssue = async (issueData) => {
    setLoading(true)
    try {
      await api.post('/api/issue/issueBook', {
        user_id: issueData.user.id,
        book_id: issueData.book.id,
        return_date: issueData.returnDate,
      })
      const newIssue = {
        id: Date.now(),
        ...issueData,
        status: 'issued',
      }
      setIssueHistory(prev => [newIssue, ...prev])
      setLoading(false)
      alert(`Book "${issueData.book.title}" has been successfully issued to ${issueData.user.name}!\n\nIssue Date: ${issueData.issueDate}\nReturn Date: ${issueData.returnDate}`)
      setSelectedUser(null)
      setSelectedBook(null)
    } catch (e) {
      setLoading(false)
      alert(`Issue failed: ${e.message}`)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Issue Book
          </h1>
          <p className="text-gray-600">
            Select a user and book to issue from the library
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Issue Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Book Issue Details</h2>
            
            <UserSelector 
              onUserSelect={setSelectedUser}
              selectedUser={selectedUser}
            />

            <BookSelector 
              onBookSelect={setSelectedBook}
              selectedBook={selectedBook}
            />

            {/* Date Information */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Issue Information</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Issue Date:</span>
                  <span className="font-medium">{issueDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Expected Return Date:</span>
                  <span className="font-medium">{returnDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Loan Period:</span>
                  <span className="font-medium">14 days</span>
                </div>
              </div>
            </div>

            <IssueButton
              onIssue={handleIssue}
              loading={loading}
              selectedUser={selectedUser}
              selectedBook={selectedBook}
            />
          </div>

          {/* Recent Issues */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Issues</h2>
            
            {issueHistory.length === 0 ? (
              <div className="text-center py-8">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-500">No books issued yet today</p>
              </div>
            ) : (
              <div className="space-y-4">
                {issueHistory.map((issue) => (
                  <div key={issue.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{issue.book.title}</h4>
                        <p className="text-sm text-gray-600">Issued to: {issue.user.name}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Issue: {issue.issueDate} | Return: {issue.returnDate}
                        </p>
                      </div>
                      <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                        {issue.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            📋 Instructions
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Select a user from the dropdown list of registered users</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Choose a book from the available books list</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Return date is automatically calculated as 14 days from issue date</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Click "Issue Book" to complete the transaction</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Book availability will be automatically updated after issuing</span>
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

export default IssueBookPage
