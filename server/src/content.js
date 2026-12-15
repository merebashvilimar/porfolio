// Portfolio content, copied 1:1 from the design.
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
    { title: 'Spec with AI', text: 'Requirements, user stories and data model drafted with Claude, then sharpened by me.' },
    { title: 'Build with agents', text: 'Claude Code and Cursor write the code; I set the architecture and review every diff.' },
    { title: 'Ship and verify', text: 'Tested against the spec with API and SQL checks, then deployed and documented.' },
  ],

  featured: [
    {
      name: 'MEAMA',
      subtitle: 'Full-Stack Developer · E-commerce',
      desc: "The MEAMA online store on Shopify: a Georgian storefront for 80+ drinks, coffee machines and accessories, connected to the company's accounting and analytics.",
      points: [
        'Custom Shopify theme in Liquid, with products organized into clear categories',
        'Integration with FINA accounting software through Node.js and GraphQL',
        'Google Analytics tracking for traffic and sales',
      ],
      stack: ['Shopify', 'Liquid', 'GraphQL', 'Node.js', 'FINA', 'Google Analytics'],
      url: 'https://www.meama.com/ka-ge',
      urlLabel: 'meama.com/ka-ge',
      image: '/images/meama.webp',
      imageAlt: 'MEAMA online store home page in Georgian',
      glow: '40% 60%',
      glowMid: 'rgba(229,211,213,0.10) 40%',
      imageBg: '#201D1D',
      badges: [
        { text: 'Live · Shopify store', dot: '#5BD18B', pos: { left: -16, bottom: 28 } },
        { text: 'FINA ⇄ Shopify sync', pos: { right: -14, top: 64 } },
      ],
    },
    {
      name: 'Digital Settings',
      subtitle: 'Full-Stack Developer · Company website',
      desc: 'The website of Digital Settings, a software outsourcing company for e-commerce, AI, Web3, IoT and custom software. A modern, dark site built around 3D design.',
      points: [
        'Built the whole site, front end and back end',
        'Modern 3D visuals and motion in the hero and across the pages',
        'TypeScript and Node.js with a SQL database, styled with Tailwind CSS',
      ],
      stack: ['TypeScript', 'Node.js', 'SQL', 'Tailwind CSS', '3D'],
      url: 'https://digitalsettings.com/',
      urlLabel: 'digitalsettings.com',
      image: '/images/digital-settings.webp',
      imageAlt: 'Digital Settings website hero with a 3D logo',
      glow: '60% 50%',
      glowMid: 'rgba(108,94,95,0.22) 42%',
      imageBg: '#181616',
      reverse: true,
      badges: [
        { text: 'Live · digitalsettings.com', dot: '#5BD18B', pos: { right: -14, bottom: 28 } },
        { text: '3D design', dot: '#C68892', pos: { left: -16, top: 64 } },
      ],
    },
    {
      name: 'HotelsPay',
      subtitle: 'Full-Stack Developer · Hotel management system',
      desc: 'A hotel management system for running bookings and payments in one place, from the daily overview to every guest and room.',
      points: [
        'Bookings from different channels in one dashboard',
        'Payment management for every booking and guest',
        'Daily statistics: check-ins, check-outs, guests and occupancy',
      ],
      stack: ['Node.js', 'Express', 'React', 'PostgreSQL'],
      urlLabel: 'HotelsPay · Dashboard',
      image: '/images/hotelspay.webp',
      imageAlt: 'HotelsPay dashboard with occupancy chart and new bookings',
      glow: '45% 55%',
      glowMid: 'rgba(229,211,213,0.10) 42%',
      imageBg: '#201D1D',
      badges: [
        { text: 'Bookings · Payments', dot: '#C68892', pos: { left: -16, bottom: 28 } },
        { text: 'Booking · Airbnb · Expedia', pos: { right: -14, top: 64 } },
      ],
    },
  ],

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
