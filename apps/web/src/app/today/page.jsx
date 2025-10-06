"use client";

import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function TodayPage() {
  const navigate = useNavigate();
  const [dailyRule, setDailyRule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      // Redirect to sign in if not authenticated
      navigate('/account/signin');
      return;
    }

    setUser(JSON.parse(userData));
    // Fetch today's rule
    fetchTodayRule();
  }, [navigate]);

  const fetchTodayRule = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/user/daily-rule');
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.data) {
          setDailyRule(data.data.rule);
        } else {
          console.error('Failed to fetch daily rule:', data.error);
        }
      } else {
        console.error('Failed to fetch daily rule');
      }
    } catch (error) {
      console.error('Error fetching daily rule:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    navigate('/account/signin');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading today's rule...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect to sign in
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">⚖️</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">BarPrep Daily</h1>
                <p className="text-sm text-gray-600">Welcome back, {user.name}</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Today's Legal Rule</h2>
            <p className="text-gray-600">Your daily bar exam preparation</p>
          </div>

          {dailyRule ? (
            <div className="space-y-6">
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                <h2 className="text-xl font-semibold text-blue-900 mb-2">
                  {dailyRule.title}
                </h2>
                <p className="text-blue-800">{dailyRule.description}</p>
              </div>

              <div className="prose max-w-none">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Rule Details</h3>
                <div className="text-gray-700 whitespace-pre-wrap">
                  {dailyRule.content}
                </div>
              </div>

              {dailyRule.questions && dailyRule.questions.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Practice Questions</h3>
                  <div className="space-y-4">
                    {dailyRule.questions.map((question, index) => (
                      <div key={index} className="bg-gray-50 p-4 rounded-lg">
                        <p className="font-medium text-gray-900 mb-2">
                          {index + 1}. {question.question}
                        </p>
                        <div className="space-y-2">
                          {question.options.map((option, optIndex) => (
                            <label key={optIndex} className="flex items-center">
                              <input
                                type="radio"
                                name={`question-${index}`}
                                value={optIndex}
                                className="mr-2"
                              />
                              <span className="text-gray-700">{option}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center pt-6 border-t">
                <button
                  onClick={() => navigate('/admin')}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Admin Panel
                </button>
                <button
                  onClick={fetchTodayRule}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Refresh Rule
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Rule Available</h3>
              <p className="text-gray-600 mb-4">
                There's no rule available for today. Check back later or contact support.
              </p>
              <button
                onClick={fetchTodayRule}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>© 2024 BarPrep Daily. All rights reserved.</p>
            <p className="mt-1">Your trusted bar exam preparation companion</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
