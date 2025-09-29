import { useState } from 'react';
import { useAdmin } from '../AdminContext';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  Image, 
  Link, 
  Calendar,
  MapPin,
  Award,
  Code2,
  Briefcase
} from 'lucide-react';

const ContentEditor = () => {
  const { portfolioContent, saveContent } = useAdmin();
  const [editingSection, setEditingSection] = useState(null);
  const [editingItem, setEditingItem] = useState(null);

  // Experience data structure
  const [experiences, setExperiences] = useState([
    {
      id: 1,
      title: 'Digital Marketing Analyst (Intern)',
      company: 'ForestNation',
      location: 'Hyderabad',
      period: 'Jun 2025 - Sep 2025',
      type: 'Internship',
      description: 'Connected analytics to campaign outcomes and content strategy; built KPI dashboards',
      responsibilities: [
        'Analyzed digital marketing campaign performance and ROI',
        'Built comprehensive KPI dashboards for campaign tracking',
        'Connected analytics insights to content strategy optimization'
      ],
      tools: ['Google Analytics', 'Power BI', 'Excel', 'Python'],
      achievements: [
        'Improved campaign efficiency by identifying key performance drivers',
        'Streamlined reporting process reducing manual work by 40%'
      ]
    }
  ]);

  // Projects data structure
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with React and Tailwind CSS',
      technologies: ['React', 'Tailwind CSS', 'Vite'],
      image: '/project1.jpg',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example',
      featured: true
    }
  ]);

  // Skills data structure
  const [skills, setSkills] = useState([
    {
      id: 1,
      category: 'Programming Languages',
      items: [
        { name: 'Python', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'SQL', level: 80 }
      ]
    },
    {
      id: 2,
      category: 'Tools & Technologies',
      items: [
        { name: 'Power BI', level: 85 },
        { name: 'Google Analytics', level: 90 },
        { name: 'React', level: 80 }
      ]
    }
  ]);

  const addExperience = () => {
    const newExp = {
      id: Date.now(),
      title: 'New Position',
      company: 'Company Name',
      location: 'Location',
      period: 'Start - End',
      type: 'Full-time',
      description: 'Job description...',
      responsibilities: ['Responsibility 1'],
      tools: ['Tool 1'],
      achievements: ['Achievement 1']
    };
    setExperiences([...experiences, newExp]);
  };

  const updateExperience = (id, field, value) => {
    setExperiences(experiences.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  const deleteExperience = (id) => {
    setExperiences(experiences.filter(exp => exp.id !== id));
  };

  const addProject = () => {
    const newProject = {
      id: Date.now(),
      title: 'New Project',
      description: 'Project description...',
      technologies: ['Technology 1'],
      image: '/project.jpg',
      liveUrl: '',
      githubUrl: '',
      featured: false
    };
    setProjects([...projects, newProject]);
  };

  const updateProject = (id, field, value) => {
    setProjects(projects.map(project => 
      project.id === id ? { ...project, [field]: value } : project
    ));
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(project => project.id !== id));
  };

  const addSkillCategory = () => {
    const newCategory = {
      id: Date.now(),
      category: 'New Category',
      items: [{ name: 'Skill 1', level: 50 }]
    };
    setSkills([...skills, newCategory]);
  };

  const updateSkillCategory = (id, field, value) => {
    setSkills(skills.map(skill => 
      skill.id === id ? { ...skill, [field]: value } : skill
    ));
  };

  const addSkillItem = (categoryId) => {
    setSkills(skills.map(category => 
      category.id === categoryId 
        ? { ...category, items: [...category.items, { name: 'New Skill', level: 50 }] }
        : category
    ));
  };

  const updateSkillItem = (categoryId, itemIndex, field, value) => {
    setSkills(skills.map(category => 
      category.id === categoryId 
        ? {
            ...category,
            items: category.items.map((item, index) => 
              index === itemIndex ? { ...item, [field]: value } : item
            )
          }
        : category
    ));
  };

  const saveAllContent = () => {
    const updatedContent = {
      ...portfolioContent,
      experiences,
      projects,
      skills
    };
    saveContent(updatedContent);
    alert('All content saved successfully!');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Content Editor</h2>
        <button
          onClick={saveAllContent}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:scale-105 transition-all duration-200"
        >
          <Save size={16} />
          <span>Save All Changes</span>
        </button>
      </div>

      {/* Experience Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Briefcase size={20} />
            <span>Experience</span>
          </h3>
          <button
            onClick={addExperience}
            className="flex items-center space-x-2 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg hover:scale-105 transition-all duration-200"
          >
            <Plus size={16} />
            <span>Add Experience</span>
          </button>
        </div>

        <div className="space-y-4">
          {experiences.map((exp) => (
            <div key={exp.id} className="p-4 bg-secondary rounded-lg border border-border">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Title</label>
                  <input
                    type="text"
                    value={exp.title}
                    onChange={(e) => updateExperience(exp.id, 'title', e.target.value)}
                    className="w-full px-3 py-2 bg-card text-foreground rounded border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                    className="w-full px-3 py-2 bg-card text-foreground rounded border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Location</label>
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                    className="w-full px-3 py-2 bg-card text-foreground rounded border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Period</label>
                  <input
                    type="text"
                    value={exp.period}
                    onChange={(e) => updateExperience(exp.id, 'period', e.target.value)}
                    className="w-full px-3 py-2 bg-card text-foreground rounded border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-1">Description</label>
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 bg-card text-foreground rounded border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => deleteExperience(exp.id)}
                  className="flex items-center space-x-2 px-3 py-2 bg-destructive text-white rounded hover:scale-105 transition-all duration-200"
                >
                  <Trash2 size={16} />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Code2 size={20} />
            <span>Projects</span>
          </h3>
          <button
            onClick={addProject}
            className="flex items-center space-x-2 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg hover:scale-105 transition-all duration-200"
          >
            <Plus size={16} />
            <span>Add Project</span>
          </button>
        </div>

        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project.id} className="p-4 bg-secondary rounded-lg border border-border">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Title</label>
                  <input
                    type="text"
                    value={project.title}
                    onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                    className="w-full px-3 py-2 bg-card text-foreground rounded border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Live URL</label>
                  <input
                    type="url"
                    value={project.liveUrl}
                    onChange={(e) => updateProject(project.id, 'liveUrl', e.target.value)}
                    className="w-full px-3 py-2 bg-card text-foreground rounded border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-1">Description</label>
                  <textarea
                    value={project.description}
                    onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 bg-card text-foreground rounded border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">GitHub URL</label>
                  <input
                    type="url"
                    value={project.githubUrl}
                    onChange={(e) => updateProject(project.id, 'githubUrl', e.target.value)}
                    className="w-full px-3 py-2 bg-card text-foreground rounded border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={project.featured}
                      onChange={(e) => updateProject(project.id, 'featured', e.target.checked)}
                      className="rounded border-border"
                    />
                    <span className="text-sm font-medium text-foreground">Featured Project</span>
                  </label>
                </div>
              </div>
              
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => deleteProject(project.id)}
                  className="flex items-center space-x-2 px-3 py-2 bg-destructive text-white rounded hover:scale-105 transition-all duration-200"
                >
                  <Trash2 size={16} />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Award size={20} />
            <span>Skills</span>
          </h3>
          <button
            onClick={addSkillCategory}
            className="flex items-center space-x-2 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg hover:scale-105 transition-all duration-200"
          >
            <Plus size={16} />
            <span>Add Category</span>
          </button>
        </div>

        <div className="space-y-4">
          {skills.map((category) => (
            <div key={category.id} className="p-4 bg-secondary rounded-lg border border-border">
              <div className="mb-4">
                <label className="block text-sm font-medium text-foreground mb-1">Category Name</label>
                <input
                  type="text"
                  value={category.category}
                  onChange={(e) => updateSkillCategory(category.id, 'category', e.target.value)}
                  className="w-full px-3 py-2 bg-card text-foreground rounded border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Skills</span>
                  <button
                    onClick={() => addSkillItem(category.id)}
                    className="text-xs px-2 py-1 bg-primary text-primary-foreground rounded hover:scale-105 transition-all duration-200"
                  >
                    Add Skill
                  </button>
                </div>
                
                {category.items.map((item, index) => (
                  <div key={index} className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => updateSkillItem(category.id, index, 'name', e.target.value)}
                      placeholder="Skill name"
                      className="px-3 py-2 bg-card text-foreground rounded border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={item.level}
                      onChange={(e) => updateSkillItem(category.id, index, 'level', parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentEditor;
