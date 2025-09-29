import { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Enhanced portfolio data structure
  const [portfolioContent, setPortfolioContent] = useState({
    profile: {
      name: 'Kumar Naidu',
      title: 'Data Analyst & Digital Marketing Specialist',
      bio: 'Passionate about transforming data into actionable insights and creating impactful digital marketing strategies.',
      image: '/profile.jpg',
      email: 'kumar.naidu@example.com',
      phone: '+91 9876543210',
      location: 'Hyderabad, India',
      linkedin: 'https://linkedin.com/in/kumarnaidu',
      github: 'https://github.com/kumarnaidu',
      website: 'https://kumarnaidu.dev'
    },
    skills: [
      { id: 1, name: 'Python', proficiency: 90, category: 'Programming' },
      { id: 2, name: 'SQL', proficiency: 85, category: 'Database' },
      { id: 3, name: 'Power BI', proficiency: 80, category: 'Analytics' },
      { id: 4, name: 'Google Analytics', proficiency: 75, category: 'Analytics' },
      { id: 5, name: 'Machine Learning', proficiency: 70, category: 'AI/ML' }
    ],
    projects: [
      {
        id: 1,
        title: 'E-commerce Analytics Dashboard',
        description: 'Built a comprehensive analytics dashboard for tracking e-commerce metrics.',
        technologies: ['Python', 'Streamlit', 'PostgreSQL'],
        liveUrl: 'https://demo.example.com',
        githubUrl: 'https://github.com/example/project1',
        image: '/project1.jpg',
        status: 'completed',
        startDate: '2024-01-01',
        endDate: '2024-03-01'
      }
    ],
    experience: [
      {
        id: 1,
        jobTitle: 'Data Analyst Intern',
        company: 'Tech Solutions Inc.',
        location: 'Hyderabad, India',
        startDate: '2024-01-01',
        endDate: '2024-06-01',
        current: false,
        description: 'Analyzed customer data and created insights for business decisions.',
        achievements: ['Improved data processing efficiency by 30%', 'Created 5+ interactive dashboards']
      }
    ],
    certifications: [
      {
        id: 1,
        title: 'Google Analytics Certified',
        authority: 'Google',
        year: 2024,
        credentialId: 'GA-123456',
        credentialUrl: 'https://skillshop.exceedlms.com/student/award/123456',
        image: '/cert1.jpg'
      }
    ]
  });

  // Theme state
  const [theme, setTheme] = useState({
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
  });

  // Load saved data
  useEffect(() => {
    const savedContent = localStorage.getItem('portfolioContent');
    const savedTheme = localStorage.getItem('portfolioTheme');
    const savedAuth = localStorage.getItem('adminAuthenticated');
    
    if (savedContent) {
      setPortfolioContent(JSON.parse(savedContent));
    }
    if (savedTheme) {
      setTheme(JSON.parse(savedTheme));
    }
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Save content
  const saveContent = (newContent) => {
    setPortfolioContent(newContent);
    localStorage.setItem('portfolioContent', JSON.stringify(newContent));
  };

  // Save theme
  const saveTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('portfolioTheme', JSON.stringify(newTheme));
    applyTheme(newTheme);
  };

  // Apply theme to CSS variables
  const applyTheme = (themeData) => {
    const root = document.documentElement;
    
    // Apply colors
    Object.entries(themeData.colors).forEach(([key, value]) => {
      root.style.setProperty(`--${key}`, value);
    });

    // Apply typography
    root.style.setProperty('--font-heading', themeData.typography.headingFont);
    root.style.setProperty('--font-body', themeData.typography.bodyFont);
    root.style.setProperty('--font-code', themeData.typography.codeFont);
    root.style.setProperty('--font-size-base', `${themeData.typography.baseFontSize}px`);

    // Apply effects
    root.style.setProperty('--radius', `${themeData.effects.borderRadius}px`);
    root.style.setProperty('--glow-intensity', themeData.effects.glowIntensity);
    root.style.setProperty('--blur-intensity', `${themeData.effects.blurIntensity}px`);
    root.style.setProperty('--animation-speed', `${themeData.effects.animationSpeed}s`);
  };

  // Enhanced authentication with session management
  const authenticate = (username, password) => {
    if (username === 'admin' && password === 'chukka@2003') {
      const sessionData = {
        authenticated: true,
        loginTime: new Date().toISOString(),
        username: username
      };
      setIsAuthenticated(true);
      localStorage.setItem('adminSession', JSON.stringify(sessionData));
      localStorage.setItem('adminAuthenticated', 'true');
      return true;
    }
    return false;
  };

  // Session validation
  const validateSession = () => {
    const session = localStorage.getItem('adminSession');
    if (session) {
      const sessionData = JSON.parse(session);
      const loginTime = new Date(sessionData.loginTime);
      const now = new Date();
      const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
      
      // Session expires after 24 hours
      if (hoursDiff > 24) {
        logout();
        return false;
      }
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setIsAdminMode(false);
    localStorage.removeItem('adminAuthenticated');
    localStorage.removeItem('adminSession');
  };

  // CRUD operations for portfolio entities
  const addSkill = (skill) => {
    const newSkill = { ...skill, id: Date.now() };
    const updatedContent = {
      ...portfolioContent,
      skills: [...portfolioContent.skills, newSkill]
    };
    setPortfolioContent(updatedContent);
    localStorage.setItem('portfolioContent', JSON.stringify(updatedContent));
  };

  const updateSkill = (id, updatedSkill) => {
    const updatedContent = {
      ...portfolioContent,
      skills: portfolioContent.skills.map(skill => 
        skill.id === id ? { ...skill, ...updatedSkill } : skill
      )
    };
    setPortfolioContent(updatedContent);
    localStorage.setItem('portfolioContent', JSON.stringify(updatedContent));
  };

  const deleteSkill = (id) => {
    const updatedContent = {
      ...portfolioContent,
      skills: portfolioContent.skills.filter(skill => skill.id !== id)
    };
    setPortfolioContent(updatedContent);
    localStorage.setItem('portfolioContent', JSON.stringify(updatedContent));
  };

  const addProject = (project) => {
    const newProject = { ...project, id: Date.now() };
    const updatedContent = {
      ...portfolioContent,
      projects: [...portfolioContent.projects, newProject]
    };
    setPortfolioContent(updatedContent);
    localStorage.setItem('portfolioContent', JSON.stringify(updatedContent));
  };

  const updateProject = (id, updatedProject) => {
    const updatedContent = {
      ...portfolioContent,
      projects: portfolioContent.projects.map(project => 
        project.id === id ? { ...project, ...updatedProject } : project
      )
    };
    setPortfolioContent(updatedContent);
    localStorage.setItem('portfolioContent', JSON.stringify(updatedContent));
  };

  const deleteProject = (id) => {
    const updatedContent = {
      ...portfolioContent,
      projects: portfolioContent.projects.filter(project => project.id !== id)
    };
    setPortfolioContent(updatedContent);
    localStorage.setItem('portfolioContent', JSON.stringify(updatedContent));
  };

  const addExperience = (experience) => {
    const newExperience = { ...experience, id: Date.now() };
    const updatedContent = {
      ...portfolioContent,
      experience: [...portfolioContent.experience, newExperience]
    };
    setPortfolioContent(updatedContent);
    localStorage.setItem('portfolioContent', JSON.stringify(updatedContent));
  };

  const updateExperience = (id, updatedExperience) => {
    const updatedContent = {
      ...portfolioContent,
      experience: portfolioContent.experience.map(exp => 
        exp.id === id ? { ...exp, ...updatedExperience } : exp
      )
    };
    setPortfolioContent(updatedContent);
    localStorage.setItem('portfolioContent', JSON.stringify(updatedContent));
  };

  const deleteExperience = (id) => {
    const updatedContent = {
      ...portfolioContent,
      experience: portfolioContent.experience.filter(exp => exp.id !== id)
    };
    setPortfolioContent(updatedContent);
    localStorage.setItem('portfolioContent', JSON.stringify(updatedContent));
  };

  const addCertification = (certification) => {
    const newCertification = { ...certification, id: Date.now() };
    const updatedContent = {
      ...portfolioContent,
      certifications: [...portfolioContent.certifications, newCertification]
    };
    setPortfolioContent(updatedContent);
    localStorage.setItem('portfolioContent', JSON.stringify(updatedContent));
  };

  const updateCertification = (id, updatedCertification) => {
    const updatedContent = {
      ...portfolioContent,
      certifications: portfolioContent.certifications.map(cert => 
        cert.id === id ? { ...cert, ...updatedCertification } : cert
      )
    };
    setPortfolioContent(updatedContent);
    localStorage.setItem('portfolioContent', JSON.stringify(updatedContent));
  };

  const deleteCertification = (id) => {
    const updatedContent = {
      ...portfolioContent,
      certifications: portfolioContent.certifications.filter(cert => cert.id !== id)
    };
    setPortfolioContent(updatedContent);
    localStorage.setItem('portfolioContent', JSON.stringify(updatedContent));
  };

  // Export/Import functionality
  const exportData = () => {
    const data = {
      content: portfolioContent,
      theme: theme,
      timestamp: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `portfolio-backup-${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importData = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (data.content) {
            saveContent(data.content);
          }
          if (data.theme) {
            saveTheme(data.theme);
          }
          resolve(data);
        } catch (error) {
          reject(error);
        }
      };
      reader.readAsText(file);
    });
  };

  const value = {
    isAdminMode,
    setIsAdminMode,
    isAuthenticated,
    authenticate,
    logout,
    validateSession,
    portfolioContent,
    saveContent,
    theme,
    saveTheme,
    applyTheme,
    exportData,
    importData,
    // CRUD operations
    addSkill,
    updateSkill,
    deleteSkill,
    addProject,
    updateProject,
    deleteProject,
    addExperience,
    updateExperience,
    deleteExperience,
    addCertification,
    updateCertification,
    deleteCertification
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};
