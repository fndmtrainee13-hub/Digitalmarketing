import React from 'react'
import clsx from 'clsx'
import { Chip } from './ui/Chip'
import { Tooltip } from './ui/Tooltip'

interface SkillGroup {
  name: string
  skills: { label: string; tooltip: string }[]
  color?: 'accent' | 'accent2' | 'highlight' | 'secondary'
}

const skillGroups: SkillGroup[] = [
  {
    name: 'Core Technical',
    color: 'accent',
    skills: [
      { label: 'Python', tooltip: 'Data analysis, scripting, ML, NLP' },
      { label: 'SQL', tooltip: 'Relational queries, analytics, ETL' },
      { label: 'Pandas', tooltip: 'Data wrangling, EDA' },
      { label: 'NumPy', tooltip: 'Numerical computing' },
      { label: 'Power BI', tooltip: 'Dashboards, reports, DAX' },
      { label: 'Matplotlib', tooltip: 'Data visualization' },
      { label: 'Seaborn', tooltip: 'Statistical graphs' },
      { label: 'Scikit-learn', tooltip: 'ML models, evaluation' },
      { label: 'TensorFlow', tooltip: 'Deep learning' },
      { label: 'Keras', tooltip: 'Neural networks' },
      { label: 'RAG models', tooltip: 'Retrieval-augmented generation' },
      { label: 'Agent AI', tooltip: 'Agentic workflows' },
      { label: 'NLP (NLTK)', tooltip: 'Text analysis, tokenization' },
      { label: 'IBM Cloud', tooltip: 'Cloud ML deployment' },
      { label: 'AWS (S3, Lambda)', tooltip: 'Cloud storage, serverless' },
      { label: 'Streamlit', tooltip: 'Interactive data apps' },
      { label: 'OpenCV', tooltip: 'Image analysis' },
      { label: 'Excel', tooltip: 'Reporting, automation' },
    ],
  },
  {
    name: 'Digital Marketing',
    color: 'accent2',
    skills: [
      { label: 'SEO', tooltip: 'Search ranking optimization' },
      { label: 'SMM', tooltip: 'Social media marketing' },
      { label: 'Content Strategy', tooltip: 'Content planning & delivery' },
      { label: 'Campaign Mgmt', tooltip: 'Campaign orchestration' },
      { label: 'GA & Reporting', tooltip: 'Google Analytics insights' },
      { label: 'Backlinking', tooltip: 'Link building' },
      { label: 'Keyword Research', tooltip: 'SEM, SEO content' },
      { label: 'Email basics', tooltip: 'Engagement, newsletters' },
    ],
  },
  {
    name: 'Soft Skills',
    color: 'highlight',
    skills: [
      { label: 'Data storytelling', tooltip: 'Communicating insights' },
      { label: 'Stakeholder communication', tooltip: 'Business alignment' },
      { label: 'Problem-solving', tooltip: 'Analytical thinking' },
      { label: 'Collaboration', tooltip: 'Teamwork' },
      { label: 'Experimentation', tooltip: 'Iterative learning' },
    ],
  },
]

/**
 * Visual tokens (explicit hex values) — keep consistent with site palette.
 * - accent  => banana yellow
 * - accent2 => softer orange-yellow
 * - highlight => teal
 * - secondary => charcoal (fallback)
 */
const HEADING_COLOR_MAP: Record<string, string> = {
  accent: 'text-[#FFD400]',
  accent2: 'text-[#FFB84D]',
  highlight: 'text-[#00FFD8]',
  secondary: 'text-[#374151]',
}

export const SkillsGrid: React.FC = () => (
  <div
    className={clsx(
      'space-y-6',
      // white panel with subtle border/shadow so it sits cleanly on cream page backgrounds
      'bg-white rounded-2xl p-6 shadow-sm border border-[rgba(15,23,36,0.04)]'
    )}
  >
    {skillGroups.map((group) => (
      <div key={group.name}>
        <h3
          className={clsx(
            'font-grotesk text-md mb-2 font-bold',
            // use explicit color class from map (fallback to charcoal)
            HEADING_COLOR_MAP[group.color ?? 'secondary']
          )}
        >
          {group.name}
        </h3>

        <div className="flex flex-wrap gap-2">
          {group.skills.map((skill) => (
            <Tooltip key={skill.label} content={skill.tooltip}>
              {/* Keep using your Chip API; it will still accept the color prop */}
              <Chip color={group.color}>{skill.label}</Chip>
            </Tooltip>
          ))}
        </div>
      </div>
    ))}
  </div>
)
