import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthScreen from './components/Auth/AuthScreen';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './components/Dashboard/Dashboard';
import ModulesView from './components/Modules/ModulesView';
import ModuleDetailView from './components/Modules/ModuleDetailView';
import QuizView from './components/Quiz/QuizView';
import LeaderboardView from './components/Leaderboard/LeaderboardView';
import AnalyticsView from './components/Analytics/AnalyticsView';
import ProfileView from './components/Profile/ProfileView';
import AdminDashboard from './components/Admin/AdminDashboard';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedModule, setSelectedModule] = useState(null);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white mx-auto mb-4"></div>
          <p className="text-white text-xl font-semibold">Loading APHRDI Platform...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard setCurrentView={setCurrentView} setSelectedModule={setSelectedModule} />;
      case 'modules':
        return <ModulesView setCurrentView={setCurrentView} setSelectedModule={setSelectedModule} />;
      case 'module-detail':
        return <ModuleDetailView module={selectedModule} setCurrentView={setCurrentView} />;
      case 'quiz':
        return <QuizView module={selectedModule} setCurrentView={setCurrentView} />;
      case 'leaderboard':
        return <LeaderboardView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'profile':
        return <ProfileView />;
      case 'admin':
        return user.role === 'admin' ? <AdminDashboard /> : <Dashboard />;
      default:
        return <Dashboard setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        sidebarOpen={sidebarOpen}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="animate-fadeIn">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;