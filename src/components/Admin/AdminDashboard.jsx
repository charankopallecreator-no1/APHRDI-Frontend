import React, { useState, useEffect } from 'react';
import { Users, Book, Target, TrendingUp, Award } from 'lucide-react';
import api from '../../services/api';

export default function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await api.admin.getDashboard();
      setDashboardData(response.data.data);
    } catch (error) {
      console.error('Error loading admin dashboard:', error);
      // Demo data
      setDashboardData({
        users: { total: 150, active: 142, byRole: [] },
        modules: { total: 45, published: 40, byCategory: [] },
        quizzes: { total: 120, totalAttempts: 850, passRate: 82 },
        engagement: { topLearners: [] }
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
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>
        <div className="flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-lg">
          <Award className="w-5 h-5 text-purple-600" />
          <span className="font-semibold text-purple-700">Administrator</span>
        </div>
      </div>

      {/* Admin Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          label="Total Users"
          value={dashboardData?.users?.total || 0}
          subtext={`${dashboardData?.users?.active || 0} active`}
          color="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <StatCard
          icon={Book}
          label="Total Modules"
          value={dashboardData?.modules?.total || 0}
          subtext={`${dashboardData?.modules?.published || 0} published`}
          color="bg-gradient-to-br from-purple-500 to-purple-600"
        />
        <StatCard
          icon={Target}
          label="Total Quizzes"
          value={dashboardData?.quizzes?.total || 0}
          subtext={`${dashboardData?.quizzes?.totalAttempts || 0} attempts`}
          color="bg-gradient-to-br from-pink-500 to-pink-600"
        />
        <StatCard
          icon={TrendingUp}
          label="Quiz Pass Rate"
          value={`${dashboardData?.quizzes?.passRate || 0}%`}
          subtext="Overall performance"
          color="bg-gradient-to-br from-green-500 to-green-600"
        />
      </div>

      {/* Top Learners */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Top Learners</h3>
        {dashboardData?.engagement?.topLearners && dashboardData.engagement.topLearners.length > 0 ? (
          <div className="space-y-3">
            {dashboardData.engagement.topLearners.map((learner, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg hover:shadow-md transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center font-bold text-white text-lg">
                    #{learner.rank}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{learner.name}</p>
                    <p className="text-sm text-gray-600">{learner.email}</p><p className="text-sm text-gray-600">{learner.department}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-purple-600 text-lg">{learner.totalPoints} pts</p>
                  <p className="text-sm text-gray-500">Level {learner.level}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p>No learner data available yet</p>
          </div>
        )}
      </div>

      {/* Module & User Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Modules by Category */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Modules by Category</h3>
          <div className="space-y-3">
            {dashboardData?.modules?.byCategory && dashboardData.modules.byCategory.length > 0 ? (
              dashboardData.modules.byCategory.map((cat, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700 font-medium">{cat._id}</span>
                  <span className="font-bold text-purple-600">{cat.count}</span>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-4">No category data</p>
            )}
          </div>
        </div>

        {/* Users by Role */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Users by Role</h3>
          <div className="space-y-3">
            {dashboardData?.users?.byRole && dashboardData.users.byRole.length > 0 ? (
              dashboardData.users.byRole.map((role, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700 font-medium capitalize">{role._id}</span>
                  <span className="font-bold text-purple-600">{role.count}</span>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-4">No role data</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-xl p-6 text-white">
        <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 text-left transition-all">
            <Users className="w-8 h-8 mb-2" />
            <p className="font-semibold">Manage Users</p>
            <p className="text-sm text-purple-100">View and edit user accounts</p>
          </button>
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 text-left transition-all">
            <Book className="w-8 h-8 mb-2" />
            <p className="font-semibold">Manage Modules</p>
            <p className="text-sm text-purple-100">Create and update modules</p>
          </button>
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-4 text-left transition-all">
            <TrendingUp className="w-8 h-8 mb-2" />
            <p className="font-semibold">View Reports</p>
            <p className="text-sm text-purple-100">Detailed analytics and reports</p>
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, subtext, color }) {
  return (
    <div className={`${color} rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all`}>
      <div className="flex items-center justify-between mb-4">
        <Icon className="w-10 h-10 opacity-80" />
      </div>
      <p className="text-white opacity-80 text-sm mb-1">{label}</p>
      <p className="text-4xl font-bold mb-1">{value}</p>
      <p className="text-white opacity-70 text-sm">{subtext}</p>
    </div>
  );
}
