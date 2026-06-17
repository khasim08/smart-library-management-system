import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <section className="bg-linear-to-r from-blue-50 to-indigo-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Smart Library Management System
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            An AI-powered library system for automated book management, intelligent recommendations, and demand prediction.
          </p>
          <Link 
            to="/register"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
