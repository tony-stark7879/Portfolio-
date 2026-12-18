import type { LucideIcon } from 'lucide-react';
import {
  Award,
  Bot,
  CodeXml,
  Cpu,
  Database,
  FlaskConical,
  Globe,
  Medal,
  Network,
  ScanSearch,
  Server,
  ServerCog,
  Sparkles,
  Trophy,
  Wrench,
  Workflow,
} from 'lucide-react';
import type { SimpleIcon } from 'simple-icons';
import {
  siBootstrap,
  siCelery,
  siCss,
  siDjango,
  siFastapi,
  siFlask,
  siGit,
  siGithub,
  siHtml5,
  siJsonwebtokens,
  siLangchain,
  siLanggraph,
  siLinux,
  siMysql,
  siPydantic,
  siPython,
  siRobotframework,
  siSqlalchemy,
  siSqlite,
} from 'simple-icons';

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

/** A technology icon: either a brand logo from Simple Icons or a Lucide fallback. */
export type TechIconSource = SimpleIcon | LucideIcon;

export interface Skill {
  name: string;
  icon: TechIconSource;
  /** Optional colour override (brand colours that are too dark for the dark theme). */
  color?: string;
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: Skill[];
  /** Grid span on large screens. */
  wide?: boolean;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  points: string[];
  tags: string[];
}

export interface Project {
  title: string;
  label: string;
  description: string;
  contributions?: string[];
  technologies: string[];
  note?: string;
  visual: 'terminal' | 'parking';
}

export interface Achievement {
  title: string;
  badge: string;
  organization: string;
  description: string;
  icon: LucideIcon;
}

/* ------------------------------------------------------------------ */
/* Profile                                                            */
/* ------------------------------------------------------------------ */

export const profile = {
  name: 'Ashish Parmar',
  firstName: 'Ashish',
  lastName: 'Parmar',
  headline: 'Python Backend Developer & Automation Engineer',
  currentRole: 'Development Engineer',
  currentCompany: 'Calsoft',
  rotatingTitles: [
    'Building Scalable Backend APIs',
    'Python Automation Engineer',
    'REST API Development',
    'Supercomputing Platform Automation',
  ],
  intro:
    'Python Developer experienced in backend development, REST API integration, and automation testing. Worked on enterprise supercomputing (HPC) platforms, developing API integrations and automation solutions for hardware management and firmware validation.',
  /** Replace this file to change the hero photo. A placeholder is shown if it fails to load. */
  photo: '/images/profile.jpg',
  resume: '/resume.pdf',
  resumeFileName: 'Ashish_Parmar_Resume.pdf',
  location: 'Indore, Madhya Pradesh',
  phone: '7879069817',
  email: 'ashishparmar9817@gmail.com',
  github: 'https://github.com/AshishP-armar',
  githubHandle: 'AshishP-armar',
  linkedin: 'https://www.linkedin.com/in/ashish-parmar-20b5a42bb/',
  linkedinHandle: 'ashish-parmar',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof navLinks)[number]['id'];

/* ------------------------------------------------------------------ */
/* About                                                              */
/* ------------------------------------------------------------------ */

