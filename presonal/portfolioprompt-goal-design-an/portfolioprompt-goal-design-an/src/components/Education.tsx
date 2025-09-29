import React from 'react'
import { GraduationCap } from 'lucide-react'
import { Card } from './ui/Card'

const education = [
  {
    degree: "B.Sc. (Statistics, Data Analytics)",
    institution: "Aditya Degree College",
    cgpa: "7.57",
    year: "2022–2025",
    description: "Academic project: AWS project"
  },
  {
    degree: "Class XII (MPC)",
    institution: "Sri Chaitanya Junior College",
    cgpa: "68.4%",
    year: "2020–2022",
    description: ""
  }
];

export const Education: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {education.map((edu) => (
      <Card key={edu.degree} className="flex flex-col gap-2 glass">
        <div className="flex items-center gap-2 mb-1">
          <GraduationCap className="text-accent" size={24} />
          <span className="font-grotesk font-bold text-lg text-accent">{edu.degree}</span>
        </div>
        <div className="text-secondary">{edu.institution}</div>
        <div className="flex gap-2 text-xs text-accent2">
          <span>{edu.year}</span>
          <span>|</span>
          <span>CGPA: {edu.cgpa}</span>
        </div>
        {edu.description && (
          <div className="text-sm text-highlight">{edu.description}</div>
        )}
      </Card>
    ))}
  </div>
);