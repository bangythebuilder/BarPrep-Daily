"use client";

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useUser from '@/utils/useUser';

export default function HomePage() {
  const { data: user, loading } = useUser();
  const navigate = useNavigate();
  const [showFeatures, setShowFeatures] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (user) {
        // User is authenticated, redirect to today page
        navigate('/today');
      } else {
        // User not authenticated, show landing page
        setShowFeatures(true);
      }
    }
  }, [loading, user, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!showFeatures) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">⚖️</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">BarPrep Daily</h1>
                <p className="text-sm text-gray-600">Your daily bar exam preparation companion</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => navigate('/account/signin')}
                className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate('/account/signup')}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Start Free Trial
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Master One Legal Rule Every Day
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Transform your bar exam preparation with daily practice that actually works. 
            Join 10,000+ successful students who passed their bar exam.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/account/signup')}
              className="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Start 7-Day Free Trial
            </button>
            <button
              onClick={() => navigate('/account/signin')}
              className="px-8 py-4 border-2 border-blue-600 text-blue-600 text-lg font-semibold rounded-lg hover:bg-blue-50 transition-colors"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Everything You Need to Pass the Bar
            </h3>
            <p className="text-lg text-gray-600">
              Comprehensive features designed for bar exam success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Daily Rules */}
            <div className="bg-blue-50 rounded-xl p-8">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <span className="text-white text-xl">📚</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">1000+ Legal Rules</h4>
              <p className="text-gray-600 mb-4">
                All major bar exam subjects covered with daily rule delivery and practice questions.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Constitutional Law</li>
                <li>• Contracts & Torts</li>
                <li>• Criminal Law & Evidence</li>
                <li>• Property & Real Estate</li>
              </ul>
            </div>

            {/* Bar Exam Questions */}
            <div className="bg-green-50 rounded-xl p-8">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <span className="text-white text-xl">📝</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Real Exam Questions</h4>
              <p className="text-gray-600 mb-4">
                Practice with actual MBE questions, state essays, and performance tests.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• MBE Practice Questions</li>
                <li>• State-Specific Essays</li>
                <li>• Performance Tests</li>
                <li>• Detailed Explanations</li>
              </ul>
            </div>

            {/* Legal Research */}
            <div className="bg-purple-50 rounded-xl p-8">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <span className="text-white text-xl">🔍</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Legal Research</h4>
              <p className="text-gray-600 mb-4">
                Access 50+ jurisdictions and comprehensive case law database.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 50+ Jurisdictions</li>
                <li>• Case Law Database</li>
                <li>• Statute Research</li>
                <li>• AI-Powered Search</li>
              </ul>
            </div>

            {/* Progress Tracking */}
            <div className="bg-orange-50 rounded-xl p-8">
              <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                <span className="text-white text-xl">📊</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Progress Tracking</h4>
              <p className="text-gray-600 mb-4">
                Track your daily streak, achievements, and personalized learning path.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Daily Streaks</li>
                <li>• Achievement Badges</li>
                <li>• Weak Area Analysis</li>
                <li>• Personalized Goals</li>
              </ul>
            </div>

            {/* Weekend Drills */}
            <div className="bg-red-50 rounded-xl p-8">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
                <span className="text-white text-xl">🎯</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Weekend Drills</h4>
              <p className="text-gray-600 mb-4">
                Intensive practice sessions to identify and improve weak areas.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Focused Practice</li>
                <li>• Weak Area Drills</li>
                <li>• Timed Sessions</li>
                <li>• Performance Analysis</li>
              </ul>
            </div>

            {/* Mobile & Web */}
            <div className="bg-indigo-50 rounded-xl p-8">
              <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center mb-4">
                <span className="text-white text-xl">📱</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Mobile & Web</h4>
              <p className="text-gray-600 mb-4">
                Study anywhere with our mobile app and web platform.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• iOS & Android Apps</li>
                <li>• Web Dashboard</li>
                <li>• Offline Access</li>
                <li>• Sync Across Devices</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Join 10,000+ Successful Students
            </h3>
            <p className="text-lg text-gray-600">
              See what our students say about their bar exam success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {'★'.repeat(5)}
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "I went from struggling to scoring in the 90th percentile just by doing one rule daily. This app changed everything!"
              </p>
              <div className="font-semibold text-gray-900">Sarah M.</div>
              <div className="text-sm text-gray-500">Passed NY Bar</div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {'★'.repeat(5)}
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "The research feature saved me hours during bar prep. Worth every penny! The weekend drills helped me identify my weak areas."
              </p>
              <div className="font-semibold text-gray-900">Michael R.</div>
              <div className="text-sm text-gray-500">Passed CA Bar</div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {'★'.repeat(5)}
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "Weekend drills helped me identify my weak areas and improve quickly. The daily routine kept me consistent and motivated."
              </p>
              <div className="font-semibold text-gray-900">Jessica L.</div>
              <div className="text-sm text-gray-500">Passed TX Bar</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold text-white mb-6">
            Start Your 7-Day FREE Trial
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Transform your bar prep with daily practice that actually works. 
            No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/account/signup')}
              className="px-8 py-4 bg-white text-blue-600 text-lg font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Get Started Free
            </button>
            <button
              onClick={() => navigate('/account/signin')}
              className="px-8 py-4 border-2 border-white text-white text-lg font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              Sign In
            </button>
          </div>
          <p className="text-blue-200 text-sm mt-4">
            Join 10,000+ students who passed their bar exam
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">⚖️</span>
                </div>
                <div className="text-xl font-bold">BarPrep Daily</div>
              </div>
              <p className="text-gray-400">
                Your trusted bar exam preparation companion
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Daily Rules</li>
                <li>Bar Exam Questions</li>
                <li>Legal Research</li>
                <li>Progress Tracking</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Twitter</li>
                <li>LinkedIn</li>
                <li>Email</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 BarPrep Daily. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}