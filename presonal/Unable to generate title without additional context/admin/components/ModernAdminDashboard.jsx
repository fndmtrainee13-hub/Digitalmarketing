import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  LayoutDashboard, 
  FolderOpen, 
  User, 
  Settings, 
  LogOut, 
  Eye,
  Plus,
  Edit,
  Trash2,
  Upload
} from 'lucide-react';

const AdminDashboard = ({ onLogout, activeTab, onTabChange }) => {
  const [stats] = useState({
    totalProjects: 3,
    totalSkills: 18,
    totalCertifications: 6,
    lastUpdated: new Date().toLocaleDateString()
  });

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const recentActivities = [
    { action: 'Updated project', item: 'Retail Sales Dashboard', time: '2 hours ago' },
    { action: 'Added skill', item: 'TensorFlow', time: '1 day ago' },
    { action: 'Modified profile', item: 'About section', time: '3 days ago' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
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
              <Button
                variant="outline"
                size="sm"
                className="border-slate-600 text-slate-300 hover:border-cyan-400 hover:text-cyan-400"
                onClick={() => window.open('/', '_blank')}
              >
                <Eye className="w-4 h-4 mr-2" />
                Preview Site
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-600 text-slate-300 hover:border-red-400 hover:text-red-400"
                onClick={onLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Navigation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {menuItems.map((item) => (
                  <Button
                    key={item.id}
                    variant={activeTab === item.id ? "default" : "ghost"}
                    className={`w-full justify-start ${
                      activeTab === item.id
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                    }`}
                    onClick={() => onTabChange(item.id)}
                  >
                    <item.icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-slate-400 text-sm">Total Projects</p>
                          <p className="text-2xl font-bold text-white">{stats.totalProjects}</p>
                        </div>
                        <FolderOpen className="w-8 h-8 text-cyan-400" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-slate-400 text-sm">Skills</p>
                          <p className="text-2xl font-bold text-white">{stats.totalSkills}</p>
                        </div>
                        <Badge className="w-8 h-8 bg-pink-500 flex items-center justify-center">
                          <span className="text-white font-bold">{stats.totalSkills}</span>
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-slate-400 text-sm">Certifications</p>
                          <p className="text-2xl font-bold text-white">{stats.totalCertifications}</p>
                        </div>
                        <Badge className="w-8 h-8 bg-green-500 flex items-center justify-center">
                          <span className="text-white font-bold">{stats.totalCertifications}</span>
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-slate-400 text-sm">Last Updated</p>
                          <p className="text-sm font-semibold text-white">{stats.lastUpdated}</p>
                        </div>
                        <Edit className="w-8 h-8 text-purple-400" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <Button
                        className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                        onClick={() => onTabChange('projects')}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Project
                      </Button>
                      <Button
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:border-pink-400 hover:text-pink-400"
                        onClick={() => onTabChange('profile')}
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                      <Button
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:border-green-400 hover:text-green-400"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Files
                      </Button>
                      <Button
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:border-purple-400 hover:text-purple-400"
                        onClick={() => window.open('/', '_blank')}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Preview Site
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activities */}
                <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Recent Activities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivities.map((activity, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                          <div>
                            <p className="text-white font-medium">{activity.action}</p>
                            <p className="text-slate-400 text-sm">{activity.item}</p>
                          </div>
                          <Badge variant="secondary" className="bg-slate-600 text-slate-300">
                            {activity.time}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
