import React from 'react'

const FineDisplay = ({ book, fine = 0 }) => {
  const calculateFine = (daysOverdue) => {
    // Fine calculation: $1 per day overdue
    return daysOverdue * 1.0
  }

  const actualFine = book ? calculateFine(book.daysOverdue || 0) : fine
  const hasFine = actualFine > 0

  return (
    <div className="mb-6">
      <div className={`p-4 rounded-lg border ${hasFine ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
        <h3 className={`text-lg font-semibold mb-3 ${hasFine ? 'text-red-900' : 'text-green-900'}`}>
          {hasFine ? 'Fine Calculation' : 'No Fine'}
        </h3>
        
        {book && (
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className={hasFine ? 'text-red-700' : 'text-green-700'}>Book Title:</span>
              <span className={`font-medium ${hasFine ? 'text-red-900' : 'text-green-900'}`}>
                {book.title}
              </span>
            </div>
            <div className="flex justify-between">
              <span className={hasFine ? 'text-red-700' : 'text-green-700'}>Due Date:</span>
              <span className={`font-medium ${hasFine ? 'text-red-900' : 'text-green-900'}`}>
                {book.dueDate}
              </span>
            </div>
            <div className="flex justify-between">
              <span className={hasFine ? 'text-red-700' : 'text-green-700'}>Days Overdue:</span>
              <span className={`font-medium ${hasFine ? 'text-red-900' : 'text-green-900'}`}>
                {book.daysOverdue || 0} days
              </span>
            </div>
            <div className="flex justify-between">
              <span className={hasFine ? 'text-red-700' : 'text-green-700'}>Fine Rate:</span>
              <span className={`font-medium ${hasFine ? 'text-red-900' : 'text-green-900'}`}>
                $1.00 per day
              </span>
            </div>
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between">
                <span className={`font-semibold ${hasFine ? 'text-red-700' : 'text-green-700'}`}>
                  Total Fine:
                </span>
                <span className={`text-xl font-bold ${hasFine ? 'text-red-900' : 'text-green-900'}`}>
                  ${actualFine.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        )}

        {!book && (
          <div className="text-sm">
            <p className={hasFine ? 'text-red-700' : 'text-green-700'}>
              {hasFine 
                ? `Total fine amount: $${actualFine.toFixed(2)}`
                : 'Book returned on time. No fine applicable.'
              }
            </p>
          </div>
        )}

        {hasFine && (
          <div className="mt-3 p-2 bg-red-100 rounded text-xs text-red-700">
            <strong>Note:</strong> Fine must be paid before the book can be returned.
          </div>
        )}
      </div>
    </div>
  )
}

export default FineDisplay
