import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Star, TrendingUp, Shield, Zap, Users } from 'lucide-react'

const ResultCard = ({ result, onViewBadge }) => {
  if (!result) return null

  const getSkillLevel = (confidence) => {
    if (confidence >= 90) return { level: 'Expert', color: 'text-purple-600', bg: 'bg-purple-100' }
    if (confidence >= 70) return { level: 'Advanced', color: 'text-green-600', bg: 'bg-green-100' }
    if (confidence >= 50) return { level: 'Intermediate', color: 'text-blue-600', bg: 'bg-blue-100' }
    return { level: 'Beginner', color: 'text-yellow-600', bg: 'bg-yellow-100' }
  }

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        type: "spring",
        stiffness: 100
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-4xl mx-auto bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-2xl border border-white/50 overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-500 to-accent-400 p-8 text-white">
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-between"
        >
          <div>
            <h2 className="text-3xl font-bold mb-2">Skill Analysis Complete!</h2>
            <p className="text-primary-100 text-lg">
              Your expertise has been verified by our AI system
            </p>
          </div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Shield className="w-16 h-16 text-white/90" />
          </motion.div>
        </motion.div>
      </div>

      <div className="p-8">
        {/* Overall Score */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-between mb-8 p-6 bg-white rounded-2xl shadow-lg"
        >
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Overall Trust Score</h3>
            <p className="text-gray-600">Based on comprehensive AI analysis</p>
          </div>
          <div className="text-center">
            <div className="relative w-24 h-24">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                  fill="none"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: '0 251' }}
                  animate={{ strokeDasharray: `${(result.overallScore / 100) * 251} 251` }}
                  transition={{ duration: 2, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2E8B57" />
                    <stop offset="100%" stopColor="#FF6B35" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                  {result.overallScore}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={itemVariants}
          className="grid md:grid-cols-2 gap-6 mb-8"
        >
          {result.skills?.map((skill, index) => {
            const { level, color, bg } = getSkillLevel(skill.confidence)
            return (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                custom={index}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-semibold text-gray-900">{skill.name}</h4>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${bg} ${color}`}>
                    {level}
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Confidence Level</span>
                    <span className="font-semibold">{skill.confidence}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.confidence}%` }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className={`h-3 rounded-full ${
                        skill.confidence >= 80 ? 'bg-green-500' : 
                        skill.confidence >= 60 ? 'bg-blue-500' : 
                        'bg-yellow-500'
                      }`}
                    />
                  </div>
                  
                  {skill.details && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">{skill.details}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onViewBadge}
            className="bg-gradient-to-r from-primary-500 to-accent-400 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-3"
          >
            <CheckCircle className="w-5 h-5" />
            <span>View Verified Badge</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-primary-500 text-primary-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-50 transition-all duration-300 flex items-center space-x-3"
          >
            <TrendingUp className="w-5 h-5" />
            <span>Share Results</span>
          </motion.button>
        </motion.div>

        {/* Features */}
        <motion.div
          variants={itemVariants}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center"
        >
          {[
            { icon: Shield, text: 'Blockchain Verified', color: 'text-blue-500' },
            { icon: Zap, text: 'AI Powered', color: 'text-yellow-500' },
            { icon: CheckCircle, text: 'Industry Standard', color: 'text-green-500' },
            { icon: Users, text: 'Employer Trusted', color: 'text-purple-500' },
          ].map((feature, index) => (
            <motion.div
              key={feature.text}
              variants={itemVariants}
              className="p-4 bg-white rounded-lg shadow-sm border"
            >
              <feature.icon className={`w-8 h-8 mx-auto mb-2 ${feature.color}`} />
              <p className="text-sm font-medium text-gray-700">{feature.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default ResultCard