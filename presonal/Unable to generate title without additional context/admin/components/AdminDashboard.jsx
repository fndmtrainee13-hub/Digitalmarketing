import { useState } from 'react';
import { useAdmin } from '../AdminContext';
import { 
  Settings, 
  Palette, 
  FileText, 
  User, 
  Mail, 
  Briefcase, 
  GraduationCap,
  Award,
  Code,
  Save,
  Download,
  Upload,
  LogOut,
  Eye,
  EyeOff
} from 'lucide-react';

const AdminDashboard = () => {
  const { 
    isAdminMode, 
    setIsAdminMode, 
    portfolioContent, 
    saveContent, 
    theme, 
    saveTheme,
    exportData,
    importData,
    logout 
  } = useAdmin();
  
  const [activeTab, setActiveTab] = useState('content');
  const [editingContent, setEditingContent] = useState(portfolioContent);
  const [editingTheme, setEditingTheme] = useState(theme);

  // Remove the isAdminMode check for dedicated admin route

  const tabs = [
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'theme', label: 'Theme', icon: Palette },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const handleContentSave = () => {
    saveContent(editingContent);
    alert('Content saved successfully!');
  };

  const handleThemeSave = () => {
    saveTheme(editingTheme);
    alert('Theme saved successfully!');
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (file) {
      importData(file)
        .then(() => {
          alert('Data imported successfully!');
          setEditingContent(portfolioContent);
          setEditingTheme(theme);
        })
        .catch(() => {
          alert('Error importing data. Please check the file format.');
        });
    }
  };

  const updateContent = (section, field, value) => {
    setEditingContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const updateTheme = (category, field, value) => {
    setEditingTheme(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }));
  };

  return (
    <div className="w-full">
      <div className="bg-card border border-border rounded-2xl shadow-2xl w-full overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Settings className="text-primary" size={24} />
            <h1 className="text-2xl font-bold text-foreground">Portfolio Admin Dashboard</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={exportData}
              className="p-2 bg-secondary text-secondary-foreground rounded-lg hover:scale-105 transition-all duration-200"
              title="Export All Data"
            >
              <Download size={16} />
            </button>
            <label className="p-2 bg-secondary text-secondary-foreground rounded-lg hover:scale-105 transition-all duration-200 cursor-pointer">
              <Upload size={16} />
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
            <button
              onClick={() => window.location.href = '/'}
              className="p-2 bg-accent text-accent-foreground rounded-lg hover:scale-105 transition-all duration-200"
              title="Back to Portfolio"
            >
              <EyeOff size={16} />
            </button>
            <button
              onClick={logout}
              className="p-2 bg-destructive text-white rounded-lg hover:scale-105 transition-all duration-200"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-primary border-b-2 border-primary bg-primary/10'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {activeTab === 'content' && (
            <div className="space-y-8">
              {/* Hero Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
                  <User size={20} />
                  <span>Hero Section</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                    <input
                      type="text"
                      value={editingContent.hero.name}
                      onChange={(e) => updateContent('hero', 'name', e.target.value)}
                      className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Title</label>
                    <input
                      type="text"
                      value={editingContent.hero.title}
                      onChange={(e) => updateContent('hero', 'title', e.target.value)}
                      className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                    <textarea
                      value={editingContent.hero.description}
                      onChange={(e) => updateContent('hero', 'description', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              {/* About Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
                  <FileText size={20} />
                  <span>About Section</span>
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                    <textarea
                      value={editingContent.about.description}
                      onChange={(e) => updateContent('about', 'description', e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Experience</label>
                      <input
                        type="text"
                        value={editingContent.about.experience}
                        onChange={(e) => updateContent('about', 'experience', e.target.value)}
                        className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Projects</label>
                      <input
                        type="text"
                        value={editingContent.about.projects}
                        onChange={(e) => updateContent('about', 'projects', e.target.value)}
                        className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
                  <Mail size={20} />
                  <span>Contact Information</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <input
                      type="email"
                      value={editingContent.contact.email}
                      onChange={(e) => updateContent('contact', 'email', e.target.value)}
                      className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                    <input
                      type="tel"
                      value={editingContent.contact.phone}
                      onChange={(e) => updateContent('contact', 'phone', e.target.value)}
                      className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Location</label>
                    <input
                      type="text"
                      value={editingContent.contact.location}
                      onChange={(e) => updateContent('contact', 'location', e.target.value)}
                      className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">LinkedIn</label>
                    <input
                      type="url"
                      value={editingContent.contact.linkedin}
                      onChange={(e) => updateContent('contact', 'linkedin', e.target.value)}
                      className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleContentSave}
                  className="flex items-center space-x-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:scale-105 transition-all duration-200"
                >
                  <Save size={16} />
                  <span>Save Content</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'theme' && (
            <div className="space-y-8">
              {/* Colors */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Colors</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.entries(editingTheme.colors).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <label className="block text-sm font-medium text-foreground capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </label>
                      <div className="flex items-center space-x-3">
                        <input
                          type="color"
                          value={value}
                          onChange={(e) => updateTheme('colors', key, e.target.value)}
                          className="w-12 h-12 rounded-lg border border-border cursor-pointer"
                        />
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => updateTheme('colors', key, e.target.value)}
                          className="flex-1 px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Typography */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Typography</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(editingTheme.typography).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <label className="block text-sm font-medium text-foreground capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </label>
                      {key.includes('Font') ? (
                        <select
                          value={value}
                          onChange={(e) => updateTheme('typography', key, e.target.value)}
                          className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="Inter">Inter</option>
                          <option value="Space Grotesk">Space Grotesk</option>
                          <option value="Poppins">Poppins</option>
                          <option value="Roboto">Roboto</option>
                          <option value="JetBrains Mono">JetBrains Mono</option>
                        </select>
                      ) : (
                        <input
                          type="range"
                          min="12"
                          max="24"
                          value={value}
                          onChange={(e) => updateTheme('typography', key, e.target.value)}
                          className="w-full"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Effects */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Effects</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(editingTheme.effects).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <label className="block text-sm font-medium text-foreground capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </label>
                      <input
                        type="range"
                        min={key === 'borderRadius' ? '0' : key === 'glowIntensity' ? '0' : '1'}
                        max={key === 'borderRadius' ? '32' : key === 'glowIntensity' ? '1' : key === 'blurIntensity' ? '20' : '10'}
                        step={key === 'glowIntensity' ? '0.1' : '1'}
                        value={value}
                        onChange={(e) => updateTheme('effects', key, e.target.value)}
                        className="w-full"
                      />
                      <span className="text-sm text-muted-foreground">{value}{key === 'glowIntensity' ? '' : key.includes('Speed') ? 's' : 'px'}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleThemeSave}
                  className="flex items-center space-x-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:scale-105 transition-all duration-200"
                >
                  <Save size={16} />
                  <span>Save Theme</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground">Admin Settings</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-secondary rounded-lg">
                  <h4 className="font-medium text-foreground mb-2">Data Management</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Export your portfolio data for backup or import from a previous backup.
                  </p>
                  <div className="flex space-x-2">
                    <button
                      onClick={exportData}
                      className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:scale-105 transition-all duration-200"
                    >
                      <Download size={16} />
                      <span>Export All Data</span>
                    </button>
                    <label className="flex items-center space-x-2 px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:scale-105 transition-all duration-200 cursor-pointer">
                      <Upload size={16} />
                      <span>Import Data</span>
                      <input
                        type="file"
                        accept=".json"
                        onChange={handleImport}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div className="p-4 bg-secondary rounded-lg">
                  <h4 className="font-medium text-foreground mb-2">Session Management</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Manage your admin session and authentication.
                  </p>
                  <button
                    onClick={logout}
                    className="flex items-center space-x-2 px-4 py-2 bg-destructive text-white rounded-lg hover:scale-105 transition-all duration-200"
                  >
                    <LogOut size={16} />
                    <span>Logout & Close Admin</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
