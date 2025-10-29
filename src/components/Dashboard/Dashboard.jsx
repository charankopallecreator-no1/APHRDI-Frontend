import React, { useState, useEffect } from 'react';
import { Target, Zap, Trophy, CheckCircle, Award, ChevronRight, Brain } from 'lucide-react';
import api from '../../services/api';

export default function Dashboard({ setCurrentView, setSelectedModule }) {
  const [recommendations, setRecommendations] = useState([]);
  const [gamification, setGamification] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [recsResponse, gamResponse] = await Promise.all([
        api.adaptive.getRecommendations(),
        api.gamification.getProfile(),
      ]);
      
      setRecommendations(recsResponse.data.data.recommendations || []);
      setGamification(gamResponse.data.data.gamification);
    } catch (error) {
      console.error('Error loading dashboard:', error);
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
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          icon={Target}
          label="Total Points"
          value={gamification?.totalPoints || 0}
          color="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <StatCard
          icon={Zap}
          label="Current Level"
          value={gamification?.level || 1}
          color="bg-gradient-to-br from-purple-500 to-purple-600"
        />
        <StatCard
          icon={Trophy}
          label="Badges Earned"
          value={gamification?.badges?.length || 0}
          color="bg-gradient-to-br from-yellow-500 to-orange-600"
        />
        <StatCard
          icon={CheckCircle}
          label="Modules Done"
          value={gamification?.completedModules?.length || 0}
          color="bg-gradient-to-br from-green-500 to-green-600"
        />
      </div>

      {/* Current Rank */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 mb-2">Your Current Rank</p>
            <h3 className="text-4xl font-bold">{gamification?.rank || 'Bronze'} 🏆</h3>
            <p className="text-purple-100 mt-2">Keep learning to level up!</p>
          </div>
          <Award className="w-24 h-24 opacity-20" />
        </div>
      </div>

      {/* Recommended Modules */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Recommended for You</h2>
          <button
            onClick={() => setCurrentView('modules')}
            className="text-purple-600 hover:text-purple-700 font-medium flex items-center gap-2"
          >
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        {recommendations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendations.slice(0, 3).map(module => (
              <ModuleCard 
                key={module._id} 
                module={module} 
                setCurrentView={setCurrentView}
                setSelectedModule={setSelectedModule}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-8 text-center shadow-lg">
            <Brain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Complete a module to get personalized recommendations!</p>
            <button
              onClick={() => setCurrentView('modules')}
              className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all"
            >
              Browse Modules
            </button>
          </div>
        )}
      </div>

      {/* Recent Badges */}
      {gamification?.badges && gamification.badges.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Achievements</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gamification.badges.slice(0, 4).map((badge, index) => (
              <div key={index} className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 text-center">
                <div className="text-4xl mb-2">{badge.icon}</div>
                <p className="font-semibold text-sm text-gray-800">{badge.name}</p>
                <p className="text-xs text-gray-600 mt-1">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Stat Card Component
function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className={`${color} rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white opacity-80 text-sm mb-1">{label}</p>
          <p className="text-4xl font-bold">{value}</p>
        </div>
        <Icon className="w-12 h-12 opacity-30" />
      </div>
    </div>
  );
}

// Module Card Component
function ModuleCard({ module, setCurrentView, setSelectedModule }) {
  const difficultyColors = {
    beginner: 'bg-green-100 text-green-700',
    intermediate: 'bg-yellow-100 text-yellow-700',
    advanced: 'bg-red-100 text-red-700',
  };

  const handleClick = () => {
    setSelectedModule(module);
    setCurrentView('module-detail');
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all p-6 cursor-pointer border-2 border-transparent hover:border-purple-300"
      onClick={handleClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyColors[module.difficulty] || difficultyColors.beginner}`}>
          {module.difficulty}
        </div>
        <div className="text-purple-600 font-semibold text-sm">
          {module.points || 100} pts
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-2">{module.title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{module.description}</p>
      
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>{module.category}</span>
        <span>{module.duration || 30} mins</span>
      </div>
    </div>
  );
}