export const about = {
  paragraphs: [
    "I'm a Python developer who enjoys building reliable backend systems. As a Development Engineer at Calsoft, I design and build RESTful APIs with FastAPI that connect backend services to the management dashboard of an enterprise supercomputing (HPC) platform.",
    'Much of my work sits where software meets hardware: firmware management, power operations, and hardware information retrieval through Redfish APIs, along with Python and Robot Framework automation for health checks, sensor monitoring, firmware inventory, and telemetry validation.',
    "Before Calsoft, I worked on OAuth 2.0 authentication, Django and Flask backends, Celery workflows, messaging automation, and web scraping. I'm focused on growing as a backend engineer and building scalable, well-tested applications.",
  ],
  highlights: [
    {
      icon: ServerCog,
      title: 'Python Backend Development',
      text: 'Clean, maintainable services in Python with FastAPI, Flask, and Django.',
    },
    {
      icon: Network,
      title: 'FastAPI & REST APIs',
      text: 'API endpoints with request validation using Pydantic, plus JWT and OAuth 2.0 auth.',
    },
    {
      icon: Cpu,
      title: 'Enterprise HPC Platforms',
      text: 'Backend integrations for an enterprise supercomputing management dashboard.',
    },
    {
      icon: Workflow,
      title: 'Hardware & Firmware Automation',
      text: 'Hardware monitoring and firmware validation with Python, Robot Framework, and Redfish.',
    },
  ] satisfies { icon: LucideIcon; title: string; text: string }[],
  facts: [
    { label: 'Current role', value: 'Development Engineer, Calsoft' },
    { label: 'Based in', value: 'Indore, India' },
    { label: 'Education', value: 'B.Tech, Computer Science' },
    { label: 'Core stack', value: 'Python · FastAPI · Robot Framework' },
  ],
};

