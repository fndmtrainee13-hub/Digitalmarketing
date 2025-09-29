import React from 'react'
import { BarChart3, Calendar, Layers } from 'lucide-react'
import { motion } from 'framer-motion'

const experience = [
  {
    title: "Digital Marketing Analyst (Intern)",
    company: "ForestNation",
    location: "Hyderabad",
    period: "Jun 2025 – Sep 2025",
    description: "Connected analytics to campaign outcomes and content strategy; KPI dashboards.",
    tools: ["GA", "Power BI", "Excel", "Python"],
    icon: <BarChart3 className="text-accent" size={22} />
  },
  {
    title: "ML/Data Intern",
    company: "IBM Cloud (via Edunet Foundation)",
    location: "Remote",
    period: "Jul 2025 – Aug 2025",
    description:
      "E2E ML lifecycle: EDA, feature engineering, model evaluation, lightweight deployment (IBM watsonx).",
    tools: ["Python", "Scikit-learn", "IBM watsonx", "Pandas"],
    icon: <Layers className="text-accent2" size={22} />
  }
];

export const Timeline: React.FC = () => (
  <ol className="relative border-l-2 border-accent/30 pl-6 space-y-8">
    {experience.map((exp, idx) => (
      <motion.li
        key={exp.title}
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, delay: 0.1 * idx }}
        className="relative"
      >
        <span className="absolute -left-6 top-1 flex items-center justify-center w-7 h-7 bg-bg border-2 border-accent rounded-full shadow-neon">
          {exp.icon}
        </span>
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
          <div>
            <span className="font-grotesk font-bold text-accent">{exp.title}</span>
            <span className="ml-2 text-secondary">{exp.company}</span>
            <span className="ml-2 text-xs text-highlight">{exp.location}</span>
          </div>
          <span className="text-sm text-accent2 flex items-center gap-1">
            <Calendar size={16} /> {exp.period}
          </span>
        </div>
        <div className="text-secondary mt-1">{exp.description}</div>
        <div className="flex flex-wrap gap-1 mt-1">
          {exp.tools.map((tool) => (
            <span key={tool} className="inline-block bg-surface2 text-accent px-2 py-0.5 rounded-lg text-xs font-medium">
              {tool}
            </span>
          ))}
        </div>
      </motion.li>
    ))}
  </ol>
);