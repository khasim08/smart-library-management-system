const FeaturesCard = () => {
  const features = [
    {
      title: "AI-based book recommendation",
      description: "Get personalized book suggestions based on your reading history and preferences using advanced AI algorithms.",
      icon: ""
    },
    {
      title: "Intelligent demand prediction",
      description: "Predict book demand and optimize inventory with machine learning-powered analytics.",
      icon: ""
    },
    {
      title: "Automated issue & return",
      description: "Streamlined book checkout and return process with automated tracking and notifications.",
      icon: ""
    },
    {
      title: "Role-based access",
      description: "Secure access control with different permissions for Admin, Librarian, and User roles.",
      icon: ""
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300 border border-gray-200"
            >
              <div className="text-4xl mb-4 text-center">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesCard
