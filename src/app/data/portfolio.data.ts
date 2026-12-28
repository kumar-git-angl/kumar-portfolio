import { ExperienceItem, Metric, ProjectItem, SkillGroup } from '../models/portfolio.model';

export const PROFILE_DATA = {
  name: 'Kumar Sunny',
  initials: 'KS',
  avatarUrl: '', // e.g. '/assets/avatar.jpg' or leave empty for automatic monogram fallback
  title: 'Software Developer',
  location: 'Hyderabad, Telangana, 500032',
  email: 'kumarsunnyd01@gmail.com',
  phone: '+91 9113209966',
  portfolio: 'https://kumar-portfolio-liard.vercel.app', // Replace with your LinkedIn URL
  github: 'https://github.com/kumar-git-angl/kumar-portfolio', // Replace with your GitHub URL
  availability: 'Available for Frontend & UI Engineering Roles • Hyderabad / Remote',
  summary:
    'Software Developer with 5+ years of experience building modern, accessible, and high-performance client-side applications. Specialized in translating complex Figma designs into scalable web interfaces using Angular (v7–v22), RxJS, NgRx, and JavaScript while optimizing Core Web Vitals.',
  education: {
    degree: 'Bachelor of Engineering (B.E.)',
    field: 'Information Science and Engineering',
    institution: 'SSIT Tumkur',
  },
  certification: {
    title: 'Agentic AI Masterclass',
    details: 'RAG, MCP & AI Agents (Gemini, OpenAI)',
  },
};

export const METRICS_DATA: Metric[] = [
  { value: '5+ Years', label: 'Enterprise Frontend Experience' },
  { value: '65% → 88%', label: 'Unit Test Coverage Boost (Jasmine)' },
  { value: '-20%', label: 'Application Bundle Size Reduction' },
  { value: '+25%', label: 'Lighthouse & Core Web Vitals Score' },
];

export const SKILLS_DATA: SkillGroup[] = [
  {
    category: 'Frontend Frameworks & State',
    items: [
      { name: 'Angular (v7–v22)', highlight: true },
      { name: 'RxJS', highlight: true },
      { name: 'NgRx', highlight: true },
      { name: 'Next.js', highlight: true },
      { name: 'GraphQL' },
      { name: 'Angular Material' },
      { name: 'Redux' },
    ],
  },
  {
    category: 'Languages & Styling',
    items: [
      { name: 'TypeScript', highlight: true },
      { name: 'JavaScript (ES6+)', highlight: true },
      { name: 'HTML5' },
      { name: 'CSS3 / SCSS' },
      { name: 'Tailwind CSS' },
      { name: 'Bootstrap' },
      { name: 'Node.js' },
    ],
  },
  {
    category: 'Core Engineering & Accessibility',
    items: [
      { name: 'Core Web Vitals (LCP/CLS)' },
      { name: 'WCAG & ARIA Accessibility' },
      { name: 'Component Architecture' },
      { name: 'UI/UX Implementation' },
      { name: 'Responsive Design' },
      { name: 'Form Validation' },
      { name: 'Performance Optimization' },
    ],
  },
  {
    category: 'Testing, DevOps & Databases',
    items: [
      { name: 'Jasmine Framework' },
      { name: 'Unit Testing' },
      { name: 'CI/CD Pipelines' },
      { name: 'Docker' },
      { name: 'Vercel' },
      { name: 'PostgreSQL (Neon)' },
      { name: 'MongoDB' },
    ],
  },
  {
    category: 'Tools and Ecosystem',
    items: [
      { name: 'Visual Studio Code' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'JIRA' },
      { name: 'Angular CLI' },
      { name: 'pgAdmin 4' },
      { name: 'Apollo Server' },
      { name: 'AWS' },
      { name: 'RedHat OpenShift' },
      { name: 'GitHub Copilot' },
      { name: 'Antigravity' },
    ],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: 'Software Developer',
    company: 'CGI',
    location: 'Hyderabad, Telangana',
    period: '03/2024 – Present',
    project: 'KTLO (PNC Bank – Financial Services Application)',
    achievements: [
      'Engineered responsive, secure web interfaces using Angular 16+, NgRx, JavaScript, RxJS, HTML5, CSS3, SCSS and TypeScript from high-fidelity Figma designs.',
      'Orchestrated end-to-end bug resolution and enhancements, driving a 15% increase in application stability for banking operations.',
      'Developed automated unit test suites with Jasmine, raising code coverage from 65% to 88% and preventing regressions.',
      'Improved accessibility to WCAG standards by implementing semantic HTML and ARIA attributes for screen reader support.',
      'Accelerated release cycles using GitHub Copilot and modern CI/CD pipelines.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'OneTrust',
    location: 'Bengaluru, Karnataka',
    period: '10/2020 – 09/2023',
    project: 'IT & Security Risk Management Product Suite',
    achievements: [
      'Built workflow enhancements for Risk Tracking, Workflow Exceptions, Risk Assessment Factors, and Risk Scoring features.',
      'Optimized legacy UI modules, reducing application bundle size by 20% and accelerating page-load speed.',
      'Performed performance tuning with Chrome DevTools to eliminate rendering bottlenecks, cutting initial render times by 15%.',
      'Executed isolated unit testing across Angular 15, JavaScript, and NgRx state workflows using Jasmine.',
    ],
  },
  {
    role: 'Associate IT Consultant',
    company: 'ITC Infotech',
    location: 'Bengaluru, Karnataka',
    period: '05/2019 – 10/2020',
    project: 'Real-time Customer Communication Portal (Banking)',
    achievements: [
      'Programmed reusable Angular 7 global layout structures and asynchronous customer communication threads.',
      'Optimized Core Web Vitals via Lighthouse audits, improving page performance scores by 25% with targeted LCP and CLS fixes.',
      'Established strict client-side data validation rules and custom form modules to ensure data integrity.',
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    title: 'Full-Stack E-Commerce Web Application',
    description:
      'Architected and deployed an end-to-end e-commerce platform featuring real-time product catalogs, dynamic filtering, and reactive shopping cart state management. Engineered efficient GraphQL queries and mutations backed by a serverless PostgreSQL database with automated CI/CD deployments on Vercel.',
    liveUrl: 'https://ecommerce-client-app-mu.vercel.app',
    techStack: [
      'Angular',
      'TypeScript',
      'GraphQL (Apollo)',
      'PostgreSQL (Neon Serverless)',
      'Vercel CI/CD',
    ],
  },
];
