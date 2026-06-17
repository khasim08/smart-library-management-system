import React from 'react'

const StatusBadge = ({ status, size = 'medium' }) => {
  const getStatusConfig = (status) => {
    switch (status.toLowerCase()) {
      case 'returned':
        return {
          color: 'bg-green-100 text-green-800',
          icon: '',
          label: 'Returned'
        }
      case 'issued':
      case 'borrowed':
        return {
          color: 'bg-blue-100 text-blue-800',
          icon: '',
          label: 'Issued'
        }
      case 'overdue':
        return {
          color: 'bg-red-100 text-red-800',
          icon: '',
          label: 'Overdue'
        }
      case 'reserved':
        return {
          color: 'bg-yellow-100 text-yellow-800',
          icon: '',
          label: 'Reserved'
        }
      case 'lost':
        return {
          color: 'bg-gray-100 text-gray-800',
          icon: '',
          label: 'Lost'
        }
      case 'damaged':
        return {
          color: 'bg-orange-100 text-orange-800',
          icon: '',
          label: 'Damaged'
        }
      default:
        return {
          color: 'bg-gray-100 text-gray-800',
          icon: '',
          label: status
        }
    }
  }

  const getSizeClasses = (size) => {
    switch (size) {
      case 'small':
        return 'px-2 py-1 text-xs'
      case 'large':
        return 'px-4 py-2 text-base'
      default:
        return 'px-3 py-1 text-sm'
    }
  }

  const config = getStatusConfig(status)
  const sizeClasses = getSizeClasses(size)

  return (
    <span className={`inline-flex items-center font-medium rounded-full ${config.color} ${sizeClasses}`}>
      <span className="mr-1">{config.icon}</span>
      {config.label}
    </span>
  )
}

export default StatusBadge
