import { PortfolioData, Profile, SkillGroup } from '../models/portfolio.models';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — single source of truth
 * ─────────────────────────────────────────────────────────────────────────────
 *  Personal, experience, skills and project content for Muthu Kumar S.
 *
 *  The following details are intentionally kept as editable placeholders
 *  because they were not available from the resume:
 *    - GitHub profile URL           -> profile.githubUrl, socials[0].url
 *    - LinkedIn profile URL         -> profile.linkedinUrl, socials[1].url
 *    - Project source / demo URLs   -> projects[].githubUrl, projects[].demoUrl
 *    - Deployed domain              -> og:url, og:image, twitter:image in src/index.html
 *
 *  Values that still contain YOUR_*, YOUR-*, example.com or [brackets] are
 *  detected as placeholders:
 *    - Social links show a short toast instead of opening a broken URL.
 *    - Project GitHub / Live Demo buttons stay hidden until a real URL is added.
 */

const profile: Profile = {
  name: 'Muthu Kumar S',
  initials: 'MK',
  role: 'Front-End Developer',
  experience: '3 years',
  phone: '+91 90253 77280',
  location: 'Madurai, Tamil Nadu, India',
  availability: 'Available for new opportunities',
  /**
   * Resume download:
   * 1. Save your final resume PDF as: public/assets/Muthu-Kumar-S-Resume.pdf
   * 2. Angular serves it at:        /assets/Muthu-Kumar-S-Resume.pdf
   * Keep `resumeUrl` and `resumeFileName` in sync if you rename the file.
   * Until the PDF is added, the Download Resume button shows a friendly notice
   * instead of navigating to a missing page.
   */
  resumeUrl: 'assets/Muthu-Kumar-S-Resume.pdf',
  resumeFileName: 'Muthu-Kumar-S-Resume.pdf',
  email: 'muthusethu28@gmail.com',
  // TODO: replace with your real profile URLs when available.
  githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME',
  linkedinUrl: 'https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME',
};

const skillGroups: readonly SkillGroup[] = [
  {
    title: 'APIs & Data',
    icon: 'plug',
    accent: '#2dd4bf',
    items: ['REST API Integration', 'Postman', 'MongoDB', 'MySQL'],
  },
  {
    title: 'Testing & Tracking',
    icon: 'check',
    accent: '#6ee7b7',
    items: ['Functional Testing', 'Test Case Design', 'JIRA', 'MantisBT'],
  },
  {
    title: 'Tools & Practices',
    icon: 'briefcase',
    accent: '#ff8a5c',
    items: ['Git', 'GitHub', 'Agile/Scrum', 'Reusable Component Architecture', 'Debugging'],
  },
  {
    title: 'Domain Knowledge',
    icon: 'sparkles',
    accent: '#a78bfa',
    items: [
      'Blockchain',
      'Cryptocurrency',
      'Crypto Wallets',
      'DeFi',
      'Staking',
      'Microfinance',
      'Lending',
    ],
  },
];

