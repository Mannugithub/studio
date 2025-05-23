
import React, { type ReactNode } from 'react';
import { Briefcase, Code2, Database, GraduationCap, Palette, Brain, Settings, TreePine } from 'lucide-react';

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
  bio: "Passionate and innovative Geospatial Specialist with a strong interest in leveraging AI to develop impactful solutions. Skilled in spatial analysis, remote sensing, and GIS technologies, with experience applying AI to geospatial data. Adept at problem-solving and collaborating in fast-paced environments. Driven by a mission to create intelligent, data-driven solutions that enhance decision-making and improve user experiences.",
  email: "yadavsd480@gmail.com",
  phone: "+91-8770485862",
  linkedin: "linkedin.com/in/maneesh-yadav-55a46034", // Full URL for easier linking
  github: "https://github.com/Mannugithub", // Full URL
  profileImage: "https://media.licdn.com/dms/image/v2/C5603AQFjoPkTy0Lnvg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1593618875069?e=1753315200&v=beta&t=9z3be9Qf2ChDoMSOI6xqcKC3tSaC0k3_fgoH3mdCBxA",
  aboutImage: "https://images.unsplash.com/photo-1528158830489-3ba27c0c9325?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNXx8U0FSJTIwcmVtb3RlJTIwc2Vuc2luZyUyMHdpdGglMjBoaW1hbGF5YW4lMjB8ZW58MHx8fHwxNzQ4MDE5ODIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
};

export const experiences: ExperienceItem[] = [
  {
    id: 'exp1',
    role: 'Project Associate - Geospatial Expert',
    company: 'ICAR-Central Agroforestry Research Institute',
    period: 'Mar 2022 - Present',
    description: [
      'Senior Research Fellow in Indian Council of Agriculture Research(ICAR)-Indian Institute of Soil and Water Conservation(IISWC) from 29 Aug 2015 to 22 March 2017 PROJECT:- Climate Change Study on Narmada Basin Using ArcGIS, ArcSWAT,Erdas Imagine, etc.',
      'Project Fellow in Haryana Space Application Center for study of waterlogging and flash flood zone of Gurugram, Haryana . (from Mar 2017 to Sep 2017).',
      'Senior Research Fellow in Indian Council of Agriculture Research (ICAR)- Central Agroforestry(IISWC) from 29 Aug 2015 to 22 March 2017 Assessment of agroforestry for using OBIA based feature extraction under NICRA Project.',
      'GIS Consultant in World Agroforestry Center from Aug-2020 to Feb 2022 Assessment of agroforestry for using Machine Learning and Geospatial approach',
      'Project Associate (NMSHE project) in ICAR- Central Agroforestry Research Institute (CAFRI) from Mar 2022 to Present.'
      ],
    logo: React.createElement(Briefcase, { className: "h-8 w-8 text-primary" })
  },
  {
    id: 'exp2',
    role: 'GIS Consultant',
    company: 'CIFOR-ICRAF (World Agroforestry Center)',
    period: 'Jun 2020 - Feb 2022',
    description: [
      'Contributed to the full lifecycle development of a SaaS platform using Angular, Python (Django), and PostgreSQL.',
      'Collaborated with cross-functional teams (product, QA, design) to deliver high-quality software products on schedule.',
      'Participated actively in code reviews, sprint planning, and agile development processes, ensuring code quality and maintainability.',
      'Implemented RESTful APIs and optimized database queries, resulting in a 25% reduction in API response times.'
    ],
    logo: React.createElement(Briefcase, { className: "h-8 w-8 text-primary" })
  },
  {
    id: 'exp3',
    role: 'Senior Research Fellow',
    company: 'ICAR-Central Agroforestry Research Institute',
    period: 'Sep 2017 - Sep 2019',
    description: [
      'Contributed to the full lifecycle development of a SaaS platform using Angular, Python (Django), and PostgreSQL.',
      'Collaborated with cross-functional teams (product, QA, design) to deliver high-quality software products on schedule.',
      'Participated actively in code reviews, sprint planning, and agile development processes, ensuring code quality and maintainability.',
      'Implemented RESTful APIs and optimized database queries, resulting in a 25% reduction in API response times.'
    ],
    logo: React.createElement(Briefcase, { className: "h-8 w-8 text-primary" })
  },
  {
    id: 'exp4',
    role: 'Project Fellow',
    company: 'Haryana Space Application Center (HARSAC), Gurugram',
    period: 'Mar 2017 - Sep 2017',
    description: [
      'Contributed to the full lifecycle development of a SaaS platform using Angular, Python (Django), and PostgreSQL.',
      'Collaborated with cross-functional teams (product, QA, design) to deliver high-quality software products on schedule.',
      'Participated actively in code reviews, sprint planning, and agile development processes, ensuring code quality and maintainability.',
      'Implemented RESTful APIs and optimized database queries, resulting in a 25% reduction in API response times.'
    ],
    logo: React.createElement(Briefcase, { className: "h-8 w-8 text-primary" })
  },
  {
    id: 'exp5',
    role: 'Senior Research Fellow',
    company: 'ICAR-Indian Institute of Soil & Water ConservationCentral Agroforestry Research Institute',
    period: 'Aug 2015 - Mar 2017',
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
    institution: 'Jiwaji University',
    degree: 'M.Sc. in Remote Sensing & GIS',
    period: '2012 - 2014', 
    description: 'Specialized in Geospatial Data Analysis. Thesis on "Analyis of Watershed and Change detection for Sindh River.'
  },
  {
    id: 'edu2',
    institution: 'RGPV Bhopal',
    degree: 'B. Engg. in Computer Science & Engineering (CSE)',
    period: '2006 - 2010',
    description: 'Just Enjoying and Lot of Backlogs'
  },
];

