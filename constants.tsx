
import React from 'react';
import { 
  Search, 
  Settings, 
  BarChart3, 
  Globe, 
  Link as LinkIcon, 
  Zap, 
  Terminal, 
  PenTool 
} from 'lucide-react';
import { Education, WorkExperience, Skill, Service } from './types';

export const SEO_KEYWORDS = [
  "SEO Services in Pakistan",
  "Professional SEO Expert",
  "Search Engine Optimization Specialist",
  "Technical SEO",
  "On-Page SEO",
  "Off-Page SEO",
  "SEO Consultant & Trainer"
];

export const SERVICES: Service[] = [
  {
    title: "Technical SEO Audit",
    description: "Deep technical analysis of your website's architecture, indexing, and core web vitals to ensure search engine crawlability.",
    icon: <Terminal className="w-6 h-6 text-blue-400" />
  },
  {
    title: "On-Page Optimization",
    description: "Strategic content structuring, meta-tag optimization, and semantic SEO implementation to rank for high-value keywords.",
    icon: <Search className="w-6 h-6 text-indigo-400" />
  },
  {
    title: "Authority Link Building",
    description: "Ethical off-page strategies focusing on high-DA backlink acquisition to boost domain authority and trust signals.",
    icon: <LinkIcon className="w-6 h-6 text-purple-400" />
  },
  {
    title: "Keyword Intelligence",
    description: "Advanced competitor analysis and search intent mapping to identify high-ROI keywords for your business growth.",
    icon: <BarChart3 className="w-6 h-6 text-emerald-400" />
  },
  {
    title: "WordPress SEO",
    description: "Custom SEO configurations for WordPress websites using rank math, schema pro, and advanced performance plugins.",
    icon: <Settings className="w-6 h-6 text-orange-400" />
  },
  {
    title: "SEO Strategy & Consulting",
    description: "Holistic digital marketing roadmaps designed to turn organic search traffic into high-converting customers.",
    icon: <Globe className="w-6 h-6 text-pink-400" />
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "Bachelor of Engineering (Electrical & Electronics)",
    institution: "Hamdard University Karachi",
    year: "2013 - 2017",
    description: "Developed strong analytical and technical problem-solving skills which later pivoted into high-level Technical SEO."
  },
  {
    degree: "Intermediate (Pre-Engineering)",
    institution: "Govt. Degree College Ghotki",
    year: "2011 - 2013",
    description: "Focus on physics and mathematics, laying the foundation for logical data analysis."
  },
  {
    degree: "Matriculation (Science)",
    institution: "S.S.P High School Ghotki",
    year: "2009 - 2011",
    description: "Academic excellence in science and computer applications."
  }
];

export const WORK_HISTORY: WorkExperience[] = [
  {
    role: "Digital Marketing Trainer",
    company: "Punjab Information Technology Board (PITP-II)",
    period: "2023 - Present",
    highlights: [
      "Mentored 500+ students on modern Search Engine Optimization techniques.",
      "Developed curriculum for Advanced Keyword Research and Technical SEO Audits.",
      "Achieved 95% student success rate in practical SEO project implementations."
    ]
  },
  {
    role: "SEO Specialist (Consultant)",
    company: "Self-Employed",
    period: "2021 - Present",
    highlights: [
      "Increased organic traffic by 300% for various international clients.",
      "Conducted 100+ comprehensive Technical SEO Audits using Screaming Frog and Ahrefs.",
      "Specialized in Recovering websites from Google Core Update penalties."
    ]
  },
  {
    role: "SEO Specialist",
    company: "Gexton",
    period: "2019 - 2021",
    highlights: [
      "Managed On-page and Off-page SEO for high-traffic e-commerce platforms.",
      "Collaborated with developers to improve LCP and CLS scores for Core Web Vitals.",
      "Ranked 50+ keywords on the first page of Google within 6 months."
    ]
  },
  {
    role: "Instrument Engineer",
    company: "Engro Polymer & Chemicals",
    period: "2017 - 2019",
    highlights: [
      "Managed precision instrumentation and control systems.",
      "Honed the 'Engineering Mindset' that now powers data-driven SEO strategies."
    ]
  }
];

export const SKILLS: Skill[] = [
  { name: "Technical SEO Audits", level: 95, category: 'Technical' },
  { name: "Keyword Research", level: 90, category: 'Strategy' },
  { name: "On-Page Optimization", level: 92, category: 'Content' },
  { name: "Backlink Strategy", level: 85, category: 'Strategy' },
  { name: "WordPress SEO", level: 88, category: 'Technical' },
  { name: "Google Search Console", level: 95, category: 'Technical' },
  { name: "Ahrefs & SEMrush", level: 90, category: 'Strategy' },
  { name: "Content Strategy", level: 82, category: 'Content' }
];
