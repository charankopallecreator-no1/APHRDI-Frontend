import React from 'react';
import { Book, Trophy, Home, BarChart3, User, Settings, LogOut, BookOpen } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar({ currentView, setCurrentView, sidebarOpen }) {
  const { user, logout } = useAuth();

  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', roles: ['employee', 'trainer', 'admin'] },
    { id: 'modules', icon: Book, label: 'Modules', roles: ['employee', 'trainer', 'admin'] },
    { id: 'leaderboard', icon: Trophy, label: 'Leaderboard', roles: ['employee', 'trainer', 'admin'] },
    { id: 'analytics', icon: BarChart3, label: 'My Analytics', roles: ['employee', 'trainer', 'admin'] },
    { id: 'profile', icon: User, label: 'Profile', roles: ['employee', 'trainer', 'admin'] },
    { id: 'admin', icon: Settings, label: 'Admin Panel', roles: ['admin'] },
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(user.role));

  if (!sidebarOpen) {
    return (
      <div className="w-16 bg-gradient-to-b from-purple-900 to-purple-800 text-white flex flex-col items-center py-4">
        {filteredMenu.map(item => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`p-3 rounded-lg mb-2 transition-all ${
              currentView === item.id ? 'bg-white text-purple-900' : 'hover:bg-purple-700'
            }`}
            title={item.label}
          >
            <item.icon className="w-5 h-5" />
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="w-64 bg-gradient-to-b from-purple-900 to-purple-800 text-white flex flex-col">
      <div className="p-6 border-b border-purple-700">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h2 className="font-bold text-lg">APHRDI</h2>
            <p className="text-xs text-purple-200">Learning Platform</p>
          </div>
        </div>
        <div className="bg-purple-800 rounded-lg p-3">
          <p className="text-sm font-medium">{user.name}</p>
          <p className="text-xs text-purple-200 capitalize">{user.role}</p>
        </div>
      </div>

      <nav className="flex-1 p-4">
        {filteredMenu.map(item => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
              currentView === item.id 
                ? 'bg-white text-purple-900 shadow-lg' 
                : 'hover:bg-purple-700'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-purple-700">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}