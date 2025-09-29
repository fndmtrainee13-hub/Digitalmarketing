import { useState, useEffect } from 'react';
import { Settings, Palette, Save, RotateCcw, Eye, EyeOff, Download, Upload } from 'lucide-react';

const AdminPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('colors');
  
  // Color state management
  const [colors, setColors] = useState({
    primary: '#00FFD8',
    accent: '#4CC3FF',
    destructive: '#FF3CA6',
    background: '#0B0F14',
    foreground: '#E5E7EB',
    card: '#0F141B',
    secondary: '#1F2937',
    muted: '#1F2937',
    mutedForeground: '#94A3B8',
  });

  // Typography state
  const [typography, setTypography] = useState({
    headingFont: 'Space Grotesk',
    bodyFont: 'Inter',
    codeFont: 'JetBrains Mono',
    baseFontSize: '16',
  });

  // Effects state
  const [effects, setEffects] = useState({
    borderRadius: '16',
    glowIntensity: '0.3',
    blurIntensity: '10',
    animationSpeed: '3',
  });

  // Load saved settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('portfolioAdminSettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setColors(settings.colors || colors);
      setTypography(settings.typography || typography);
      setEffects(settings.effects || effects);
    }
  }, []);

  // Apply colors to CSS variables
  const applyColors = (newColors) => {
    const root = document.documentElement;
    root.style.setProperty('--primary', newColors.primary);
    root.style.setProperty('--accent', newColors.accent);
    root.style.setProperty('--destructive', newColors.destructive);
    root.style.setProperty('--background', newColors.background);
    root.style.setProperty('--foreground', newColors.foreground);
    root.style.setProperty('--card', newColors.card);
    root.style.setProperty('--secondary', newColors.secondary);
    root.style.setProperty('--muted', newColors.muted);
    root.style.setProperty('--muted-foreground', newColors.mutedForeground);
    
    // Update custom portfolio colors
    root.style.setProperty('--color-neon-teal', newColors.primary);
    root.style.setProperty('--color-electric-blue', newColors.accent);
    root.style.setProperty('--color-magenta', newColors.destructive);
  };

  // Apply typography settings
  const applyTypography = (newTypography) => {
    const root = document.documentElement;
    root.style.setProperty('--font-heading', newTypography.headingFont);
    root.style.setProperty('--font-body', newTypography.bodyFont);
    root.style.setProperty('--font-code', newTypography.codeFont);
    root.style.setProperty('--font-size-base', `${newTypography.baseFontSize}px`);
  };

  // Apply effects
  const applyEffects = (newEffects) => {
    const root = document.documentElement;
    root.style.setProperty('--radius', `${newEffects.borderRadius}px`);
    root.style.setProperty('--glow-intensity', newEffects.glowIntensity);
    root.style.setProperty('--blur-intensity', `${newEffects.blurIntensity}px`);
    root.style.setProperty('--animation-speed', `${newEffects.animationSpeed}s`);
  };

  // Handle color changes
  const handleColorChange = (colorKey, value) => {
    const newColors = { ...colors, [colorKey]: value };
    setColors(newColors);
    applyColors(newColors);
  };

  // Handle typography changes
  const handleTypographyChange = (key, value) => {
    const newTypography = { ...typography, [key]: value };
    setTypography(newTypography);
    applyTypography(newTypography);
  };

  // Handle effects changes
  const handleEffectsChange = (key, value) => {
    const newEffects = { ...effects, [key]: value };
    setEffects(newEffects);
    applyEffects(newEffects);
  };

  // Save settings
  const saveSettings = () => {
    const settings = { colors, typography, effects };
    localStorage.setItem('portfolioAdminSettings', JSON.stringify(settings));
    alert('Settings saved successfully!');
  };

  // Reset to defaults
  const resetToDefaults = () => {
    const defaultColors = {
      primary: '#00FFD8',
      accent: '#4CC3FF',
      destructive: '#FF3CA6',
      background: '#0B0F14',
      foreground: '#E5E7EB',
      card: '#0F141B',
      secondary: '#1F2937',
      muted: '#1F2937',
      mutedForeground: '#94A3B8',
    };
    
    const defaultTypography = {
      headingFont: 'Space Grotesk',
      bodyFont: 'Inter',
      codeFont: 'JetBrains Mono',
      baseFontSize: '16',
    };
    
    const defaultEffects = {
      borderRadius: '16',
      glowIntensity: '0.3',
      blurIntensity: '10',
      animationSpeed: '3',
    };

    setColors(defaultColors);
    setTypography(defaultTypography);
    setEffects(defaultEffects);
    applyColors(defaultColors);
    applyTypography(defaultTypography);
    applyEffects(defaultEffects);
  };

  // Export settings
  const exportSettings = () => {
    const settings = { colors, typography, effects };
    const dataStr = JSON.stringify(settings, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'portfolio-theme.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  // Import settings
  const importSettings = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const settings = JSON.parse(e.target.result);
          if (settings.colors) setColors(settings.colors);
          if (settings.typography) setTypography(settings.typography);
          if (settings.effects) setEffects(settings.effects);
          
          applyColors(settings.colors || colors);
          applyTypography(settings.typography || typography);
          applyEffects(settings.effects || effects);
          
          alert('Settings imported successfully!');
        } catch (error) {
          alert('Error importing settings. Please check the file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  // Apply initial settings
  useEffect(() => {
    applyColors(colors);
    applyTypography(typography);
    applyEffects(effects);
  }, []);

  return (
    <>
      {/* Admin Toggle Button */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsVisible(!isVisible)}
          className="p-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:scale-110 transition-all duration-300 glow-neon-teal"
          title="Toggle Admin Panel"
        >
          <Settings size={20} />
        </button>
      </div>

      {/* Admin Panel */}
      {isVisible && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center space-x-3">
                <Palette className="text-primary" size={24} />
                <h2 className="text-2xl font-bold text-foreground">Portfolio Admin Panel</h2>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={saveSettings}
                  className="p-2 bg-primary text-primary-foreground rounded-lg hover:scale-105 transition-all duration-200"
                  title="Save Settings"
                >
                  <Save size={16} />
                </button>
                <button
                  onClick={resetToDefaults}
                  className="p-2 bg-secondary text-secondary-foreground rounded-lg hover:scale-105 transition-all duration-200"
                  title="Reset to Defaults"
                >
                  <RotateCcw size={16} />
                </button>
                <button
                  onClick={() => setIsVisible(false)}
                  className="p-2 bg-destructive text-white rounded-lg hover:scale-105 transition-all duration-200"
                  title="Close Panel"
                >
                  <EyeOff size={16} />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-border">
              {['colors', 'typography', 'effects'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 font-medium capitalize transition-all duration-200 ${
                    activeTab === tab
                      ? 'text-primary border-b-2 border-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {activeTab === 'colors' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Color Scheme</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(colors).map(([key, value]) => (
                      <div key={key} className="space-y-2">
                        <label className="block text-sm font-medium text-foreground capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </label>
                        <div className="flex items-center space-x-3">
                          <input
                            type="color"
                            value={value}
                            onChange={(e) => handleColorChange(key, e.target.value)}
                            className="w-12 h-12 rounded-lg border border-border cursor-pointer"
                          />
                          <input
                            type="text"
                            value={value}
                            onChange={(e) => handleColorChange(key, e.target.value)}
                            className="flex-1 px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'typography' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Typography</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground">Heading Font</label>
                      <select
                        value={typography.headingFont}
                        onChange={(e) => handleTypographyChange('headingFont', e.target.value)}
                        className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="Space Grotesk">Space Grotesk</option>
                        <option value="Inter">Inter</option>
                        <option value="Poppins">Poppins</option>
                        <option value="Roboto">Roboto</option>
                        <option value="Montserrat">Montserrat</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground">Body Font</label>
                      <select
                        value={typography.bodyFont}
                        onChange={(e) => handleTypographyChange('bodyFont', e.target.value)}
                        className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="Inter">Inter</option>
                        <option value="Space Grotesk">Space Grotesk</option>
                        <option value="Poppins">Poppins</option>
                        <option value="Roboto">Roboto</option>
                        <option value="Open Sans">Open Sans</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground">Code Font</label>
                      <select
                        value={typography.codeFont}
                        onChange={(e) => handleTypographyChange('codeFont', e.target.value)}
                        className="w-full px-3 py-2 bg-secondary text-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="JetBrains Mono">JetBrains Mono</option>
                        <option value="Fira Code">Fira Code</option>
                        <option value="Source Code Pro">Source Code Pro</option>
                        <option value="Monaco">Monaco</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground">Base Font Size (px)</label>
                      <input
                        type="range"
                        min="12"
                        max="24"
                        value={typography.baseFontSize}
                        onChange={(e) => handleTypographyChange('baseFontSize', e.target.value)}
                        className="w-full"
                      />
                      <span className="text-sm text-muted-foreground">{typography.baseFontSize}px</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'effects' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Visual Effects</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground">Border Radius (px)</label>
                      <input
                        type="range"
                        min="0"
                        max="32"
                        value={effects.borderRadius}
                        onChange={(e) => handleEffectsChange('borderRadius', e.target.value)}
                        className="w-full"
                      />
                      <span className="text-sm text-muted-foreground">{effects.borderRadius}px</span>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground">Glow Intensity</label>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={effects.glowIntensity}
                        onChange={(e) => handleEffectsChange('glowIntensity', e.target.value)}
                        className="w-full"
                      />
                      <span className="text-sm text-muted-foreground">{effects.glowIntensity}</span>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground">Blur Intensity (px)</label>
                      <input
                        type="range"
                        min="0"
                        max="20"
                        value={effects.blurIntensity}
                        onChange={(e) => handleEffectsChange('blurIntensity', e.target.value)}
                        className="w-full"
                      />
                      <span className="text-sm text-muted-foreground">{effects.blurIntensity}px</span>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground">Animation Speed (s)</label>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={effects.animationSpeed}
                        onChange={(e) => handleEffectsChange('animationSpeed', e.target.value)}
                        className="w-full"
                      />
                      <span className="text-sm text-muted-foreground">{effects.animationSpeed}s</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-border">
              <div className="flex items-center space-x-2">
                <button
                  onClick={exportSettings}
                  className="flex items-center space-x-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:scale-105 transition-all duration-200"
                >
                  <Download size={16} />
                  <span>Export Theme</span>
                </button>
                <label className="flex items-center space-x-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:scale-105 transition-all duration-200 cursor-pointer">
                  <Upload size={16} />
                  <span>Import Theme</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={importSettings}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="text-sm text-muted-foreground">
                Changes are applied in real-time
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminPanel;
