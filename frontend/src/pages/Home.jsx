import React, { useState } from 'react'
import { motion } from 'framer-motion'
import UploadVideo from '../components/UploadVideo'
import ResultCard from '../components/ResultCard'
import { Star, Shield, Zap, TrendingUp, Users, Award } from 'lucide-react'

const Home = () => {
  const [analysisResult, setAnalysisResult] = useState(null)

  // Mock function to simulate analysis result
  const handleMockAnalysis = () => {
    setAnalysisResult({
      overallScore: 87,
      skills: [
        { name: 'Web Development', confidence: 92, details: 'Excellent React and Node.js skills demonstrated' },
        { name: 'UI/UX Design', confidence: 78, details: 'Strong design sense with good attention to detail' },
        { name: 'Problem Solving', confidence: 85, details: 'Effective debugging and algorithmic thinking' },
        { name: 'Communication', confidence: 82, details: 'Clear explanations and professional presentation' },
      ]
    })
  }

  const features = [
    {
      icon: Shield,
      title: 'Blockchain Verified',
      description: 'Every skill badge is permanently recorded on Hedera Hashgraph for ultimate trust',
      color: 'blue'
    },
    {
      icon: Zap,
      title: 'AI Powered Analysis',
      description: 'Advanced computer vision analyzes your skills with 95%+ accuracy',
      color: 'yellow'
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Get better projects and higher pay with verified credentials',
      color: 'green'
    },
    {
      icon: Users,
      title: 'Employer Trust',
      description: 'Build instant credibility with blockchain-verified skill badges',
      color: 'purple'
    }
  ]

  const stats = [
    { number: '50,000+', label: 'Skills Verified' },
    { number: '95%', label: 'Accuracy Rate' },
    { number: '2.5x', label: 'More Job Offers' },
    { number: '30s', label: 'Average Verification' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-accent-500 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6 bangla-font"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              সঞ্চয় প্রত্যাশা
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Bangladesh's First AI-Powered Trust Ecosystem for Freelancers
            </motion.p>
            <motion.p 
              className="text-lg mb-12 text-primary-200 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Verify your skills with AI, get blockchain-certified badges, and unlock better opportunities 
              in the digital economy. Built for Bangladesh, trusted by the world.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 px-8 py-4 rounded-xl font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center space-x-3"
              >
                <Award className="w-5 h-5" />
                <span>Start Verification</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300"
              >
                Watch Demo
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Animated background elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 left-10 w-4 h-4 bg-white/30 rounded-full"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          className="absolute top-1/3 right-20 w-6 h-6 bg-white/20 rounded-full"
        />
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 2 }}
          className="absolute bottom-1/4 left-1/4 w-3 h-3 bg-white/40 rounded-full"
        />
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Shonchoy?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're building the future of trust in Bangladesh's digital economy
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className={`w-12 h-12 bg-${feature.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Upload Section */}
      <section className="py-20">
        {analysisResult ? (
          <ResultCard 
            result={analysisResult} 
            onViewBadge={() => window.location.href = '/badges'}
          />
        ) : (
          <UploadVideo />
        )}
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            Ready to Boost Your Career?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl mb-8 text-primary-100"
          >
            Join 50,000+ freelancers who have already verified their skills and increased their earnings
          </motion.p>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            viewport={{ once: true }}
            onClick={handleMockAnalysis}
            className="bg-white text-primary-600 px-8 py-4 rounded-xl font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300"
          >
            Get Verified Now
          </motion.button>
        </div>
      </section>
    </div>
  )
}

export default Home