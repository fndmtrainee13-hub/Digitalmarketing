import React from 'react'
import { Card } from './ui/Card'
import { Chip } from './ui/Chip'
import { Badge } from './ui/Badge'
import { BarChart3, Bot, Layers, Settings, Sparkles, TrendingUp } from 'lucide-react'

const services = [
  {
    title: "Data Analytics & Dashboards",
    icon: <BarChart3 size={28} className="text-accent" />,
    summary: "Interactive dashboards, trend analyses, KPI reports",
    deliverables: ["Dashboards", "Trend analyses", "KPI reports"],
    stack: ["Python", "Power BI", "SQL", "Pandas"],
    timeline: "1–2 weeks",
    pricing: "Per-project"
  },
  {
    title: "Machine Learning Prototypes",
    icon: <Layers size={28} className="text-accent2" />,
    summary: "Classification/regression models, churn prediction, POC demos",
    deliverables: ["Classification models", "Regression models", "POC demos"],
    stack: ["Scikit-learn", "TensorFlow", "Keras", "IBM Cloud", "AWS"],
    timeline: "2–4 weeks",
    pricing: "Per-project or milestone-based"
  },
  {
    title: "NLP & GenAI Solutions",
    icon: <Bot size={28} className="text-highlight" />,
    summary: "RAG chatbots, summarization tools, sentiment analysis",
    deliverables: ["RAG chatbots", "Summarization tools", "Sentiment analysis"],
    stack: ["Python", "NLTK", "Hugging Face", "LangChain", "AWS Lambda"],
    timeline: "2–3 weeks",
    pricing: "Per-project"
  },
  {
    title: "Digital Marketing Analytics",
    icon: <TrendingUp size={28} className="text-accent2" />,
    summary: "SEO audits, backlink reports, campaign performance, content strategy dashboards",
    deliverables: ["SEO audits", "Backlink reports", "Campaign performance", "Content dashboards"],
    stack: ["GA", "SEMrush", "Ahrefs", "Excel", "Python"],
    timeline: "1–2 weeks",
    pricing: "Fixed per audit/report"
  },
  {
    title: "End-to-End Marketing Campaigns",
    icon: <Sparkles size={28} className="text-highlight" />,
    summary: "Keyword research, content strategy, SEO optimization, social posts, analytics tracking",
    deliverables: [
      "Keyword research",
      "Content strategy",
      "SEO optimization",
      "Social posts",
      "Analytics tracking"
    ],
    stack: ["WordPress", "Canva", "GA", "Meta Ads Manager"],
    timeline: "Monthly retainer",
    pricing: "Retainer"
  },
  {
    title: "Admin & CMS Setup (21st.dev)",
    icon: <Settings size={28} className="text-accent" />,
    summary: "Owner-only Admin panel, CRUD for Projects/Certifications/Services/Site settings, Sheets/JSON or CMS connector, auth, uploads",
    deliverables: ["Admin panel", "CRUD setup", "Google Sheets/JSON connector", "Auth.js/Clerk", "Uploads"],
    stack: ["Next.js", "21st.dev", "Tailwind", "shadcn/ui", "Auth.js", "Google Sheets API"],
    timeline: "1–2 weeks",
    pricing: "Fixed setup or milestone-based"
  }
];

export const ServicesGrid: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {services.map((svc) => (
      <Card key={svc.title} className="flex flex-col gap-2 glass group">
        <div className="flex items-center gap-3 mb-1">
          {svc.icon}
          <h4 className="font-grotesk text-lg font-bold text-accent group-hover:text-highlight transition-colors">
            {svc.title}
          </h4>
        </div>
        <p className="text-secondary">{svc.summary}</p>
        <div className="flex flex-wrap gap-1 my-1">
          {svc.deliverables.map((d) => (
            <Chip key={d} color="accent2">
              {d}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          {svc.stack.map((t) => (
            <Badge key={t} color="secondary">
              {t}
            </Badge>
          ))}
        </div>
        <div className="flex gap-2 text-xs pt-2">
          <span className="text-accent">{svc.timeline}</span>
          <span className="text-highlight">|</span>
          <span className="text-secondary">{svc.pricing}</span>
        </div>
      </Card>
    ))}
  </div>
);