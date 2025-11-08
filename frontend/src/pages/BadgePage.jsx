import React from 'react'
import { motion } from 'framer-motion'
import { Shield, CheckCircle, Star, Download, Share2, QrCode, ExternalLink } from 'lucide-react'

const BadgePage = () => {
  const badges = [
    {
      id: 1,
      name: 'Full Stack Developer',
      level: 'Expert',
      score: 92,
      issued: '2024-01-15',
      expires: '2025-01-15',
      verification: 'https://hashscan.io/testnet/transaction/0x1234...5678',
      skills: ['React', 'Node.js', 'MongoDB', 'Express'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 2,
      name: 'UI/UX Designer',
      level: 'Advanced',
      score: 78,
      issued: '2024-01-10',
      expires: '2025-01-10',
      verification: 'https://hashscan.io/testnet/transaction/0x1234...5679',
      skills: ['Figma', 'Prototyping', 'User Research', 'Wireframing'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 3,
      name: 'Digital Marketer',
      level: 'Intermediate',
      score: 65,
      issued: '2024-01-05',
      expires: '2025-01-05',
      verification: 'https://hashscan.io/testnet/transaction/0x1234...5680',
      skills: ['SEO', 'Social Media', 'Content Writing', 'Analytics'],
      color: 'from-green-500 to-emerald-500'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 bangla-font">
            আমার ভেরিফাইড ব্যাজ
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your blockchain-verified skill credentials. Share them with employers and boost your credibility.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {badges.map((badge) => (
            <motion.div
              key={badge.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
            >
              {/* Badge Header */}
              <div className={`bg-gradient-to-r ${badge.color} p-6 text-white relative overflow-hidden`}>
                <div className="absolute top-4 right-4">
                  <Shield className="w-12 h-12 text-white/20" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold">{badge.name}</h3>
                      <p className="text-white/80">{badge.level}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold">{badge.score}%</div>
                      <div className="text-white/80 text-sm">Score</div>
                    </div>
                  </div>
                  
                  {/* Score Ring */}
                  <div className="relative w-20 h-20 mx-auto mb-4">
                    <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="8"
                        fill="none"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="white"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                        initial={{ strokeDasharray: '0 251' }}
                        animate={{ strokeDasharray: `${(badge.score / 100) * 251} 251` }}
                        transition={{ duration: 2, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Badge Content */}
              <div className="p-6">
                {/* Skills */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Verified Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {badge.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-600">Issued</p>
                    <p className="font-semibold text-gray-900">{badge.issued}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Expires</p>
                    <p className="font-semibold text-gray-900">{badge.expires}</p>
                  </div>
                </div>

                {/* Verification */}
                <div className="mb-6 p-4 bg-green-50 rounded-xl border border-green-200">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-green-800">Blockchain Verified</p>
                      <a 
                        href={badge.verification} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-green-600 hover:text-green-700 flex items-center space-x-1"
                      >
                        <span>View on HashScan</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-gray-900 text-white py-3 px-4 rounded-xl font-semibold text-sm hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 border-2 border-gray-300 text-gray-700 py-3 px-4 rounded-xl font-semibold text-sm hover:border-gray-400 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 border-2 border-gray-300 text-gray-700 rounded-xl hover:border-gray-400 transition-colors"
                  >
                    <QrCode className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {badges.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-16 h-16 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No Badges Yet</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Start your skill verification journey today. Upload a video demonstrating your skills and get your first blockchain-verified badge.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-primary-500 to-accent-400 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Get Your First Badge
            </motion.button>
          </motion.div>
        )}

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          <div className="bg-white p-6 rounded-2xl shadow-lg border text-center">
            <div className="text-2xl font-bold text-primary-600">{badges.length}</div>
            <div className="text-sm text-gray-600">Total Badges</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border text-center">
            <div className="text-2xl font-bold text-accent-400">
              {Math.max(...badges.map(b => b.score))}%
            </div>
            <div className="text-sm text-gray-600">Highest Score</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border text-center">
            <div className="text-2xl font-bold text-green-500">
              {badges.filter(b => b.score >= 80).length}
            </div>
            <div className="text-sm text-gray-600">Expert Level</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border text-center">
            <div className="text-2xl font-bold text-purple-500">100%</div>
            <div className="text-sm text-gray-600">Verification Rate</div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default BadgePage