/* ------------------------------------------------------------------ */
/* Skills                                                             */
/* ------------------------------------------------------------------ */

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: CodeXml,
    skills: [{ name: 'Python', icon: siPython, color: '#4B8BBE' }],
  },
  {
    title: 'Backend Development',
    icon: Server,
    wide: true,
    skills: [
      { name: 'FastAPI', icon: siFastapi },
      { name: 'Flask', icon: siFlask },
      { name: 'Django', icon: siDjango, color: '#44B78B' },
      { name: 'REST APIs', icon: Network, color: '#22D3EE' },
      { name: 'Django-Celery', icon: siCelery, color: '#A9CC54' },
      { name: 'Pydantic', icon: siPydantic },
      { name: 'JWT', icon: siJsonwebtokens, color: '#FB5B9A' },
    ],
  },
  {
    title: 'Database & ORM',
    icon: Database,
    skills: [
      { name: 'MySQL', icon: siMysql, color: '#5D9BD3' },
      { name: 'SQLite', icon: siSqlite, color: '#44A8E0' },
      { name: 'SQLAlchemy', icon: siSqlalchemy, color: '#E5533D' },
    ],
  },
  {
    title: 'Automation & Testing',
    icon: FlaskConical,
    skills: [
      { name: 'Python Automation', icon: Bot, color: '#60A5FA' },
      { name: 'Robot Framework', icon: siRobotframework },
      { name: 'Redfish APIs', icon: Server, color: '#22D3EE' },
    ],
  },
  {
    title: 'Web Technologies',
    icon: Globe,
    skills: [
      { name: 'HTML', icon: siHtml5 },
      { name: 'CSS', icon: siCss, color: '#8A63D2' },
      { name: 'Bootstrap', icon: siBootstrap, color: '#9B6CF2' },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    skills: [
      { name: 'Git', icon: siGit },
      { name: 'GitHub', icon: siGithub },
      { name: 'Linux', icon: siLinux },
      { name: 'Visual Studio Code', icon: CodeXml, color: '#3B9EFF' },
    ],
  },
  {
    title: 'AI & Secondary Skills',
    icon: Sparkles,
    wide: true,
    skills: [
      { name: 'LangChain', icon: siLangchain },
      { name: 'LangGraph', icon: siLanggraph },
      { name: 'OpenAI APIs', icon: Sparkles, color: '#E2E8F0' },
      { name: 'FAISS', icon: ScanSearch, color: '#22D3EE' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Experience                                                         */
/* ------------------------------------------------------------------ */

export const experiences: Experience[] = [
  {
    company: 'Calsoft Private Limited',
    role: 'Development Engineer',
    period: 'February 2025 – Present',
    location: 'Indore, India',
    current: true,
    points: [
      'Developed RESTful APIs using Python and FastAPI to integrate backend services with an enterprise HPC management dashboard.',
      'Implemented API endpoints for firmware management, power operations, and hardware information retrieval.',
      'Integrated Redfish APIs to retrieve system and hardware information.',
      'Contributed to Python automation frameworks for firmware updates and validation across multiple hardware controller platforms.',
      'Automated hardware health checks, sensor monitoring, firmware inventory, and telemetry validation using Python and Robot Framework.',
    ],
    tags: ['Python', 'FastAPI', 'REST APIs', 'Redfish', 'Robot Framework', 'Linux'],
  },
  {
    company: 'Steves AI Labs',
    role: 'Python Developer Intern',
    period: 'December 2024 – January 2025',
    location: 'Indore, India',
    points: [
      'Implemented authentication and OAuth 2.0 integration with LinkedIn using Flask.',
      'Integrated LinkedIn APIs to retrieve user profile information and manage authentication tokens.',
    ],
    tags: ['Python', 'Flask', 'OAuth 2.0', 'LinkedIn API'],
  },
  {
    company: 'Techritzy Pvt. Ltd',
    role: 'Python Developer Intern',
    period: 'June 2024 – October 2024',
    location: 'Indore, India',
    points: [
      'Worked with Django, Flask, and Django-Celery to develop backend solutions and automate workflows.',
      'Developed Slack and Telegram messaging automation using Python.',
      'Implemented web scraping scripts to extract data from financial and news platforms.',
    ],
    tags: ['Django', 'Flask', 'Django-Celery', 'Web Scraping', 'Slack', 'Telegram'],
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                           */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    title: 'Enterprise HPC – Supercomputing Platform Management',
    label: 'Professional · Enterprise',
    description:
      'Contributed to an enterprise supercomputing management platform for large-scale HPC systems, supporting hardware monitoring and system management through a dashboard.',
    contributions: [
      'Supported API-driven interactions for system operations.',
      'Worked on hardware monitoring and firmware management.',
      'Developed backend integrations and automation solutions.',
    ],
    technologies: ['Python', 'FastAPI', 'REST APIs', 'Redfish', 'Robot Framework', 'Linux'],
    note: 'Enterprise project. Source code is confidential.',
    visual: 'terminal',
  },
  {
    title: 'Park Easy',
    label: 'Web Application',
    description:
      'Developed a web application to simplify parking reservations in malls, movie theaters, and public places, providing users with an easy way to find and reserve parking spaces.',
    technologies: ['HTML', 'CSS', 'Python', 'Flask', 'MySQL', 'Bootstrap'],
    visual: 'parking',
  },
];

/* ------------------------------------------------------------------ */
/* Achievements                                                       */
/* ------------------------------------------------------------------ */

export const achievements: Achievement[] = [
  {
    title: 'Calsoft GenAI Hackathon 2026',
    badge: 'Runner-Up',
    organization: 'TalentBridge',
    description:
      'Contributed to TalentBridge, an AI-powered talent management platform. Developed backend REST APIs using FastAPI and worked on resume parsing and candidate matching.',
    icon: Trophy,
  },
  {
    title: 'Spot Award',
    badge: 'Calsoft Private Limited',
    organization: 'Recognition',
    description:
      'Recognized for quickly adapting to an enterprise HPC project, completing assigned story points on time, and delivering quality work while contributing to the team.',
    icon: Award,
  },
  {
    title: 'Indian Army MCMM Jabalpur',
    badge: 'Invited Guest',
    organization: 'Independence Day 2025',
    description:
      'Contributed to a ticket booking system by developing FastAPI endpoints with request validation. Invited to attend the two-day Independence Day celebration at MCMM Jabalpur in August 2025.',
    icon: Medal,
  },
];

/* ------------------------------------------------------------------ */
/* Education                                                          */
/* ------------------------------------------------------------------ */

export const education = {
  institution: 'Swami Vivekanand College of Engineering',
  degree: 'Bachelor of Technology',
  field: 'Computer Science and Engineering',
  period: 'October 2021 – July 2025',
  location: 'Indore, Madhya Pradesh',
};
