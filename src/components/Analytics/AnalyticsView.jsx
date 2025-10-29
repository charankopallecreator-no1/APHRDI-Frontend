import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle, Star, Zap, TrendingUp } from 'lucide-react';
import api from '../../services/api';

export default function AnalyticsView() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const response = await api.adaptive.getAnalytics();
      setAnalytics(response.data.data);
    } catch (error) {
      console.error('Error loading analytics:', error);
      // Demo data
      setAnalytics({
        overview: {
          totalQuizzesTaken: 15,
          passRate: 87,
          averageScore: 85,
          completedModules: 8,
          totalPoints: 1250,
          currentLevel: 5,
          rank: 'Silver'
        },
        categoryPerformance: {
          'Leadership': { attempts: 5, average: '88', passRate: '90' },
          'Technical': { attempts: 4, average: '82', passRate: '85' },
          'Soft Skills': { attempts: 3, average: '90', passRate: '95' }
        },
        recentActivity: {
          currentStreak: 7,
          longestStreak: 12
        },
        badges: []
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <TrendingUp className="w-8 h-8 text-purple-600" />
        <h2 className="text-3xl font-bold text-gray-800">My Learning Analytics</h2>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          icon={BookOpen}
          label="Quizzes Taken"
          value={analytics?.overview?.totalQuizzesTaken || 0}
          color="bg-blue-500"
        />
        <StatCard
          icon={CheckCircle}
          label="Pass Rate"
          value={`${analytics?.overview?.passRate || 0}%`}
          color="bg-green-500"
        />
        <StatCard
          icon={Star}
          label="Avg Score"
          value={`${analytics?.overview?.averageScore || 0}%`}
          color="bg-purple-500"
        />
        <StatCard
          icon={Zap}
          label="Current Streak"
          value={`${analytics?.recentActivity?.currentStreak || 0} days`}
          color="bg-orange-500"
        />
      </div>

      {/* Performance Summary */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Overall Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">
              {analytics?.overview?.completedModules || 0}
            </div>
            <p className="text-gray-600">Modules Completed</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">
              {analytics?.overview?.totalPoints || 0}
            </div>
            <p className="text-gray-600">Total Points</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-600 mb-2">
              Level {analytics?.overview?.currentLevel || 1}
            </div>
            <p className="text-gray-600">Current Level</p>
          </div>
        </div>
      </div>

      {/* Category Performance */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Performance by Category</h3>
        <div className="space-y-4">
          {analytics?.categoryPerformance && Object.entries(analytics.categoryPerformance).map(([category, stats]) => (
            <div key={category}>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-gray-700">{category}</span>
                <span className="text-sm text-gray-600">{stats.average}% avg</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all ${
                    parseFloat(stats.average) >= 80 ? 'bg-green-500' :
                    parseFloat(stats.average) >= 60 ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}
                  style={{ width: `${stats.average}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {stats.attempts} attempts • {stats.passRate}% pass rate
              </p>
            </div>
          ))}
        </div>

        {(!analytics?.categoryPerformance || Object.keys(analytics.categoryPerformance).length === 0) && (
          <div className="text-center py-8 text-gray-500">
            Complete some quizzes to see category performance
          </div>
        )}
      </div>

      {/* Streak Info */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-orange-100 mb-2">Learning Streak</p>
            <h3 className="text-5xl font-bold mb-2">🔥 {analytics?.recentActivity?.currentStreak || 0} Days</h3>
            <p className="text-orange-100">
              Longest Streak: {analytics?.recentActivity?.longestStreak || 0} days
            </p>
          </div>
          <Zap className="w-24 h-24 opacity-20" />
        </div>
      </div>

      {/* Progress Insights */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Insights & Recommendations</h3>
        <div className="space-y-3">
          {analytics?.overview?.passRate >= 80 ? (
            <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-green-800">Excellent Performance!</p>
                <p className="text-sm text-green-700">You're maintaining a great pass rate. Keep it up!</p>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-3 p-4 bg-yellow-50 rounded-lg">
              <Star className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-yellow-800">Room for Improvement</p>
                <p className="text-sm text-yellow-700">Try reviewing modules before taking quizzes.</p>
              </div>
            </div>
          )}
          
          <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg">
            <TrendingUp className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
            <div>
              <p className="font-semibold text-purple-800">Keep Learning</p>
              <p className="text-sm text-purple-700">
                Complete {5 - (analytics?.overview?.completedModules % 5)} more modules to reach the next milestone!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 ${color} bg-opacity-10 rounded-lg flex items-center justify-center`}>
          <Icon className={`w-6 h-6 text-${color}`} />
        </div>
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
      </div>
    </div>
  );
}