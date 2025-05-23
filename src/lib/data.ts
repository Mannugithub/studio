import React, { type ReactNode } from 'react';
import { Briefcase, Code2, Database, GraduationCap, Palette, Brain, Settings } from 'lucide-react';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  logo?: ReactNode; 
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  description?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  icon: ReactNode;
  level?: number; 
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  liveLink?: string;
  repoLink?: string;
  dataAiHint?: string;
}

export const userProfile = {
  name: "Maneesh Yadav",
  title: "Geospatial Developer & AI Enthusiast",
  bio: "Passionate and innovative Full Stack Developer with a keen interest in leveraging AI to build impactful solutions. Proven ability to design, develop, and deploy web applications using modern technologies. Adept at problem-solving and collaborating in fast-paced environments. I'm driven by creating software that not only functions flawlessly but also provides a delightful user experience.",
  email: "alex.johnson@example.com",
  phone: "+1 (555) 123-4567",
  linkedin: "https://www.linkedin.com/in/alexjohnson", // Full URL for easier linking
  github: "https://github.com/alexjohnson", // Full URL
  profileImage: "https://images.unsplash.com/photo-1516614379323-3fc1b4061247?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxOHx8Z2VuZXJhdGUlMjB0cmVlJTIwd2l0aCUyMHNpbmdsZSUyMGxlYXZlc3xlbnwwfHx8fDE3NDc5OTgyMTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  aboutImage: "https://placehold.co/400x500.png",
};

export const experiences: ExperienceItem[] = [
  {
    id: 'exp1',
    role: 'Senior Software Engineer',
    company: 'Tech Solutions Inc.',
    period: 'Jan 2021 - Present',
    description: [
      'Led a team of 5 developers in designing and implementing scalable web applications using Agile methodologies.',
      'Developed new features using React, Node.js, and TypeScript, improving user engagement by 20% and system performance by 15%.',
      'Integrated third-party APIs and machine learning models for personalized user experiences and predictive analytics.',
      'Mentored junior developers, fostering a culture of continuous learning and growth within the team.'
    ],
    logo: React.createElement(Briefcase, { className: "h-8 w-8 text-primary" })
  },
  {
    id: 'exp2',
    role: 'Software Developer',
    company: 'Innovatech Ltd.',
    period: 'Jun 2018 - Dec 2020',
    description: [
      'Contributed to the full lifecycle development of a SaaS platform using Angular, Python (Django), and PostgreSQL.',
      'Collaborated with cross-functional teams (product, QA, design) to deliver high-quality software products on schedule.',
      'Participated actively in code reviews, sprint planning, and agile development processes, ensuring code quality and maintainability.',
      'Implemented RESTful APIs and optimized database queries, resulting in a 25% reduction in API response times.'
    ],
    logo: React.createElement(Briefcase, { className: "h-8 w-8 text-primary" })
  },
];

export const educations: EducationItem[] = [
  {
    id: 'edu1',
    institution: 'State University',
    degree: 'M.S. in Computer Science',
    period: '2016 - 2018',
    description: 'Specialized in Machine Learning and Software Engineering. Thesis on "Natural Language Processing for Automated Code Generation", achieving a novel accuracy benchmark.'
  },
  {
    id: 'edu2',
    institution: 'City College',
    degree: 'B.S. in Information Technology',
    period: '2012 - 2016',
    description: 'Graduated with Magna Cum Laude honors. President of the University Coding Club and lead organizer for the annual hackathon.'
  },
];

export const skills: SkillItem[] = [
  { id: 'skill1', name: 'JavaScript (ES6+)', icon: React.createElement(Code2, { className: "h-8 w-8 text-primary" }), level: 95 },
  { id: 'skill2', name: 'React & Next.js', icon: React.createElement(Code2, { className: "h-8 w-8 text-primary" }), level: 90 },
  { id: 'skill3', name: 'Node.js & Express', icon: React.createElement(Code2, { className: "h-8 w-8 text-primary" }), level: 85 },
  { id: 'skill4', name: 'Python (Django/Flask)', icon: React.createElement(Code2, { className: "h-8 w-8 text-primary" }), level: 80 },
  { id: 'skill5', name: 'SQL & NoSQL (PostgreSQL, MongoDB)', icon: React.createElement(Database, { className: "h-8 w-8 text-primary" }), level: 85 },
  { id: 'skill6', name: 'AI/ML (TensorFlow, PyTorch)', icon: React.createElement(Brain, { className: "h-8 w-8 text-primary" }), level: 75 },
  { id: 'skill7', name: 'UI/UX Principles', icon: React.createElement(Palette, { className: "h-8 w-8 text-primary" }), level: 70 },
  { id: 'skill8', name: 'DevOps (Docker, K8s, CI/CD)', icon: React.createElement(Settings, { className: "h-8 w-8 text-primary" }), level: 70 },
];

export const projects: ProjectItem[] = [
  {
    id: 'proj1',
    title: 'AI-Powered E-commerce Platform',
    description: 'A full-stack e-commerce solution with AI-driven product recommendations, personalized shopping experiences, and dynamic pricing models.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'ecommerce technology',
    tags: ['React', 'Node.js', 'AI/ML', 'MongoDB', 'Stripe API'],
    liveLink: '#',
    repoLink: '#',
  },
  {
    id: 'proj2',
    title: 'Real-time Collaborative Editor',
    description: 'A web-based collaborative text editor similar to Google Docs, built with WebSockets, CRDTs for conflict resolution, and a microservices architecture.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'collaboration software',
    tags: ['Angular', 'Python', 'WebSockets', 'Redis', 'CRDT'],
    liveLink: '#',
    repoLink: '#',
  },
  {
    id: 'proj3',
    title: 'Portfolio Analyzer Bot',
    description: 'A Telegram bot that analyzes stock portfolios, provides real-time market insights using financial APIs, and offers predictive trend analysis using basic ML models.',
    imageUrl: 'https://placehold.co/600x400.png',
    dataAiHint: 'finance bot chart',
    tags: ['Python', 'Telegram API', 'Pandas', 'Scikit-learn', 'Financial APIs'],
    repoLink: '#',
  },
];
