import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Upload,
  ExternalLink,
  Github
} from 'lucide-react';

const ProjectManager = () => {
  const [projects, setProjects] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    impact: '',
    technologies: [],
    gradient: 'from-cyan-400 to-blue-500',
    features: [],
    githubUrl: '',
    demoUrl: ''
  });

  // Load projects from localStorage on component mount
  useEffect(() => {
    const savedProjects = localStorage.getItem('portfolioProjects');
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    } else {
      // Initialize with default projects
      const defaultProjects = [
        {
          id: 'retail-dashboard',
          title: 'Retail Sales Performance Dashboard',
          description: 'Comprehensive Power BI dashboard for retail sales analysis with KPI tracking and data cleaning processes that reduced data inconsistencies by 30%.',
          impact: '30% reduction in data inconsistencies',
          technologies: ['Python', 'Pandas', 'Power BI', 'SQL'],
          gradient: 'from-cyan-400 to-blue-500',
          features: [
            'Real-time sales performance tracking',
            'Interactive KPI dashboards',
            'Automated data cleaning pipeline',
            'Trend analysis and forecasting'
          ]
        },
        {
          id: 'churn-prediction',
          title: 'Telecom Customer Churn Prediction',
          description: 'Machine learning model using Random Forest algorithm achieving 82% accuracy in predicting customer churn with customer segmentation and interactive Streamlit demo.',
          impact: '82% prediction accuracy',
          technologies: ['Python', 'Scikit-learn', 'Matplotlib', 'Streamlit'],
          gradient: 'from-pink-400 to-purple-500',
          features: [
            'Random Forest classification model',
            'Customer segmentation analysis',
            'Interactive prediction interface',
            'Feature importance visualization'
          ]
        },
        {
          id: 'text-summarization',
          title: 'Text Summarization Tool',
          description: 'NLP-powered text summarization tool using NLTK that reduces study time by approximately 50% through intelligent content extraction and summarization.',
          impact: '50% reduction in study time',
          technologies: ['Python', 'NLTK', 'Pandas'],
          gradient: 'from-green-400 to-teal-500',
          features: [
            'Extractive text summarization',
            'Multi-document processing',
            'Keyword extraction',
            'Readability scoring'
          ]
        }
      ];
      setProjects(defaultProjects);
      localStorage.setItem('portfolioProjects', JSON.stringify(defaultProjects));
    }
  }, []);

  const saveProjects = (updatedProjects) => {
    setProjects(updatedProjects);
    localStorage.setItem('portfolioProjects', JSON.stringify(updatedProjects));
  };

  const handleAddProject = () => {
    setIsEditing(true);
    setEditingProject(null);
    setFormData({
      title: '',
      description: '',
      impact: '',
      technologies: [],
      gradient: 'from-cyan-400 to-blue-500',
      features: [],
      githubUrl: '',
      demoUrl: ''
    });
  };

  const handleEditProject = (project) => {
    setIsEditing(true);
    setEditingProject(project);
    setFormData(project);
  };

  const handleDeleteProject = (projectId) => {
    if (confirm('Are you sure you want to delete this project?')) {
      const updatedProjects = projects.filter(p => p.id !== projectId);
      saveProjects(updatedProjects);
    }
  };

  const handleSaveProject = () => {
    if (!formData.title || !formData.description) {
      alert('Please fill in required fields');
      return;
    }

    const projectData = {
      id: editingProject?.id || `project-${Date.now()}`,
      title: formData.title || '',
      description: formData.description || '',
      impact: formData.impact || '',
      technologies: formData.technologies || [],
      gradient: formData.gradient || 'from-cyan-400 to-blue-500',
      features: formData.features || [],
      githubUrl: formData.githubUrl,
      demoUrl: formData.demoUrl
    };

    let updatedProjects;
    if (editingProject) {
      updatedProjects = projects.map(p => p.id === editingProject.id ? projectData : p);
    } else {
      updatedProjects = [...projects, projectData];
    }

    saveProjects(updatedProjects);
    setIsEditing(false);
    setEditingProject(null);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addTechnology = (tech) => {
    if (tech && !formData.technologies?.includes(tech)) {
      handleInputChange('technologies', [...(formData.technologies || []), tech]);
    }
  };

  const removeTechnology = (tech) => {
    handleInputChange('technologies', (formData.technologies || []).filter(t => t !== tech));
  };

  const addFeature = (feature) => {
    if (feature) {
      handleInputChange('features', [...(formData.features || []), feature]);
    }
  };

  const removeFeature = (index) => {
    const updatedFeatures = [...(formData.features || [])];
    updatedFeatures.splice(index, 1);
    handleInputChange('features', updatedFeatures);
  };

  if (isEditing) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            {editingProject ? 'Edit Project' : 'Add New Project'}
          </h2>
          <Button
            variant="outline"
            onClick={() => setIsEditing(false)}
            className="border-slate-600 text-slate-300 hover:border-red-400 hover:text-red-400"
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
        </div>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardContent className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-slate-300">Project Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Enter project title"
                  className="bg-slate-700/50 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="impact" className="text-slate-300">Impact/Achievement</Label>
                <Input
                  id="impact"
                  value={formData.impact}
                  onChange={(e) => handleInputChange('impact', e.target.value)}
                  placeholder="e.g., 82% accuracy, 30% improvement"
                  className="bg-slate-700/50 border-slate-600 text-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-slate-300">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe your project in detail"
                rows={4}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="githubUrl" className="text-slate-300">GitHub URL</Label>
                <Input
                  id="githubUrl"
                  value={formData.githubUrl}
                  onChange={(e) => handleInputChange('githubUrl', e.target.value)}
                  placeholder="https://github.com/username/repo"
                  className="bg-slate-700/50 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="demoUrl" className="text-slate-300">Demo URL</Label>
                <Input
                  id="demoUrl"
                  value={formData.demoUrl}
                  onChange={(e) => handleInputChange('demoUrl', e.target.value)}
                  placeholder="https://demo-url.com"
                  className="bg-slate-700/50 border-slate-600 text-white"
                />
              </div>
            </div>

            <div className="space-y-4">
              <Label className="text-slate-300">Technologies</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {formData.technologies?.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="bg-slate-600 text-slate-200 cursor-pointer hover:bg-red-500"
                    onClick={() => removeTechnology(tech)}
                  >
                    {tech} <X className="w-3 h-3 ml-1" />
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Add technology (press Enter)"
                  className="bg-slate-700/50 border-slate-600 text-white"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addTechnology(e.target.value);
                      e.target.value = '';
                    }
                  }}
                />
              </div>
            </div>

            <div className="space-y-4">
              <Label className="text-slate-300">Key Features</Label>
              <div className="space-y-2">
                {formData.features?.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 bg-slate-700/30 rounded">
                    <span className="text-slate-300 flex-1">{feature}</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeFeature(index)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Add feature (press Enter)"
                  className="bg-slate-700/50 border-slate-600 text-white"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addFeature(e.target.value);
                      e.target.value = '';
                    }
                  }}
                />
              </div>
            </div>

            <div className="flex justify-end gap-4">
              <Button
                variant="outline"
                onClick={() => setIsEditing(false)}
                className="border-slate-600 text-slate-300"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveProject}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Project
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Project Management</h2>
        <Button
          onClick={handleAddProject}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Project
        </Button>
      </div>

      <div className="grid gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-white">{project.title}</CardTitle>
                  {project.impact && (
                    <Badge className="mt-2 bg-gradient-to-r from-green-400 to-teal-500">
                      {project.impact}
                    </Badge>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEditProject(project)}
                    className="border-slate-600 text-slate-300 hover:border-cyan-400 hover:text-cyan-400"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteProject(project.id)}
                    className="border-slate-600 text-slate-300 hover:border-red-400 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300 mb-4">{project.description}</p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-white font-semibold mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="border-slate-600 text-slate-300">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {project.features && project.features.length > 0 && (
                  <div>
                    <h4 className="text-white font-semibold mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, index) => (
                        <li key={index} className="text-slate-300 text-sm flex items-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {(project.githubUrl || project.demoUrl) && (
                  <div className="flex gap-2 pt-2">
                    {project.githubUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:border-cyan-400 hover:text-cyan-400"
                        onClick={() => window.open(project.githubUrl, '_blank')}
                      >
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </Button>
                    )}
                    {project.demoUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:border-pink-400 hover:text-pink-400"
                        onClick={() => window.open(project.demoUrl, '_blank')}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}

        {projects.length === 0 && (
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <div className="text-slate-400 mb-4">
                <Upload className="w-12 h-12 mx-auto mb-4" />
                <p className="text-lg">No projects yet</p>
                <p className="text-sm">Add your first project to get started</p>
              </div>
              <Button
                onClick={handleAddProject}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Project
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ProjectManager;
