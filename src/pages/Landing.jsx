import React from 'react'
import { Link } from 'react-router-dom'
import { Cloud, MapPin, TrendingUp, Bell, Shield, Zap } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

/**
 * Landing Page
 * Homepage with features and call-to-action
 */
const Landing = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Global Coverage',
      description: 'Get accurate weather data for any city worldwide'
    },
    {
      icon: TrendingUp,
      title: 'Detailed Forecasts',
      description: 'Hourly and 7-day forecasts with temperature trends'
    },
    {
      icon: Bell,
      title: 'Smart Alerts',
      description: 'Stay informed with personalized weather notifications'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your data is protected with Firebase authentication'
    },
    {
      icon: Zap,
      title: 'Real-time Updates',
      description: 'Always get the most current weather information'
    },
    {
      icon: Cloud,
      title: 'Beautiful UI',
      description: 'Clean, modern interface with dark mode support'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="flex-1 bg-gradient-to-br from-primary-500 to-primary-700 text-white">
        <div className="container-custom py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <Cloud className="w-20 h-20 mx-auto mb-6 animate-bounce" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Your Personal Weather Companion
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Get accurate weather forecasts, hourly updates, and 7-day predictions for any city in the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="bg-white text-primary-600 hover:bg-primary-50 font-bold py-4 px-8 rounded-lg text-lg transition-all hover:shadow-xl hover:-translate-y-1"
              >
                Get Started Free
              </Link>
              <Link
                to="/login"
                className="bg-primary-600 hover:bg-primary-800 border-2 border-white font-bold py-4 px-8 rounded-lg text-lg transition-all hover:shadow-xl hover:-translate-y-1"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose WeatherApp?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We provide comprehensive weather data with a beautiful, easy-to-use interface that works on all devices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who trust WeatherApp for accurate weather forecasts every day.
          </p>
          <Link
            to="/signup"
            className="inline-block bg-white text-primary-600 hover:bg-primary-50 font-bold py-4 px-8 rounded-lg text-lg transition-all hover:shadow-xl hover:-translate-y-1"
          >
            Create Free Account
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Landing