import React from 'react';
import { Clock, Trophy, PlayCircle, Globe, ChevronLeft } from 'lucide-react';
import { DIFFICULTY_COLORS } from '../../utils/constants';

export default function ModuleDetailView({ module, setCurrentView }) {
  if (!module) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Module not found</p>
        <button
          onClick={() => setCurrentView('modules')}
          className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Back to Modules
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button
        onClick={() => setCurrentView('modules')}
        className="text-purple-600 hover:text-purple-700 font-medium flex items-center gap-2"
      >
        <ChevronLeft className="w-5 h-5" />
        Back to Modules
      </button>

      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-6">
          <div className="flex items-center gap-4 mb-4 flex-wrap">
            <span className={`px-4 py-1 rounded-full text-sm font-semibold ${DIFFICULTY_COLORS[module.difficulty] || DIFFICULTY_COLORS.beginner}`}>
              {module.difficulty}
            </span>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-5 h-5" />
              <span>{module.duration || 30} mins</span>
            </div>
            <div className="flex items-center gap-2 text-purple-600 font-semibold">
              <Trophy className="w-5 h-5" />
              <span>{module.points || 100} points</span>
            </div>
            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              {module.category}
            </span>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{module.title}</h1>
          <p className="text-lg text-gray-600 mb-6">{module.description}</p>
        </div>

        {/* Module Content Preview */}
        <div className="space-y-4 mb-8">
          <h3 className="text-xl font-bold text-gray-800">Module Content</h3>
          <div className="space-y-2">
            {module.interactiveContent && module.interactiveContent.length > 0 ? (
              module.interactiveContent.map((content, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-purple-50 transition-all cursor-pointer"
                >
                  <PlayCircle className="w-6 h-6 text-purple-600" />
                  <span className="font-medium text-gray-700">
                    Lesson {index + 1}: {content.content?.substring(0, 50) || 'Interactive Content'}...
                  </span>
                </div>
              ))
            ) : (
              <>
                {[1, 2, 3, 4, 5].map(i => (
                  <div 
                    key={i} 
                    className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-purple-50 transition-all cursor-pointer"
                  >
                    <PlayCircle className="w-6 h-6 text-purple-600" />
                    <span className="font-medium text-gray-700">
                      Lesson {i}: Introduction to {module.title}
                    </span>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => setCurrentView('quiz')}
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            Start Learning & Take Quiz
          </button>
          <button className="px-6 py-4 border-2 border-purple-600 text-purple-600 rounded-xl font-semibold hover:bg-purple-50 transition-all flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Telugu
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-blue-600 font-semibold mb-1">Views</p>
            <p className="text-2xl font-bold text-blue-700">{module.viewCount || 0}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-green-600 font-semibold mb-1">Completions</p>
            <p className="text-2xl font-bold text-green-700">{module.completionCount || 0}</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <p className="text-sm text-yellow-600 font-semibold mb-1">Rating</p>
            <p className="text-2xl font-bold text-yellow-700">⭐ {module.averageRating || 5}</p>
          </div>
        </div>
      </div>
    </div>
  );
}