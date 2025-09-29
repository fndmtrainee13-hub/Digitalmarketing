import { useState, useEffect } from 'react';
import AdminInterface from './AdminInterface';
import { ArrowLeft, Home } from 'lucide-react';

const AdminRoute = () => {
  const goHome = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen">
      {/* Header Navigation */}
      <div className="bg-slate-800/50 border-b border-slate-700 p-4 relative z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={goHome}
              className="flex items-center space-x-2 px-4 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition-all duration-200"
            >
              <ArrowLeft size={16} />
              <span>Back to Portfolio</span>
            </button>
            <h1 className="text-xl font-bold text-white">Admin Panel</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Home 
              size={20} 
              className="text-slate-400 cursor-pointer hover:text-white transition-colors" 
              onClick={goHome}
            />
          </div>
        </div>
      </div>

      {/* Admin Interface */}
      <div className="relative">
        <AdminInterface />
      </div>
    </div>
  );
};

export default AdminRoute;
