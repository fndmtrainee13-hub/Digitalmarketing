import { useState } from 'react';
import AdminAuth from './components/AdminAuth';
import ModernAdminDashboard from './components/ModernAdminDashboard';
import ProfileManager from './components/ProfileManager';
import ProjectManager from './components/ProjectManager';

const AdminInterface = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('adminAuthenticated') === 'true'
  );
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (authenticated) => {
    setIsAuthenticated(authenticated);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    setIsAuthenticated(false);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  if (!isAuthenticated) {
    return <AdminAuth onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <ModernAdminDashboard onLogout={handleLogout} activeTab={activeTab} onTabChange={handleTabChange} />;
      case 'profile':
        return <ProfileManager />;
      case 'projects':
        return <ProjectManager />;
      case 'settings':
        return <div className="text-center py-12 text-slate-400">Settings coming soon...</div>;
      default:
        return <ModernAdminDashboard onLogout={handleLogout} activeTab={activeTab} onTabChange={handleTabChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {activeTab === 'dashboard' ? (
        renderContent()
      ) : (
        <div>
          {/* Header */}
          <header className="bg-slate-800/50 border-b border-slate-700 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-white">
                    Admin <span className="bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">Dashboard</span>
                  </h1>
                  <p className="text-slate-400">Portfolio Management System</p>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className="px-4 py-2 text-slate-300 hover:text-cyan-400 transition-colors"
                  >
                    ← Back to Dashboard
                  </button>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </header>
          
          {/* Content */}
          <div className="max-w-7xl mx-auto px-6 py-8">
            {renderContent()}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminInterface;