export const skills: SkillItem[] = [
  { id: 'skill1', name: 'ArcGIS Desktop/Arcgis Pro', icon: React.createElement(Code2, { className: "h-8 w-8 text-primary" }), level: 95 },
  { id: 'skill2', name: 'QGIS', icon: React.createElement(Code2, { className: "h-8 w-8 text-primary" }), level: 95 },
  { id: 'skill3', name: 'Erdas Imagine', icon: React.createElement(Code2, { className: "h-8 w-8 text-primary" }), level: 90 },
  { id: 'skill4', name: 'Python (Pandas/Geopandas, Rasterio, Shapely)', icon: React.createElement(Code2, { className: "h-8 w-8 text-primary" }), level: 80 },
  { id: 'skill5', name: 'SQL & NoSQL (PostgreSQL, MongoDB)', icon: React.createElement(Database, { className: "h-8 w-8 text-primary" }), level: 70 },
  { id: 'skill6', name: 'Google Earth Engine (TensorFlow, PyTorch)', icon: React.createElement(Brain, { className: "h-8 w-8 text-primary" }), level: 90 },
  { id: 'skill7', name: 'PostGIS, Geoserver', icon: React.createElement(Palette, { className: "h-8 w-8 text-primary" }), level: 70 },
  { id: 'skill8', name: 'Openlayers, Geoserver', icon: React.createElement(Settings, { className: "h-8 w-8 text-primary" }), level: 70 },
];

export const projects: ProjectItem[] = [
  {
    id: 'proj1',
    title: 'Multi-Fusion Remote Sensing data based Tree Outside Forest , Agroforestry and Tree Species Mapping using ML/DL',
    description: 'Leveraged Google Earth Engine to process and analyze multispectral remote sensing imagery for environmental monitoring. Developed scripts for time-series analysis, land cover classification, and vegetation index calculation. Demonstrated proficiency in GEE Python API and JavaScript for custom algorithm development.',
    imageUrl: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxHb29nbGUlMjBlYXJ0aCUyMGVuZ2luZSUyMGNvZGV8ZW58MHx8fHwxNzQ4MDE5OTExfDA&ixlib=rb-4.1.0&q=80&w=1080',
    dataAiHint: 'satellite GEE',
    tags: ['Remote Sensing', 'Google Earth Engine', 'Python API', 'JavaScript', 'Geospatial AI'],
    liveLink: '#',
    repoLink: '#',
  },
  {
    id: 'proj2',
    title: 'WEBGIS Portal Development for Assam Agroforestry Assessment (In Developing Phase)',
    description: 'Developing a WebGIS platform for Assam Agroforestry Assessment is a crucial step toward sustainable land management and environmental conservation. This platform aims to integrate geospatial technology with agroforestry data, enabling stakeholders to make informed decisions about land use, biodiversity conservation, and rural development.',
    imageUrl: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxNYXAlMjBQb3J0YWx8ZW58MHx8fHwxNzQ4MDIxMjIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    dataAiHint: 'map portal',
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





