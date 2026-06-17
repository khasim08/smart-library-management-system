import React from 'react'
import { useNavigate } from 'react-router-dom'

const QuickActionButtons = ({ onAction, user }) => {
  const navigate = useNavigate()

  let actions = []

  if (user?.role === 'admin') {
    actions = [
      { 
        id: 'reports', 
        title: 'System Reports', 
        description: 'View analytics and reports', 
        icon: '📊', 
        color: 'blue', 
        path: '/reports' 
      },
      { 
        id: 'prediction', 
        title: 'Demand Prediction', 
        description: 'AI-powered forecasting', 
        icon: '🔮', 
        color: 'purple', 
        path: '/ai/prediction' 
      },
      { 
        id: 'issue', 
        title: 'Issue Book', 
        description: 'Issue books to users', 
        icon: '📤', 
        color: 'green', 
        path: '/books/issue' 
      },
      { 
        id: 'return', 
        title: 'Return Book', 
        description: 'Process book returns', 
        icon: '📥', 
        color: 'yellow', 
        path: '/books/return' 
      }
    ]
  } else if (user?.role === 'librarian') {
    actions = [
      { 
        id: 'issue', 
        title: 'Issue Book', 
        description: 'Issue books to users', 
        icon: '📤', 
        color: 'green', 
        path: '/books/issue' 
      },
      { 
        id: 'return', 
        title: 'Return Book', 
        description: 'Process book returns', 
        icon: '📥', 
        color: 'yellow', 
        path: '/books/return' 
      },
      { 
        id: 'search', 
        title: 'Search Books', 
        description: 'Find books in inventory', 
        icon: '🔍', 
        color: 'blue', 
        path: '/books/search' 
      },
      { 
        id: 'prediction', 
        title: 'Demand Prediction', 
        description: 'View demand trends', 
        icon: '🔮', 
        color: 'purple', 
        path: '/ai/prediction' 
      }
    ]
  } else {
    // Default to User role
    actions = [
      { 
        id: 'search', 
        title: 'Search Books', 
        description: 'Find books by title or author', 
        icon: '🔍', 
        color: 'blue', 
        path: '/books/search' 
      },
      { 
        id: 'history', 
        title: 'My History', 
        description: 'View your borrowed books', 
        icon: '📖', 
        color: 'green', 
        path: '/history' 
      },
      { 
        id: 'recommendations', 
        title: 'Recommendations', 
        description: 'AI-powered suggestions', 
        icon: '✨', 
        color: 'purple', 
        path: '/ai/recommendations' 
      },
      { 
        id: 'profile', 
        title: 'My Profile', 
        description: 'Manage account settings', 
        icon: '👤', 
        color: 'yellow', 
        path: null // Profile page not implemented yet
      }
    ]
  }

  const colorClasses = {
    blue: 'bg-blue-500 hover:bg-blue-600',
    green: 'bg-green-500 hover:bg-green-600',
    purple: 'bg-purple-500 hover:bg-purple-600',
    yellow: 'bg-yellow-500 hover:bg-yellow-600'
  }

  const handleActionClick = (action) => {
    if (action.path) {
      navigate(action.path)
    } else if (action.id === 'profile') {
      alert('Profile management coming soon!')
    } else if (onAction) {
      onAction(action.id)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Quick Actions ({user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'User'})
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => handleActionClick(action)}
            className={`p-4 rounded-lg text-white transition-colors duration-200 ${colorClasses[action.color]} text-left`}
          >
            <div className="text-2xl mb-2">{action.icon}</div>
            <h4 className="font-semibold mb-1">{action.title}</h4>
            <p className="text-sm opacity-90">{action.description}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

export default QuickActionButtons
