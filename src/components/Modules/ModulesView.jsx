import React, { useState, useEffect } from 'react';
import { Book, Clock, Trophy } from 'lucide-react';
import api from '../../services/api';
import { CATEGORIES, DIFFICULTY_COLORS } from '../../utils/constants';

export default function ModulesView({ setCurrentView, setSelectedModule }) {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadModules();
  }, [filter]);

  const loadModules = async () => {
    try {
      const query = filter !== 'all' ? `?category=${filter}` : '';
      const response = await api.modules.getAll(query);
      setModules(response.data.data.modules || []);
    } catch (error) {
      console.error('Error loading modules:', error);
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
        <h2 className="text-3xl font-bold text-gray-800">All Learning Modules</h2>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            filter === 'all'
              ? 'bg-purple-600 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-gray-100'
          }`}
        >
          All Modules
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === cat
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Modules Grid */}
      {modules.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map(module => (
            <ModuleCard 
              key={module._id} 
              module={module} 
              setCurrentView={setCurrentView}
              setSelectedModule={setSelectedModule}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl p-12 text-center shadow-lg">
          <Book className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No modules found in this category</p>
        </div>
      )}
    </div>
  );
}

function ModuleCard({ module, setCurrentView, setSelectedModule }) {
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
        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${DIFFICULTY_COLORS[module.difficulty] || DIFFICULTY_COLORS.beginner}`}>
          {module.difficulty}
        </div>
        <div className="flex items-center gap-1">
          <span className="text-yellow-500">⭐</span>
          <span className="text-sm font-semibold">{module.averageRating || 5}</span>
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-2">{module.title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{module.description}</p>
      
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-gray-500">
          <Clock className="w-4 h-4" />
          <span>{module.duration || 30} mins</span>
        </div>
        <div className="flex items-center gap-2 text-purple-600 font-semibold">
          <Trophy className="w-4 h-4" />
          <span>{module.points || 100} pts</span>
        </div>
      </div>
      
      <div className="mt-4">
        <span className="inline-block px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
          {module.category}
        </span>
      </div>
    </div>
  );
}