import React, { useState, useEffect } from 'react';
import { Trophy, Zap, Award, CheckCircle, Mail, Building, Calendar, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { formatDate } from '../../utils/helpers';

export default function ProfileView() {
  const { user } = useAuth();
  const [gamification, setGamification] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await api.gamification.getProfile();
      setGamification(response.data.data.gamification);
    } catch (error) {
      console.error('Error loading profile:', error);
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

  const getInitials = (name) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">My Profile</h2>

      {/* Profile Header Card */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-xl p-8 text-white">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center text-5xl font-bold text-purple-600 shadow-lg">
            {getInitials(user.name)}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-4xl font-bold mb-2">{user.name}</h3>
            <p className="text-purple-100 mb-1 flex items-center gap-2 justify-center md:justify-start">
              <Mail className="w-4 h-4" />
              {user.email}
            </p>
            <p className="text-purple-100 flex items-center gap-2 justify-center md:justify-start">
              <Building className="w-4 h-4" />
              {user.department} • <Shield className="w-4 h-4" /> {user.role}
            </p>
          </div>
          <div className="text-center">
            <p className="text-purple-100 mb-1">Current Rank</p>
            <p className="text-5xl font-bold">{gamification?.rank || 'Bronze'}</p>
            <p className="text-purple-100 mt-1">🏆</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all">
          <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
          <p className="text-4xl font-bold text-gray-800 mb-1">{gamification?.totalPoints || 0}</p>
          <p className="text-gray-600">Total Points</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all">
          <Zap className="w-12 h-12 text-purple-500 mx-auto mb-3" />
          <p className="text-4xl font-bold text-gray-800 mb-1">{gamification?.level || 1}</p>
          <p className="text-gray-600">Current Level</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all">
          <Award className="w-12 h-12 text-pink-500 mx-auto mb-3" />
          <p className="text-4xl font-bold text-gray-800 mb-1">{gamification?.badges?.length || 0}</p>
          <p className="text-gray-600">Badges Earned</p>
        </div>
      </div>

      {/* Badges Section */}
      {gamification?.badges && gamification.badges.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">My Badges</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gamification.badges.map((badge, index) => (
              <div key={index} className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 text-center hover:scale-105 transition-transform">
                <div className="text-5xl mb-2">{badge.icon || '🏆'}</div>
                <p className="font-semibold text-sm text-gray-800">{badge.name}</p>
                <p className="text-xs text-gray-600 mt-1">{badge.description}</p>
                <p className="text-xs text-gray-500 mt-2">{formatDate(badge.earnedAt)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed Modules */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Completed Modules</h3>
        {gamification?.completedModules && gamification.completedModules.length > 0 ? (
          <div className="space-y-3">
            {gamification.completedModules.slice(0, 5).map((module, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-purple-50 transition-colors">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <div>
                    <p className="font-semibold text-gray-800">{module.moduleId?.title || 'Module'}</p>
                    <p className="text-sm text-gray-500">
                      Completed {formatDate(module.completedAt)}
                    </p>
                  </div>
                </div>
                <span className="font-bold text-purple-600">{module.score || 0} pts</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <CheckCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p>No modules completed yet</p>
            <p className="text-sm mt-2">Start learning to see your progress here!</p>
          </div>
        )}
      </div>

      {/* Account Info */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Account Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <Shield className="w-6 h-6 text-purple-600" />
            <div>
              <p className="text-sm text-gray-600">Employee ID</p>
              <p className="font-semibold text-gray-800">{user.employeeId || 'N/A'}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <Calendar className="w-6 h-6 text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">Member Since</p>
              <p className="font-semibold text-gray-800">{formatDate(user.createdAt)}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <div>
              <p className="text-sm text-gray-600">Account Status</p>
              <span className={`font-semibold ${user.isActive ? 'text-green-600' : 'text-red-600'}`}>
                {user.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <Calendar className="w-6 h-6 text-orange-600" />
            <div>
              <p className="text-sm text-gray-600">Last Login</p>
              <p className="font-semibold text-gray-800">
                {user.lastLogin ? formatDate(user.lastLogin) : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}