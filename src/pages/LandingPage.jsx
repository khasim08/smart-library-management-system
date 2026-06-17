import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import FeaturesCard from '../components/FeaturesCard'

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <HeroSection />
      <FeaturesCard />
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">Smart Library Management System</h3>
            <p className="text-gray-400">
              © 2026 Smart Library Management. @SCET .
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage

