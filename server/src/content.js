// Portfolio content, copied 1:1 from the design.
import { featured, homeProjects } from './projects.js';
const LINK = '#works';

export const content = {
  contact: {
    email: 'merebashvilimariam04@gmail.com',
    phone: '+995 598 72 68 60',
    phoneHref: 'tel:+995598726860',
    linkedin: 'https://www.linkedin.com/in/mariam-merebashvili-134a81296/',
    location: 'Tbilisi, Georgia',
  },

  process: [
    { title: 'Requirements with AI', text: 'I take the requirements from the business with AI and turn them into specs, user stories and a data model.' },
    { title: 'Design and build', text: 'Design, front end and back end, written with Claude Code and Cursor. I set the architecture and review every diff.' },
    { title: 'Test, ship and run', text: 'Testing, deployment and DevOps, with SEO built in and documentation at the end.' },
  ],

  featured,
  homeProjects,

  works: [
    { num: '01', org: 'SOFTGEN', role: 'Business Analyst', name: 'Loan Expert — Loan Management System', desc: 'A full loan management system for lenders. I own requirements for taxes and fees, collateral management, vehicle fines synchronization and payment flows.', tags: ['Jira', 'Swagger', 'Oracle SQL', 'UML'], live: LINK, code: LINK },
    { num: '02', org: 'LIBERTY BANK', role: 'Business Analyst', name: 'Call Center & Ticketing App', desc: 'An internal application for the bank’s call center to log, route and resolve customer tickets.', tags: ['Requirements', 'Acceptance criteria', 'Testing'], live: LINK, code: LINK },
    { num: '03', org: 'SOFTGEN', role: 'Business Analyst', name: 'Banking & Payments Integrations', desc: 'Data flows between the LMS and banking systems, payment services, CRM and debt-collection platforms.', tags: ['APIs', 'Postman', 'Data flows'], live: LINK, code: LINK },
    { num: '04', org: 'MEAMA', role: 'Developer', name: 'Campaign & Giveaway Ticketing', desc: 'A ticketing system that powers Meama’s marketing campaigns and giveaways, built on a Node.js backend.', tags: ['Node.js', 'Supabase', 'PostgreSQL'], live: LINK, code: LINK },
    { num: '05', org: 'MEAMA', role: 'Developer', name: 'Shopify GraphQL Integration', desc: 'Integration between Meama’s systems and Shopify through GraphQL APIs, deployed with ArgoCD.', tags: ['Shopify', 'GraphQL', 'ArgoCD'], live: LINK, code: LINK },
  ],

  about: {
    intro: "I'm Mariam Merebashvili, a developer and IT Business Analyst in Tbilisi. AI is how I work, not an add-on: I write specs with AI, build with coding agents, and verify the result myself with tests, SQL and API checks. Behind that is real delivery experience: Node.js backends at Meama, product ownership, and banking and lending systems at Softgen.",
    steps: [
      { title: 'Idea', text: 'Client meetings, business process mapping and finding the real problem behind the request.' },
      { title: 'Requirements', text: 'User stories, acceptance criteria, UML and flowcharts that developers and clients both understand.' },
      { title: 'Build', text: 'AI coding agents (Claude Code, Cursor) on Node.js, PostgreSQL, Supabase and GraphQL. I direct the agents and review every change.' },
      { title: 'Ship', text: 'API testing in Swagger and Postman, SQL data checks, regression scenarios and user manuals.' },
    ],
  },

  jobs: [
    { when: 'MAR 2026 — PRESENT', company: 'Softgen', role: 'IT BUSINESS ANALYST', points: [
      'Business Analyst on Loan Expert, a loan management system: taxes and fees, collateral management, vehicle fines sync and payments.',
      'Turn business needs into functional requirements, Jira tasks, user stories and acceptance criteria.',
      'Run client meetings and coordinate developers, QA, Product Managers and clients across the lifecycle.',
      'Test APIs in Swagger and Postman; validate data and logic with SQL in DataGrip and Oracle.',
      'Map processes with UML, flowcharts and draw.io; document bugs, edge cases, regression scenarios and user manuals.',
      'Work on integrations with banking systems, payment services, CRM and debt-collection platforms, in Agile/Scrum.',
    ] },
    { when: '2026 — PRESENT', company: 'Liberty Bank', role: 'BUSINESS ANALYST · CONTRACTOR', points: [
      'Business Analyst on the bank’s call center and ticketing application.',
      'Translate stakeholder needs into functional requirements, task descriptions and acceptance criteria.',
      'Analyse existing functionality, find improvements and take part in testing and validation.',
    ] },
    { when: 'MAY 2025 — FEB 2026', company: 'Meama', role: 'SOFTWARE DEVELOPER → PRODUCT OWNER / PM', points: [
      'Built Node.js backend features on Supabase and PostgreSQL, working with large data volumes.',
      'Built a ticketing system for campaigns and giveaways; integrated Shopify through GraphQL APIs.',
      'Worked with Microsoft Azure, basic Kubernetes, ArgoCD (GitOps) and Git.',
      'Last 3 months as Product Owner / PM: owned roadmap, priorities and delivery across operations, finance and IT.',
    ] },
  ],

  education: [
    { label: 'EDUCATION · 2023 — PRESENT', title: 'Bachelor’s in Business & Technology', text: 'Business and Technology University (BTU), Tbilisi. Data Structures & Algorithms, Introductory Machine Learning, Databases & Information Systems.' },
    { label: 'COURSES', title: 'Python · Web Development', text: 'Udemy. Languages: Georgian (native), English (B2).' },
  ],

  skills: [
    { title: 'AI-NATIVE TOOLKIT', items: ['Claude / Claude Code', 'Cursor', 'GitHub Copilot', 'ChatGPT', 'Gemini', 'Perplexity', 'Microsoft Copilot', 'Power BI Copilot', 'Atlassian Intelligence'] },
    { title: 'TECHNICAL & ANALYTICAL', items: ['SQL / MS SQL', 'PostgreSQL', 'Supabase', 'Oracle', 'Power BI', 'Python', 'Node.js', 'Shopify & GraphQL', 'Microsoft Azure', 'Kubernetes', 'ArgoCD', 'Git', 'Linux', 'Swagger', 'Postman', 'DataGrip', 'Jira', 'draw.io'] },
    { title: 'BUSINESS & PRODUCT', items: ['Requirements analysis', 'User stories', 'Acceptance criteria', 'UML & flowcharts', 'API testing', 'Database validation', 'Stakeholder communication', 'Agile / Scrum', 'Roadmapping', 'Documentation'] },
  ],
};
