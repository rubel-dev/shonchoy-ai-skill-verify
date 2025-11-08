 import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Upload, CheckCircle, Loader, Star, Users, Target, Clock } from "lucide-react";
import axios from "axios";

const UploadVideo = () => {
  const [videoFile, setVideoFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith("video/")) {
      if (file.size > 100 * 1024 * 1024) { // 100MB limit
        setError("File size too large. Please select a video under 100MB.");
        return;
      }
      setVideoFile(file);
      setAnalysisResult(null);
      setError(null);
    } else {
      setError("Please select a valid video file (MP4, MOV, AVI, etc.)");
    }
  };

  const handleUpload = async () => {
    if (!videoFile) return;

    setIsUploading(true);
    setUploadProgress(0);
    setError(null);

    const formData = new FormData();
    formData.append("video", videoFile);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/videos/analyze",
        formData,
        {
          headers: { 
            "Content-Type": "multipart/form-data",
          },
          timeout: 120000, // 120 seconds timeout
          onUploadProgress: (progressEvent) => {
            if (progressEvent.total) {
              const progress = Math.round(
                (progressEvent.loaded * 100) / progressEvent.total
              );
              setUploadProgress(progress);
            }
          },
        }
      );
      
      setAnalysisResult(response.data);
    } catch (error) {
      console.error("Upload failed:", error);
      
      if (error.code === 'ERR_NETWORK') {
        setError("Cannot connect to server. Make sure backend is running on port 5000.");
      } else if (error.response) {
        setError(`Server error: ${error.response.data.message || error.response.statusText}`);
      } else if (error.code === 'ECONNABORTED') {
        setError("Request timeout. Please try again with a smaller video file.");
      } else {
        setError("Upload failed. Please try again.");
      }
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleTestAnalysis = async () => {
    setIsUploading(true);
    setError(null);

    try {
      const response = await axios.post("http://localhost:5000/api/videos/test-analysis");
      setAnalysisResult(response.data);
    } catch (error) {
      setError("Test analysis failed: " + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  const resetUpload = () => {
    setVideoFile(null);
    setAnalysisResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const renderSkillCard = (skill, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm"
    >
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-gray-800">{skill.skill}</h4>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          skill.level === 'Advanced' ? 'bg-green-100 text-green-800' :
          skill.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
          'bg-blue-100 text-blue-800'
        }`}>
          {skill.level}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-3">{skill.activity}</p>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-500">Confidence: {(skill.confidence * 100).toFixed(0)}%</span>
        <span className="text-gray-500">At: {skill.timestamp}s</span>
      </div>
    </motion.div>
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">🎥 আপনার দক্ষতা যাচাই করুন</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          আপনার ভিডিও আপলোড করুন এবং AI-এর মাধ্যমে আপনার কমিউনিকেশন, লিডারশিপ এবং টেকনিক্যাল স্কিলস্ মূল্যায়ন করুন
        </p>
      </div>

      {!videoFile && !analysisResult && (
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 p-12 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors text-center"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => handleFileSelect(e.target.files[0])}
              accept="video/*"
              className="hidden"
            />
            <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-lg text-gray-600 mb-2">ভিডিও আপলোড করুন</p>
            <p className="text-sm text-gray-500">MP4, MOV, AVI - সর্বোচ্চ ১০০MB</p>
          </div>

          <div className="border-2 border-dashed border-green-300 bg-green-50 p-8 rounded-xl text-center">
            <Target className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-3">ডেমো টেস্ট করুন</h3>
            <p className="text-gray-600 mb-4">বিনা ভিডিও আপলোডে টেস্ট করুন আমাদের সিস্টেম</p>
            <button
              onClick={handleTestAnalysis}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              ডেমো রেজাল্ট দেখুন
            </button>
          </div>
        </div>
      )}

      {videoFile && !analysisResult && (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <div className="text-left">
                <p className="font-medium text-gray-800">{videoFile.name}</p>
                <p className="text-sm text-gray-500">
                  {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>
            <button
              onClick={resetUpload}
              className="text-gray-500 hover:text-gray-700"
            >
              পরিবর্তন করুন
            </button>
          </div>

          {!isUploading ? (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleUpload}
              className="w-full py-3 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition-colors font-medium"
            >
              দক্ষতা বিশ্লেষণ করুন
            </motion.button>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3">
                <Loader className="w-5 h-5 animate-spin text-green-600" />
                <span className="text-gray-700 font-medium">আপনার ভিডিও বিশ্লেষণ করা হচ্ছে...</span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  style={{ width: `${uploadProgress}%` }}
                  className="h-2 bg-green-500 rounded-full transition-all duration-300"
                ></div>
              </div>
              <p className="text-sm text-gray-500">{uploadProgress}% আপলোড হয়েছে</p>
            </div>
          )}
        </div>
      )}

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg max-w-2xl mx-auto"
        >
          <p className="text-red-700 font-medium">❌ {error}</p>
          <button
            onClick={resetUpload}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
          >
            আবার চেষ্টা করুন
          </button>
        </motion.div>
      )}

      {analysisResult && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-white p-6 rounded-xl shadow-lg border border-gray-200"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-green-700">
                ✅ দক্ষতা বিশ্লেষণ রেজাল্ট
              </h3>
              {analysisResult.demo && (
                <p className="text-orange-600 font-medium mt-1">
                  🎭 ডেমো মোড - বাস্তব ডেটা দেখতে ভিডিও আপলোড করুন
                </p>
              )}
            </div>
            <button
              onClick={resetUpload}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
            >
              নতুন ভিডিও বিশ্লেষণ
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-blue-800">মোট দক্ষতা</span>
              </div>
              <p className="text-2xl font-bold text-blue-600 mt-2">
                {analysisResult.skills.detected_skills?.length || 7}
              </p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-green-800">আত্মবিশ্বাস</span>
              </div>
              <p className="text-2xl font-bold text-green-600 mt-2">
                {(analysisResult.skills.overall_confidence * 100)?.toFixed(0) || '85'}%
              </p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-purple-600" />
                <span className="font-semibold text-purple-800">ভিডিও দৈর্ঘ্য</span>
              </div>
              <p className="text-2xl font-bold text-purple-600 mt-2">
                {analysisResult.skills.video_duration || '30s'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {analysisResult.skills.detected_skills?.map((skill, index) => 
              renderSkillCard(skill, index)
            )}
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">বিশ্লেষণ সারাংশ:</h4>
            <p className="text-gray-600">
              {analysisResult.message} {analysisResult.note && `(${analysisResult.note})`}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default UploadVideo;