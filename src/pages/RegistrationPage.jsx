import React from 'react'
import Navbar from '../components/Navbar'
import RegisterForm from '../components/RegisterForm'

const RegistrationPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl w-full">
          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Join Smart Library
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Create your account to access our AI-powered library management system with intelligent recommendations and automated services.
            </p>
          </div>

          {/* Registration Form */}
          <RegisterForm />

          {/* Additional Information */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">
              Registration Information
            </h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Users can browse books and receive personalized recommendations</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Librarians can manage inventory and handle book issues/returns</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Admin accounts are created manually by system administrators</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Valid Student ID or Employee ID is required for verification</span>
              </li>
            </ul>
          </div>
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

export default RegistrationPage
