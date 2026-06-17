import React from 'react'

const IssueButton = ({ onIssue, loading = false, disabled = false, selectedUser, selectedBook }) => {
  const isDisabled = disabled || loading || !selectedUser || !selectedBook

  const handleClick = () => {
    if (!isDisabled && onIssue) {
      onIssue({
        user: selectedUser,
        book: selectedBook,
        issueDate: new Date().toISOString().split('T')[0],
        returnDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 14 days from now
      })
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={isDisabled}
      className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
        isDisabled
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
          : 'bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
      }`}
    >
      {loading ? (
        <span className="flex items-center justify-center">
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing...
        </span>
      ) : (
        'Issue Book'
      )}
    </button>
  )
}

export default IssueButton
