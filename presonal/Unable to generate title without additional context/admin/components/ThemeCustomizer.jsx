import { useState, useEffect } from 'react';
import { useAdmin } from '../AdminContext';
import { Palette, Sun, Moon, Monitor, Save, RotateCcw } from 'lucide-react';

const ThemeCustomizer = () => {
  const { theme, saveTheme, applyTheme } = useAdmin();
  const [editingTheme, setEditingTheme] = useState(theme);
  const [darkMode, setDarkMode] = useState(false);
  const [previewMode, setPreviewMode] = useState('light');

  useEffect(() => {
    setEditingTheme(theme);
  }, [theme]);

  const handleColorChange = (category, key, value) => {
    const updatedTheme = {
      ...editingTheme,
      [category]: {
        ...editingTheme[category],
        [key]: value
      }
    };
    setEditingTheme(updatedTheme);
    applyTheme(updatedTheme); // Live preview
  };

  const handleSave = () => {
    saveTheme(editingTheme);
    alert('Theme saved successfully!');
  };

  const resetToDefault = () => {
    const defaultTheme = {
      colors: {
        primary: '#00FFD8',
        accent: '#4CC3FF',
        destructive: '#FF3CA6',
        background: '#0B0F14',
        foreground: '#E5E7EB',
        card: '#0F141B',
        secondary: '#1F2937',
        muted: '#1F2937',
        mutedForeground: '#94A3B8',
      },
      typography: {
        headingFont: 'Space Grotesk',
        bodyFont: 'Inter',
        codeFont: 'JetBrains Mono',
        baseFontSize: '16',
      },
      effects: {
        borderRadius: '16',
        glowIntensity: '0.3',
        blurIntensity: '10',
        animationSpeed: '3',
      }
    };
    setEditingTheme(defaultTheme);
    applyTheme(defaultTheme);
  };

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    setPreviewMode(newMode ? 'dark' : 'light');
    
    if (newMode) {
      // Apply dark theme colors
      const darkTheme = {
        ...editingTheme,
        colors: {
          ...editingTheme.colors,
          background: '#0B0F14',
          foreground: '#E5E7EB',
          card: '#0F141B',
          secondary: '#1F2937',
          muted: '#1F2937',
          mutedForeground: '#94A3B8',
        }
      };
      setEditingTheme(darkTheme);
      applyTheme(darkTheme);
    } else {
      // Apply light theme colors
      const lightTheme = {
        ...editingTheme,
        colors: {
          ...editingTheme.colors,
          background: '#FFFFFF',
          foreground: '#1F2937',
          card: '#F9FAFB',
          secondary: '#F3F4F6',
          muted: '#F3F4F6',
          mutedForeground: '#6B7280',
        }
      };
      setEditingTheme(lightTheme);
      applyTheme(lightTheme);
    }
  };

  const presetThemes = [
    {
      name: 'Ocean Blue',
      colors: {
        primary: '#0EA5E9',
        accent: '#06B6D4',
        destructive: '#EF4444',
      }
    },
    {
      name: 'Forest Green',
      colors: {
        primary: '#10B981',
        accent: '#059669',
        destructive: '#EF4444',
      }
    },
    {
      name: 'Sunset Orange',
      colors: {
        primary: '#F59E0B',
        accent: '#EF4444',
        destructive: '#DC2626',
      }
    },
    {
      name: 'Purple Dream',
      colors: {
        primary: '#8B5CF6',
        accent: '#A855F7',
        destructive: '#EF4444',
      }
    }
  ];

  const applyPreset = (preset) => {
    const updatedTheme = {
      ...editingTheme,
      colors: {
        ...editingTheme.colors,
        ...preset.colors
      }
    };
    setEditingTheme(updatedTheme);
    applyTheme(updatedTheme);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Theme Customizer</h1>
        <div className="flex items-center space-x-3">
          <button
            onClick={toggleDarkMode}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              darkMode 
                ? 'bg-gray-800 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {darkMode ? <Moon size={16} /> : <Sun size={16} />}
            <span>{darkMode ? 'Dark' : 'Light'} Mode</span>
          </button>
          <button
            onClick={resetToDefault}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <RotateCcw size={16} />
            <span>Reset</span>
          </button>
          <button
            onClick={handleSave}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Save size={16} />
            <span>Save Theme</span>
          </button>
        </div>
      </div>

      {/* Color Presets */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Color Presets</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {presetThemes.map((preset, index) => (
            <button
              key={index}
              onClick={() => applyPreset(preset)}
              className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
            >
              <div className="flex space-x-2 mb-2">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: preset.colors.primary }}
                ></div>
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: preset.colors.accent }}
                ></div>
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: preset.colors.destructive }}
                ></div>
              </div>
              <p className="text-sm font-medium text-gray-900">{preset.name}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Color Customization */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Colors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(editingTheme.colors).map(([key, value]) => (
            <div key={key} className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  value={value}
                  onChange={(e) => handleColorChange('colors', key, e.target.value)}
                  className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={value}
                  onChange={(e) => handleColorChange('colors', key, e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Typography */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Typography</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(editingTheme.typography).map(([key, value]) => (
            <div key={key} className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              {key.includes('Font') ? (
                <select
                  value={value}
                  onChange={(e) => handleColorChange('typography', key, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Inter">Inter</option>
                  <option value="Space Grotesk">Space Grotesk</option>
                  <option value="Poppins">Poppins</option>
                  <option value="Roboto">Roboto</option>
                  <option value="JetBrains Mono">JetBrains Mono</option>
                  <option value="Fira Code">Fira Code</option>
                  <option value="Source Code Pro">Source Code Pro</option>
                </select>
              ) : (
                <div className="space-y-2">
                  <input
                    type="range"
                    min="12"
                    max="24"
                    value={value}
                    onChange={(e) => handleColorChange('typography', key, e.target.value)}
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600">{value}px</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Effects */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Effects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(editingTheme.effects).map(([key, value]) => (
            <div key={key} className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              <div className="space-y-2">
                <input
                  type="range"
                  min={key === 'borderRadius' ? '0' : key === 'glowIntensity' ? '0' : '1'}
                  max={key === 'borderRadius' ? '32' : key === 'glowIntensity' ? '1' : key === 'blurIntensity' ? '20' : '10'}
                  step={key === 'glowIntensity' ? '0.1' : '1'}
                  value={value}
                  onChange={(e) => handleColorChange('effects', key, e.target.value)}
                  className="w-full"
                />
                <div className="text-sm text-gray-600">
                  {value}{key === 'glowIntensity' ? '' : key.includes('Speed') ? 's' : 'px'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Preview</h2>
        <div className="space-y-4">
          <div 
            className="p-6 rounded-lg border-2"
            style={{ 
              backgroundColor: editingTheme.colors.background,
              color: editingTheme.colors.foreground,
              borderColor: editingTheme.colors.primary,
              borderRadius: `${editingTheme.effects.borderRadius}px`
            }}
          >
            <h3 
              className="text-2xl font-bold mb-2"
              style={{ 
                fontFamily: editingTheme.typography.headingFont,
                color: editingTheme.colors.primary 
              }}
            >
              Sample Heading
            </h3>
            <p 
              className="mb-4"
              style={{ 
                fontFamily: editingTheme.typography.bodyFont,
                fontSize: `${editingTheme.typography.baseFontSize}px`
              }}
            >
              This is a preview of your theme. You can see how the colors, typography, and effects work together.
            </p>
            <button
              className="px-4 py-2 rounded-lg font-medium"
              style={{
                backgroundColor: editingTheme.colors.accent,
                color: editingTheme.colors.background,
                borderRadius: `${editingTheme.effects.borderRadius / 2}px`
              }}
            >
              Sample Button
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeCustomizer;
