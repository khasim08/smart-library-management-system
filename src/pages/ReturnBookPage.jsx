import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import BookIDInput from '../components/BookIDInput'
import FineDisplay from '../components/FineDisplay'
import ConfirmReturnButton from '../components/ConfirmReturnButton'
import { api } from '../lib/api'

const ReturnBookPage = () => {
  const [foundBook, setFoundBook] = useState(null)
  const [loading, setLoading] = useState(false)
  const [returnHistory, setReturnHistory] = useState([])

  const handleBookFound = (book) => {
    setFoundBook(book)
  }

  const handleClear = () => {
    setFoundBook(null)
  }

  const handleConfirmReturn = async (returnData) => {
    setLoading(true)
    try {
      const resp = await api.post('/api/issue/returnBook', { record_id: returnData.book.record_id })
      const serverFine = resp.fine ?? returnData.fine
      const newReturn = {
        id: Date.now(),
        ...returnData,
        fine: serverFine,
        status: 'returned',
        availabilityUpdated: true,
        returnDate: new Date().toISOString().slice(0, 10),
      }
      setReturnHistory(prev => [newReturn, ...prev])
      setLoading(false)
      const fineMessage = serverFine > 0 
        ? ` with fine of $${serverFine.toFixed(2)} collected`
        : ' on time (no fine)'
      alert(`Book "${returnData.book.title}" has been successfully returned${fineMessage}!\n\nBook availability has been updated in the system.`)
      setFoundBook(null)
    } catch (e) {
      setLoading(false)
      alert(`Return failed: ${e.message}`)
    }
  }

  const calculateFine = (daysOverdue) => {
    return daysOverdue * 5.0
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Return Book
          </h1>
          <p className="text-gray-600">
            Process book returns and calculate applicable fines
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Return Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Book Return Details</h2>
            
            <BookIDInput 
              onBookFound={handleBookFound}
              onClear={handleClear}
            />

            {foundBook && (
              <>
                <FineDisplay 
                  book={foundBook}
                  fine={calculateFine(foundBook.daysOverdue || 0)}
                />

                <ConfirmReturnButton
                  onConfirm={handleConfirmReturn}
                  loading={loading}
                  book={foundBook}
                  fine={calculateFine(foundBook.daysOverdue || 0)}
                />
              </>
            )}
          </div>

          {/* Recent Returns */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Returns</h2>
            
            {returnHistory.length === 0 ? (
              <div className="text-center py-8">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-500">No books returned yet today</p>
              </div>
            ) : (
              <div className="space-y-4">
                {returnHistory.map((returnRecord) => (
                  <div key={returnRecord.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{returnRecord.book.title}</h4>
                        <p className="text-sm text-gray-600">Returned by: {returnRecord.book.issuedTo}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Returned: {returnRecord.returnDate}
                        </p>
                        {returnRecord.fine > 0 && (
                          <p className="text-xs text-red-600 mt-1">
                            Fine collected: ${returnRecord.fine.toFixed(2)}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                          {returnRecord.status}
                        </span>
                        {returnRecord.availabilityUpdated && (
                          <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                            Updated
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Fine Policy */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-yellow-900 mb-3">
            Fine Policy
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-yellow-800 mb-2">Fine Calculation:</h4>
              <ul className="space-y-1 text-sm text-yellow-700">
                <li>• $5.00 per day for overdue books</li>
                <li>• Calculated from due date until return date</li>
                <li>• Maximum fine: $50.00 per book</li>
                <li>• Fine must be paid before return confirmation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-yellow-800 mb-2">Return Process:</h4>
              <ul className="space-y-1 text-sm text-yellow-700">
                <li>• Enter book ID or ISBN to locate the book</li>
                <li>• System automatically calculates any applicable fines</li>
                <li>• Book availability is updated immediately upon return</li>
                <li>• Return receipt is generated for records</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            📋 Instructions
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Enter the book ID or ISBN to search for the issued book</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>System will automatically calculate any overdue fines</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Review the fine details before confirming the return</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Click "Confirm Return" to process the return and update availability</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Book status will be automatically updated to "Available"</span>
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

export default ReturnBookPage
