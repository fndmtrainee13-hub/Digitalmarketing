import React from 'react'
import { BarChart3, Bot, Sparkles } from 'lucide-react'
import { Card } from './ui/Card'

const valueProps = [
  {
    icon: <BarChart3 size={32} className="text-accent" />,
    title: "Business-first Analytics",
    description:
      "Translate data into clear, decision-ready dashboards and metrics that drive business impact."
  },
  {
    icon: <Bot size={32} className="text-accent2" />,
    title: "Reliable ML Prototypes",
    description:
      "Build, validate, and iterate on explainable machine learning solutions for measurable results."
  },
  {
    icon: <Sparkles size={32} className="text-highlight" />,
    title: "GenAI & Agentic Workflows",
    description:
      "Experiment with GenAI, RAG, and agent frameworks to unlock new value in marketing and analytics."
  }
];

export const ValueProps: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
    {valueProps.map((prop) => (
      <Card key={prop.title} className="flex flex-col items-center gap-3 glass">
        <div className="mb-1">{prop.icon}</div>
        <h4 className="font-grotesk text-lg font-bold text-accent mb-1 text-center">{prop.title}</h4>
        <p className="text-secondary text-center">{prop.description}</p>
      </Card>
    ))}
  </div>
);