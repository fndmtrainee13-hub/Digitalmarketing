import React from 'react'
import { BarChart3, Bot, Braces, Cloud, Database, Layers } from 'lucide-react'
import { Tooltip } from './ui/Tooltip'

// Updated techs array for clarity and trust, using consistent iconography and color palette
const techs = [
	{
		label: 'Python',
		icon: <Braces size={26} />, // Python: code icon for clarity
		color: 'accent',
	},
	{
		label: 'SQL',
		icon: <Database size={26} />, // SQL: database icon
		color: 'accent2',
	},
	{
		label: 'Power BI',
		icon: <BarChart3 size={26} />, // Power BI: chart icon
		color: 'accent',
	},
	{
		label: 'Scikit-learn',
		icon: <Braces size={26} />, // ML: code icon
		color: 'accent2',
	},
	{
		label: 'TensorFlow',
		icon: <Layers size={26} />, // TensorFlow: layers icon
		color: 'highlight',
	},
	{
		label: 'IBM Cloud',
		icon: <Cloud size={26} />, // Cloud: cloud icon
		color: 'accent',
	},
	{
		label: 'AWS',
		icon: <Cloud size={26} />, // AWS: cloud icon
		color: 'accent2',
	},
	{
		label: 'LangChain',
		icon: <Bot size={26} />, // LangChain: bot icon for AI/agentic
		color: 'highlight',
	},
]

// Add micro-interaction: scale up on hover for speed & performance
export const CredibilityStrip: React.FC = () => (
	<div className="mt-4 mb-2 flex items-center justify-center gap-5 md:gap-8">
		{techs.map((tech) => (
			<Tooltip key={tech.label} content={tech.label}>
				<span
					className={`transition-colors duration-200 text-secondary hover:text-${tech.color} transform hover:scale-110 cursor-pointer`}
					tabIndex={0}
					aria-label={tech.label}
				>
					{tech.icon}
				</span>
			</Tooltip>
		))}
	</div>
)