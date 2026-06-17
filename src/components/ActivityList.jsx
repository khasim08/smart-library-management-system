 import React from 'react'

const ActivityList = ({ activities }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start space-x-3 pb-3 border-b border-gray-100 last:border-b-0">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm shrink-0 ${
              activity.type === 'borrow' || activity.type === 'issue' ? 'bg-blue-500' :
              activity.type === 'return' ? 'bg-green-500' :
              activity.type === 'recommend' ? 'bg-purple-500' :
              activity.type === 'alert' ? 'bg-red-500' :
              'bg-gray-500'
            }`}>
              {activity.type === 'borrow' || activity.type === 'issue' ? '📚' :
               activity.type === 'return' ? '↩️' :
               activity.type === 'recommend' ? '✨' :
               activity.type === 'alert' ? '⚠️' :
               '📝'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900 font-medium">{activity.title}</p>
              <p className="text-xs text-gray-500 mt-1">{activity.description}</p>
              <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
      {activities.length === 0 && (
        <p className="text-gray-500 text-center py-4">No recent activity</p>
      )}
    </div>
  )
}

export default ActivityList
