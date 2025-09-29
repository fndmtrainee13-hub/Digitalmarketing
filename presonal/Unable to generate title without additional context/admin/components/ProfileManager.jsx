import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Save, Plus, X, User, Mail, Phone, MapPin } from 'lucide-react';

const ProfileManager = () => {
  const [profileData, setProfileData] = useState({
    name: 'Chukka Kumar Naidu',
    title: 'Data Scientist & Gen-AI Practitioner',
    bio: 'I\'m an emerging data scientist with a strong focus on Generative AI and Agent AI technologies. I specialize in building intelligent ML solutions that transform raw data into actionable insights, with hands-on experience in Python, machine learning, AWS cloud services, and natural language processing.',
    location: 'Vizianagaram, India',
    email: 'chukkakumar222@gmail.com',
    phone: '+91-9505029418',
    linkedin: 'linkedin.com/in/kumarnaiduchukka',
    github: 'github.com/KumarNaiduChukka',
    education: [
      {
        degree: 'Bachelor of Science',
        institution: 'Aditya Degree College',
        grade: 'CGPA: 7.57'
      },
      {
        degree: 'Class XII',
        institution: 'Sri Chaitanya Junior College',
        grade: '68.4%'
      }
    ],
    skills: [
      {
        category: 'AI & Machine Learning',
        items: [
          { name: 'Gen AI', description: 'RAG & agent pipelines; prototyped retrieval flows' },
          { name: 'Agent AI', description: 'Intelligent agent systems and automation' },
          { name: 'RAG Models', description: 'Retrieval-Augmented Generation implementations' },
          { name: 'TensorFlow', description: 'Deep learning model development' },
          { name: 'Keras', description: 'Neural network prototyping and training' },
          { name: 'Scikit-learn', description: 'Classical ML algorithms and preprocessing' }
        ]
      },
      {
        category: 'Programming & Data',
        items: [
          { name: 'Python', description: 'Primary language for data science and ML' },
          { name: 'SQL', description: 'Database querying and data manipulation' },
          { name: 'Pandas', description: 'Data manipulation and analysis' },
          { name: 'NumPy', description: 'Numerical computing and array operations' },
          { name: 'Matplotlib', description: 'Data visualization and plotting' },
          { name: 'Seaborn', description: 'Statistical data visualization' }
        ]
      }
    ]
  });

  const [newSkillCategory, setNewSkillCategory] = useState('');
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillDescription, setNewSkillDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    const savedProfile = localStorage.getItem('portfolioProfile');
    if (savedProfile) {
      setProfileData(JSON.parse(savedProfile));
    }
  }, []);

  const saveProfile = () => {
    localStorage.setItem('portfolioProfile', JSON.stringify(profileData));
    alert('Profile updated successfully!');
  };

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addEducation = () => {
    setProfileData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        { degree: '', institution: '', grade: '' }
      ]
    }));
  };

  const updateEducation = (index, field, value) => {
    setProfileData(prev => ({
      ...prev,
      education: prev.education.map((edu, i) => 
        i === index ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const removeEducation = (index) => {
    setProfileData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const addSkillCategory = () => {
    if (newSkillCategory.trim()) {
      setProfileData(prev => ({
        ...prev,
        skills: [
          ...prev.skills,
          { category: newSkillCategory.trim(), items: [] }
        ]
      }));
      setNewSkillCategory('');
    }
  };

  const addSkill = () => {
    if (newSkillName.trim() && selectedCategory) {
      setProfileData(prev => ({
        ...prev,
        skills: prev.skills.map(category => 
          category.category === selectedCategory
            ? {
                ...category,
                items: [
                  ...category.items,
                  { name: newSkillName.trim(), description: newSkillDescription.trim() }
                ]
              }
            : category
        )
      }));
      setNewSkillName('');
      setNewSkillDescription('');
    }
  };

  const removeSkill = (categoryName, skillIndex) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.map(category => 
        category.category === categoryName
          ? {
              ...category,
              items: category.items.filter((_, i) => i !== skillIndex)
            }
          : category
      )
    }));
  };

  const removeSkillCategory = (categoryName) => {
    if (confirm(`Are you sure you want to delete the "${categoryName}" category and all its skills?`)) {
      setProfileData(prev => ({
        ...prev,
        skills: prev.skills.filter(category => category.category !== categoryName)
      }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Profile Management</h2>
        <Button
          onClick={saveProfile}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      {/* Basic Information */}
      <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <User className="w-5 h-5 mr-2 text-cyan-400" />
            Basic Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-300">Full Name</Label>
              <Input
                id="name"
                value={profileData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title" className="text-slate-300">Professional Title</Label>
              <Input
                id="title"
                value={profileData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio" className="text-slate-300">Bio</Label>
            <Textarea
              id="bio"
              value={profileData.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              rows={4}
              className="bg-slate-700/50 border-slate-600 text-white"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location" className="text-slate-300">Location</Label>
              <Input
                id="location"
                value={profileData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-300">Email</Label>
              <Input
                id="email"
                type="email"
                value={profileData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-slate-300">Phone</Label>
              <Input
                id="phone"
                value={profileData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="linkedin" className="text-slate-300">LinkedIn</Label>
              <Input
                id="linkedin"
                value={profileData.linkedin}
                onChange={(e) => handleInputChange('linkedin', e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="github" className="text-slate-300">GitHub</Label>
              <Input
                id="github"
                value={profileData.github}
                onChange={(e) => handleInputChange('github', e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Education */}
      <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white">Education</CardTitle>
            <Button
              size="sm"
              onClick={addEducation}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Education
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {profileData.education.map((edu, index) => (
            <div key={index} className="p-4 bg-slate-700/30 rounded-lg">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-white font-semibold">Education #{index + 1}</h4>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => removeEducation(index)}
                  className="text-red-400 hover:text-red-300"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">Degree</Label>
                  <Input
                    value={edu.degree}
                    onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                    className="bg-slate-700/50 border-slate-600 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Institution</Label>
                  <Input
                    value={edu.institution}
                    onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                    className="bg-slate-700/50 border-slate-600 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Grade</Label>
                  <Input
                    value={edu.grade}
                    onChange={(e) => updateEducation(index, 'grade', e.target.value)}
                    className="bg-slate-700/50 border-slate-600 text-white"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Skills */}
      <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white">Skills Management</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Add Skill Category */}
          <div className="p-4 bg-slate-700/30 rounded-lg">
            <h4 className="text-white font-semibold mb-4">Add Skill Category</h4>
            <div className="flex gap-2">
              <Input
                placeholder="Category name (e.g., Programming Languages)"
                value={newSkillCategory}
                onChange={(e) => setNewSkillCategory(e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
              <Button
                onClick={addSkillCategory}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Category
              </Button>
            </div>
          </div>

          {/* Add Skill to Category */}
          <div className="p-4 bg-slate-700/30 rounded-lg">
            <h4 className="text-white font-semibold mb-4">Add Skill</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">Category</Label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2 bg-slate-700/50 border border-slate-600 text-white rounded-md"
                >
                  <option value="">Select Category</option>
                  {profileData.skills.map((category) => (
                    <option key={category.category} value={category.category}>
                      {category.category}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">Skill Name</Label>
                <Input
                  placeholder="e.g., Python"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  className="bg-slate-700/50 border-slate-600 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">Description</Label>
                <Input
                  placeholder="Brief description"
                  value={newSkillDescription}
                  onChange={(e) => setNewSkillDescription(e.target.value)}
                  className="bg-slate-700/50 border-slate-600 text-white"
                />
              </div>
            </div>
            <Button
              onClick={addSkill}
              className="mt-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Skill
            </Button>
          </div>

          {/* Display Skills by Category */}
          {profileData.skills.map((category) => (
            <div key={category.category} className="p-4 bg-slate-700/30 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-white font-semibold">{category.category}</h4>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => removeSkillCategory(category.category)}
                  className="text-red-400 hover:text-red-300"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {category.items.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center justify-between p-2 bg-slate-600/30 rounded">
                    <div>
                      <p className="text-white font-medium">{skill.name}</p>
                      <p className="text-slate-400 text-sm">{skill.description}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeSkill(category.category, skillIndex)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
              {category.items.length === 0 && (
                <p className="text-slate-400 text-center py-4">No skills in this category yet</p>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfileManager;
