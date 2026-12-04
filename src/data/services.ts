export interface ServiceFeature {
  index: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  categoryLabel: string;
  title: string;
  shortLine: string;
  technologies: string[];
  deliverables: string[];
  features: ServiceFeature[];
  relatedProjectId?: string;
  accentTone: 'silver' | 'graphite' | 'charcoal';
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'full-stack-web',
    number: '01',
    categoryLabel: 'END-TO-END ARCHITECTURE',
    title: 'Full Stack Web Development',
    shortLine: 'End-to-end web platforms engineered from interface to database.',
    technologies: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'Supabase'],
    deliverables: [
      'Complete frontend & backend architecture',
      'Database modeling & authentication integration',
      'RESTful API endpoints & validation',
      'Production-ready deployment & optimization',
    ],
    features: [
      {
        index: '01',
        title: 'Unified System Architecture',
        description: 'Cohesive frontend interfaces connected cleanly to typed server layers.',
      },
      {
        index: '02',
        title: 'Database & Auth Modeling',
        description: 'Structured schemas, role-aware sessions, and secure data access.',
      },
      {
        index: '03',
        title: 'API Routes & Validation',
        description: 'Predictable REST endpoints built with strict input verification.',
      },
      {
        index: '04',
        title: 'Production Deployment',
        description: 'Optimized builds configured for speed, reliability, and scale.',
      },
    ],
    relatedProjectId: 'heritage-antiques',
    accentTone: 'silver',
  },
  {
    id: 'custom-website',
    number: '02',
    categoryLabel: 'BESPOKE WEB PRESENCE',
    title: 'Custom Website Development',
    shortLine: 'Bespoke digital presences crafted for clarity, speed, and identity.',
    technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript'],
    deliverables: [
      'Tailored layout & typographic brand system',
      'Clean semantic markup & smooth motion',
      'SEO-ready metadata & fast initial load',
      'Responsive structure across viewports',
    ],
    features: [
      {
        index: '01',
        title: 'Editorial Layout Systems',
        description: 'Purpose-built grids and typographic hierarchy tailored to brand voice.',
      },
      {
        index: '02',
        title: 'Semantic Markup & Motion',
        description: 'Lightweight transitions paired with clean, accessible HTML structure.',
      },
      {
        index: '03',
        title: 'Search-Ready Metadata',
        description: 'Structured OpenGraph tags and fast initial page rendering.',
      },
      {
        index: '04',
        title: 'Cross-Viewport Precision',
        description: 'Balanced spacing engineered from wide displays down to mobile.',
      },
    ],
    relatedProjectId: 'zal-coffee-shop',
    accentTone: 'graphite',
  },
  {
    id: 'ecommerce',
    number: '03',
    categoryLabel: 'COMMERCE ENGINEERING',
    title: 'E-Commerce Development',
    shortLine: 'Online storefronts with collections, shortlists, orders, and admin flows.',
    technologies: ['React.js', 'Vite', 'Node.js', 'Express.js', 'Supabase', 'Tailwind CSS'],
    deliverables: [
      'Curated product catalogs & filtering',
      'Saved shortlists & customer inquiry workflows',
      'Order tracking & checkout pipelines',
      'Dedicated administration management dashboard',
    ],
    features: [
      {
        index: '01',
        title: 'Curated Catalog Filtering',
        description: 'Fast collection browsing organized around real buyer discovery.',
      },
      {
        index: '02',
        title: 'Saved Shortlists & Inquiries',
        description: 'Frictionless wishlist saving and structured customer request flows.',
      },
      {
        index: '03',
        title: 'Order & Checkout Pipelines',
        description: 'Dependable cart logic, order status views, and clean summaries.',
      },
      {
        index: '04',
        title: 'Administration Dashboard',
        description: 'Centralized inventory and catalog management for store operators.',
      },
    ],
    relatedProjectId: 'heritage-antiques',
    accentTone: 'charcoal',
  },
  {
    id: 'frontend',
    number: '04',
    categoryLabel: 'INTERFACE ENGINEERING',
    title: 'Frontend Development',
    shortLine: 'Modern React and Next.js interfaces with crisp motion and accessibility.',
    technologies: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    deliverables: [
      'Modular component-driven UI systems',
      'Interactive state & form handling',
      'Accessible keyboard navigation & contrast',
      'Subtle motion transitions & polish',
    ],
    features: [
      {
        index: '01',
        title: 'Modular UI Systems',
        description: 'Reusable typed components structured for long-term maintainability.',
      },
      {
        index: '02',
        title: 'State & Form Flows',
        description: 'Deterministic client interactions with clear validation feedback.',
      },
      {
        index: '03',
        title: 'Accessible Contrast & Keys',
        description: 'Keyboard-navigable controls built for strong legibility.',
      },
      {
        index: '04',
        title: 'Refined GPU Motion',
        description: 'Smooth compositor-driven animations that respect reduced motion.',
      },
    ],
    relatedProjectId: 'financeoo',
    accentTone: 'silver',
  },
  {
    id: 'backend-api',
    number: '05',
    categoryLabel: 'SERVER & DATA SYSTEMS',
    title: 'Backend & API Integration',
    shortLine: 'Reliable server routes, data persistence, and third-party API workflows.',
    technologies: ['Node.js', 'Express.js', 'ASP.NET', '.NET Core', 'MySQL', 'MongoDB'],
    deliverables: [
      'Structured server routes & middleware',
      'Relational & document database modeling',
      'Authentication & session workflows',
      'Third-party API integration & error handling',
    ],
    features: [
      {
        index: '01',
        title: 'Express & .NET Services',
        description: 'Clean server routing with structured middleware and status handling.',
      },
      {
        index: '02',
        title: 'SQL & Document Stores',
        description: 'Reliable relational tables in MySQL and flexible collections in MongoDB.',
      },
      {
        index: '03',
        title: 'Session & Auth Flows',
        description: 'Protected endpoints backed by token and session verification.',
      },
      {
        index: '04',
        title: 'External API Pipelines',
        description: 'Resilient third-party integrations with graceful failure handling.',
      },
    ],
    relatedProjectId: 'heritage-antiques',
    accentTone: 'graphite',
  },
  {
    id: 'responsive-design',
    number: '06',
    categoryLabel: 'ADAPTIVE DESIGN SYSTEMS',
    title: 'Responsive Web Design',
    shortLine: 'Fluid layouts engineered for desktop, tablet, and small mobile screens.',
    technologies: ['Tailwind CSS', 'Bootstrap', 'CSS3', 'HTML5', 'Figma'],
    deliverables: [
      'Adaptive multi-breakpoint grid systems',
      'Touch-friendly mobile navigation',
      'Consistent visual hierarchy across devices',
      'Cross-browser layout verification',
    ],
    features: [
      {
        index: '01',
        title: 'Multi-Breakpoint Grids',
        description: 'Proportional layouts that hold alignment at every screen width.',
      },
      {
        index: '02',
        title: 'Touch-First Ergonomics',
        description: 'Generous tap targets and intuitive drawer navigation on handhelds.',
      },
      {
        index: '03',
        title: 'Fluid Visual Hierarchy',
        description: 'Readable typography scales with zero awkward wrapping or overflow.',
      },
      {
        index: '04',
        title: 'Cross-Browser Fidelity',
        description: 'Verified visual consistency across modern desktop and mobile engines.',
      },
    ],
    relatedProjectId: 'zal-coffee-shop',
    accentTone: 'charcoal',
  },
  {
    id: 'redesign-optimization',
    number: '07',
    categoryLabel: 'MODERNIZATION & SPEED',
    title: 'Website Redesign & Optimization',
    shortLine: 'Upgrading existing sites for sharper visuals, structure, and speed.',
    technologies: ['React.js', 'Next.js', 'Tailwind CSS', 'TypeScript', 'JavaScript'],
    deliverables: [
      'Visual & UX hierarchy refinement',
      'Clean modular code refactoring',
      'Layout responsiveness & contrast upgrades',
      'Performance & asset loading tuning',
    ],
    features: [
      {
        index: '01',
        title: 'Visual Hierarchy Audit',
        description: 'Replacing dated sections with sharper typography and spacing.',
      },
      {
        index: '02',
        title: 'Component Refactoring',
        description: 'Untangling legacy markup into clean TypeScript React modules.',
      },
      {
        index: '03',
        title: 'Contrast & Mobile Repair',
        description: 'Eliminating broken viewports, cluttered spacing, and weak contrast.',
      },
      {
        index: '04',
        title: 'Asset & Load Tuning',
        description: 'Trimming redundant overhead so pages settle fast and crisp.',
      },
    ],
    relatedProjectId: 'financeoo',
    accentTone: 'silver',
  },
  {
    id: 'web-application',
    number: '08',
    categoryLabel: 'INTERACTIVE SOFTWARE',
    title: 'Web Application Development',
    shortLine: 'Interactive browser applications built around practical user workflows.',
    technologies: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'Firebase', 'Supabase'],
    deliverables: [
      'Client-server state synchronization',
      'Custom interactive forms & dashboards',
      'Maintainable TypeScript architecture',
      'Structured user workflows & validation',
    ],
    features: [
      {
        index: '01',
        title: 'Client-Server Sync',
        description: 'Consistent state updates linking browser actions to cloud storage.',
      },
      {
        index: '02',
        title: 'Operational Dashboards',
        description: 'Focused workspaces with filters, drawers, and clear data views.',
      },
      {
        index: '03',
        title: 'Strict TypeScript Core',
        description: 'Predictable data contracts across UI modules and API helpers.',
      },
      {
        index: '04',
        title: 'Task-Oriented Workflows',
        description: 'Multistep forms and validation designed around real user habits.',
      },
    ],
    relatedProjectId: 'heritage-antiques',
    accentTone: 'graphite',
  },
  {
    id: 'flutter-mobile',
    number: '09',
    categoryLabel: 'CROSS-PLATFORM MOBILE',
    title: 'Flutter Mobile App Development',
    shortLine: 'Cross-platform mobile interfaces powered by Flutter, Dart, and XML.',
    technologies: ['Flutter', 'Dart', 'XML', 'Firebase'],
    deliverables: [
      'Responsive widget-based Flutter UI screens',
      'Typed Dart state & async service logic',
      'Structured navigation & screen composition',
      'Clean mobile layout architecture',
    ],
    features: [
      {
        index: '01',
        title: 'Widget UI Composition',
        description: 'Smooth native-feeling Flutter screens crafted for Android and iOS.',
      },
      {
        index: '02',
        title: 'Typed Dart Services',
        description: 'Clean asynchronous state handling and structured API integrations.',
      },
      {
        index: '03',
        title: 'Structured App Routing',
        description: 'Predictable navigation stacks with disciplined layout boundaries.',
      },
      {
        index: '04',
        title: 'Cloud Mobile Sync',
        description: 'Firebase-connected authentication and persistence for handheld apps.',
      },
    ],
    accentTone: 'charcoal',
  },
  {
    id: 'saas-application',
    number: '10',
    categoryLabel: 'PRODUCT PLATFORMS',
    title: 'SaaS Application Development',
    shortLine: 'Multi-view web software products built for structured user workflows.',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'Supabase', 'MongoDB', 'Tailwind CSS'],
    deliverables: [
      'Structured multi-view user workspaces',
      'Scalable cloud database layer',
      'Role-aware flows & account separation',
      'Clean, focused product interface',
    ],
    features: [
      {
        index: '01',
        title: 'Multi-View Workspaces',
        description: 'Cohesive product navigation structured around recurring customer tasks.',
      },
      {
        index: '02',
        title: 'Scalable Cloud Storage',
        description: 'Supabase and MongoDB schemas built for growing account datasets.',
      },
      {
        index: '03',
        title: 'Role-Aware Separation',
        description: 'Clean account boundaries separating admin controls from user views.',
      },
      {
        index: '04',
        title: 'Focused Product UI',
        description: 'Clutter-free SaaS screens prioritizing speed, clarity, and trust.',
      },
    ],
    accentTone: 'silver',
  },
];
