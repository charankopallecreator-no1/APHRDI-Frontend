import React from 'react';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getGreeting } from '../../utils/helpers';

export default function Header({ setSidebarOpen, sidebarOpen }) {
  const { user } = useAuth();

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-all"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              {getGreeting()}, {user.name}!
            </h1>
            <p className="text-sm text-gray-500">Continue your learning journey</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full">
            <span className="text-sm font-semibold text-purple-700">🔥 Keep Learning!</span>
          </div>
        </div>
      </div>
    </header>
  );
}