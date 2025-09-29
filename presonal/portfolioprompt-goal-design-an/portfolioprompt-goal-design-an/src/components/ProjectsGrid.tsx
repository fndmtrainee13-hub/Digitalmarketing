import React, { useState } from 'react'
import { Card } from './ui/Card'
import { Chip } from './ui/Chip'
import { Badge } from './ui/Badge'
import { ArrowRight, BarChart3, Bot, HeartPulse, Layers, ShoppingCart, TrendingUp } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

export interface Project {
  id: string;
  slug: string;
  title: string;
  goal: string;
  role: string;
  tools: string[];
  outcome: string;
  tags: string[];
  link?: string;
  featured?: boolean;
  date?: string;
  coverImg?: string;
}

const demoProjects: Project[] = [
  {
    id: "1",
    slug: "retail-sales-performance-dashboard",
    title: "Retail Sales Performance Dashboard",
    goal: "Identify inconsistencies and underperforming regions via interactive dashboards.",
    role: "Data Analyst",
    tools: ["Python", "Pandas", "Power BI", "SQL"],
    outcome: "-30% inconsistencies; found underperforming regions",
    tags: ["Analytics", "Dashboard", "Retail"],
    coverImg: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=400&h=300&fit=crop"
  },
  {
    id: "2",
    slug: "telecom-customer-churn-prediction",
    title: "Telecom Customer Churn Prediction",
    goal: "Predict customer churn and optimize retention strategy.",
    role: "ML Engineer",
    tools: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Streamlit"],
    outcome: "82% accuracy; 50% faster processing; +40% op efficiency",
    tags: ["ML", "Churn", "Telecom"],
    coverImg: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop"
  },
  {
    id: "3",
    slug: "text-summarization-tool",
    title: "Text Summarization Tool",
    goal: "Create tools to reduce study time by automatic summarization.",
    role: "NLP Developer",
    tools: ["Python", "NLTK", "Pandas"],
    outcome: "~50% study time reduction",
    tags: ["NLP", "Summarization", "GenAI"],
    coverImg: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop"
  },
  {
    id: "4",
    slug: "customer-sentiment-analysis",
    title: "Customer Sentiment Analysis (Social Media)",
    goal: "Analyze sentiment to improve ad targeting.",
    role: "Data Analyst",
    tools: ["Python", "NLP", "NLTK", "Matplotlib", "Power BI"],
    outcome: "+25% ad targeting efficiency",
    tags: ["Analytics", "NLP", "Marketing"],
    coverImg: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=400&h=300&fit=crop"
  },
  {
    id: "5",
    slug: "marketing-campaign-performance-analysis",
    title: "Marketing Campaign Performance Analysis",
    goal: "Assess campaign efficiency and content strategy.",
    role: "Marketing Analyst",
    tools: ["GA", "Power BI", "Excel", "Python"],
    outcome: "+20% campaign efficiency",
    tags: ["Analytics", "Marketing"],
    coverImg: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=300&fit=crop"
  },
  {
    id: "6",
    slug: "ecommerce-product-recommendation",
    title: "E-commerce Product Recommendation",
    goal: "Boost upsell using product recommender.",
    role: "ML Engineer",
    tools: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    outcome: "+15% upsell in tests",
    tags: ["ML", "Recommender", "E-commerce"],
    coverImg: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=400&h=300&fit=crop"
  },
  {
    id: "7",
    slug: "healthcare-patient-data-analysis",
    title: "Healthcare Patient Data Analysis",
    goal: "Develop predictive analytics for patient outcomes.",
    role: "Data Analyst",
    tools: ["Python", "SQL", "Power BI", "Scikit-learn"],
    outcome: "78% accuracy",
    tags: ["Analytics", "Healthcare"],
    coverImg: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=300&fit=crop"
  }
];

const categoryIcons: Record<string, React.ReactNode> = {
  Analytics: <BarChart3 className="text-accent" size={20} />,
  ML: <Layers className="text-accent2" size={20} />,
  NLP: <Bot className="text-highlight" size={20} />,
  Healthcare: <HeartPulse className="text-highlight" size={20} />,
  Marketing: <TrendingUp className="text-accent2" size={20} />,
  Recommender: <ShoppingCart className="text-accent" size={20} />,
  Dashboard: <BarChart3 className="text-accent" size={20} />
};

const allTags = Array.from(
  new Set(demoProjects.flatMap((p) => p.tags))
);

export const ProjectsGrid: React.FC = () => {
  const [filter, setFilter] = useState<string>("All");
  const [search, setSearch] = useState<string>("");

  const filteredProjects = demoProjects.filter((p) => {
    const matchesTag = filter === "All" || p.tags.includes(filter);
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.goal.toLowerCase().includes(search.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-4">
        <Chip
          color={filter === "All" ? "accent" : "secondary"}
          className="cursor-pointer"
          onClick={() => setFilter("All")}
        >
          All
        </Chip>
        {allTags.map((tag) => (
          <Chip
            key={tag}
            color={filter === tag ? "accent" : "secondary"}
            className="cursor-pointer"
            onClick={() => setFilter(tag)}
          >
            {tag}
          </Chip>
        ))}
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="ml-auto w-48 px-3 py-1.5 rounded-xl bg-surface2 border border-surface2 text-secondary text-sm outline-none focus:border-accent transition-all"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mt-2">
        <AnimatePresence>
          {filteredProjects.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.33 }}
            >
              <Card className="flex flex-col gap-3 glass h-full group transition-all relative">
                {p.coverImg && (
                  <img
                    src={p.coverImg}
                    alt={p.title}
                    className="w-full h-40 object-cover rounded-xl mb-2 border border-surface2"
                    loading="lazy"
                    onError={e => (e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='160' viewBox='0 0 400 160'%3E%3Crect width='400' height='160' fill='%23333'/%3E%3Ctext x='200' y='85' font-family='Arial' font-size='18' fill='white' text-anchor='middle' dy='5'%3EProject%3C/text%3E%3C/svg%3E")}
                  />
                )}
                <div className="flex items-center gap-2">
                  {p.tags
                    .filter((t) => categoryIcons[t])
                    .map((t) => (
                      <span key={t}>{categoryIcons[t]}</span>
                    ))}
                  <h4 className="font-grotesk font-bold text-xl text-accent group-hover:text-highlight transition-colors">
                    {p.title}
                  </h4>
                </div>
                <div className="text-secondary">{p.goal}</div>
                <div className="flex flex-wrap gap-1">
                  {p.tags.map((tag) => (
                    <Badge key={tag} color="accent2">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="text-sm text-highlight font-medium">
                  {p.outcome}
                </div>
                <a
                  href={p.link || "#"}
                  className="mt-auto inline-flex items-center gap-2 text-accent2 font-semibold hover:underline"
                  tabIndex={0}
                >
                  View Case <ArrowRight size={18} />
                </a>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {filteredProjects.length === 0 && (
        <div className="text-center text-secondary mt-10 text-lg">
          No projects found for selected filter/search.
        </div>
      )}
    </div>
  );
};