export const PORTFOLIO: PortfolioData = {
  profile,

  nav: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],

  socials: [
    {
      label: 'GitHub',
      url: profile.githubUrl,
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      url: profile.linkedinUrl,
      icon: 'linkedin',
    },
  ],

  about: {
    lead: 'Front-End Developer with 3 years of experience building responsive, API-driven web applications for microfinance and blockchain platforms. Experienced in Angular, React, TypeScript, reusable component development, REST API integration and financial workflow interfaces. Focused on building maintainable and reliable frontend applications.',
    paragraphs: [
      'At FireBee Techno Services, I worked as a Software Developer – Frontend from August 2023 to October 2026. I built responsive Angular and TypeScript interfaces for cryptocurrency and exchange platforms, developed reusable Angular and React components, and integrated REST APIs tested with Postman.',
      'Alongside development, I built wallet, staking and DeFi bot user interfaces, tested lending and transaction workflows, wrote test cases and logged defects using JIRA, and debugged cross-browser issues. I collaborated with backend and QA teams in Agile/Scrum sprints and used Git and GitHub for version control — keeping quality and maintainability part of the build, not an afterthought.',
    ],
    pillars: [
      {
        title: 'Reusable component architecture',
        description:
          'Reusable Angular and React components that keep complex financial screens consistent, faster to build and easier to maintain.',
        icon: 'layers',
      },
      {
        title: 'REST API integration',
        description:
          'Integrating REST APIs into data-driven interfaces and validating requests and responses with Postman.',
        icon: 'plug',
      },
      {
        title: 'Responsive UI development',
        description:
          'Responsive Angular and TypeScript interfaces that stay clear and consistent across screen sizes and browsers.',
        icon: 'devices',
      },
      {
        title: 'Angular & React',
        description:
          'Hands-on experience across both frameworks, from Angular platforms to React component development.',
        icon: 'atom',
      },
    ],
  },

  skills: [
    {
      name: 'Angular',
      icon: 'angular',
      category: 'Framework',
      description:
        'SPA architecture, standalone components, routing, reactive forms, and dependency injection.',
      accent: '#ff6b7a',
    },
    {
      name: 'React',
      icon: 'react',
      category: 'Library',
      description:
        'Reusable React components built alongside Angular for responsive, API-driven interfaces.',
      accent: '#61dafb',
    },
    {
      name: 'TypeScript',
      icon: 'typescript',
      category: 'Language',
      description:
        'Strong typing, interfaces, generics, and maintainable, self-documenting code.',
      accent: '#4f9cf8',
    },
    {
      name: 'JavaScript (ES6+)',
      icon: 'javascript',
      category: 'Language',
      description:
        'Modern syntax, async patterns, modules, and a solid grasp of core browser APIs.',
      accent: '#f7df1e',
    },
    {
      name: 'HTML5',
      icon: 'html5',
      category: 'Markup',
      description:
        'Semantic, accessible structures that give every page a strong foundation.',
      accent: '#ff7a59',
    },
    {
      name: 'CSS3',
      icon: 'css3',
      category: 'Styling',
      description:
        'Responsive layouts, Flexbox, Grid, transitions, and pixel-considered design systems.',
      accent: '#5aa9ff',
    },
    {
      name: 'Bootstrap',
      icon: 'bootstrap',
      category: 'UI Framework',
      description:
        'Rapid, responsive layouts using its grid, components, and utility classes.',
      accent: '#9a7cf8',
    },
    {
      name: 'REST API Integration',
      icon: 'api',
      category: 'Integration',
      description:
        'Consuming REST APIs in frontend applications and validating requests and responses with Postman.',
      accent: '#2dd4bf',
    },
    {
      name: 'Git',
      icon: 'git',
      category: 'Version Control',
      description:
        'Tracking changes, branching, and collaborating with the team on shared repositories.',
      accent: '#ff8a5c',
    },
    {
      name: 'GitHub',
      icon: 'github',
      category: 'Collaboration',
      description:
        'Hosting repositories and collaborating with the team through a shared, version-controlled workflow.',
      accent: '#c9d1e6',
    },
  ],

  skillGroups,

  projects: [
    {
      number: '01',
      title: 'Kani Coin',
      category: 'Cryptocurrency · Dashboard',
      description:
        'A cryptocurrency dashboard for exploring coin details, token screens and transaction records through a clean, responsive Angular interface.',
      features: [
        'Crypto coin dashboard overview',
        'Token and transaction screens',
        'Responsive Angular and TypeScript UI',
      ],
      technologies: ['Angular', 'TypeScript', 'REST API', 'CSS3'],
      // TODO: replace with a real public repository / demo URL if one exists.
      githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/kani-coin',
      demoUrl: 'https://YOUR-KANI-COIN-DEMO-URL',
      preview: 'coin',
      accent: 'ember',
    },
    {
      number: '02',
      title: 'Wallet & Exchange',
      category: 'Wallet · Exchange',
      description:
        'A wallet and exchange interface that brings balances, send and receive flows and token swaps together in one straightforward experience.',
      features: [
        'Wallet balance overview',
        'Send and receive flows',
        'Swap functionality',
      ],
      technologies: ['Angular', 'TypeScript', 'REST API', 'Bootstrap'],
      // TODO: replace with a real public repository / demo URL if one exists.
      githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/wallet-and-exchange',
      demoUrl: 'https://YOUR-WALLET-EXCHANGE-DEMO-URL',
      preview: 'wallet',
      accent: 'azure',
    },
    {
      number: '03',
      title: 'DeFi Trading Bot',
      category: 'DeFi · Trading Bot',
      description:
        'A control panel for a DeFi trading bot, giving operators a clear view of live activity and a structured history of executed trades.',
      features: [
        'Control panel with live data',
        'Trade history view',
        'Clear, responsive data layout',
      ],
      technologies: ['Angular', 'TypeScript', 'REST API', 'HTML5'],
      // TODO: replace with a real public repository / demo URL if one exists.
      githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/defi-trading-bot',
      demoUrl: 'https://YOUR-DEFI-TRADING-BOT-DEMO-URL',
      preview: 'bot',
      accent: 'violet',
    },
    {
      number: '04',
      title: 'Staking Platform',
      category: 'Staking · DeFi',
      description:
        'A staking interface that walks users through staking and unstaking tokens, checking rewards and managing balances with confidence.',
      features: [
        'Stake and unstake workflows',
        'Rewards overview',
        'Balance management flows',
      ],
      technologies: ['Angular', 'TypeScript', 'REST API', 'CSS3'],
      // TODO: replace with a real public repository / demo URL if one exists.
      githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/staking-platform',
      demoUrl: 'https://YOUR-STAKING-PLATFORM-DEMO-URL',
      preview: 'staking',
      accent: 'ember',
    },
    {
      number: '05',
      title: 'Trust Wallet',
      category: 'Wallet · Assets',
      description:
        'A wallet interface focused on the essentials: a clear asset list, simple transfer flows and a complete transaction history view.',
      features: [
        'Asset list with balances',
        'Transfer flows',
        'Transaction history view',
      ],
      technologies: ['Angular', 'TypeScript', 'REST API', 'HTML5'],
      // TODO: replace with a real public repository / demo URL if one exists.
      githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/trust-wallet',
      demoUrl: 'https://YOUR-TRUST-WALLET-DEMO-URL',
      preview: 'assets',
      accent: 'azure',
    },
  ],

  experience: [
    {
      role: 'Software Developer – Frontend',
      company: 'FireBee Techno Services',
      period: 'August 2023 – October 2026',
      // TODO: optional fields — add e.g. 'Full-time' and 'Madurai, India' if you want them shown.
      type: '',
      location: '',
      summary:
        'Built responsive, API-driven frontend interfaces for cryptocurrency, exchange and DeFi platforms, working closely with backend and QA teams in Agile/Scrum sprints.',
      highlights: [
        'Built responsive Angular and TypeScript interfaces for cryptocurrency and exchange platforms.',
        'Developed reusable Angular and React components.',
        'Integrated REST APIs and tested integrations using Postman.',
        'Developed wallet, staking and DeFi bot user interfaces.',
        'Tested lending and transaction workflows.',
        'Wrote test cases and logged defects using JIRA.',
        'Debugged cross-browser issues.',
        'Collaborated with backend and QA teams in Agile/Scrum sprints.',
        'Used Git and GitHub for version control.',
      ],
      // Previous employment — do not mark as current.
      current: false,
    },
  ],

  contactMethods: [
    {
      label: 'Phone',
      value: profile.phone,
      href: 'tel:' + profile.phone.replace(/\s+/g, ''),
      icon: 'phone',
      external: false,
    },
    {
      label: 'Email',
      value: profile.email,
      href: 'mailto:' + profile.email,
      icon: 'mail',
      external: false,
    },
    {
      label: 'Location',
      value: profile.location,
      href: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(profile.location),
      icon: 'map-pin',
      external: true,
    },
  ],
};
