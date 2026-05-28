import { Project, SkillCategory, Certification, Testimonial } from './types';

export const personalInfo = {
  name: 'M. Amin Rizki, S. I.Kom',
  title: 'Corporate Communication & Brand Strategist',
  subtitle: 'Specializing in ESG, Public Relations, and AI-Powered Marketing.',
  location: 'Banjarmasin, Kalimantan Selatan',
  email: 'aminrizky2231@gmail.com',
  phone: '+62-812-5778-2375',
  linkedin: 'linkedin.com/in/m-amin-rizki',
} as const;

export const stats = [
  { id: '1', value: '400%+', label: 'Audience Growth' },
  { id: '2', value: 'Rp 1.2B+', label: 'Gross Revenue' },
  { id: '3', value: '98%', label: 'Penyelesaian Aduan Tepat Waktu' },
  { id: '4', value: '4+', label: 'Years Experience' }
];

export const projectsData: Project[] = [
  {
    id: 'proj-ppid',
    title: 'Government Communication & Accountability',
    role: 'Individual Consultant for PPID & SAKIP',
    company: 'Bapekom PU Wilayah VII Banjarmasin',
    period: 'Oct 2024 – Dec 2025',
    metrics: ['3.000+ users/month', '98% timely resolution SLA', '10+ sub-departments coordinated'],
    description: 'Spearheaded corporate communication and public information requests based on UU KIP No. 14/2008 in the infrastructure sector, establishing structured data-driven reporting.',
    details: [
      'Managed and distributed public communication multi-channel content, ensuring accurate, transparent, and timely dissemination of institutional outcomes.',
      'Established systematic complaint tracking, reaching consistent 98% resolution KPI, improving community relations and public satisfaction index.',
      'Synthesized SAKIP performance management documents across 10+ internal work units, building responsive reporting structures for executive leadership.'
    ],
    category: 'Communication',
    highlight: '98% SLA',
    links: [
      { label: 'Bapekom Wil VII Website', url: 'https://bpsdm.pu.go.id/webbalaiwil7/' },
      { label: 'YouTube Channel', url: 'https://www.youtube.com/@pu_bpsdm_bapekom7?si=yNvfi7Oduow7YcDL' },
      { label: 'Saluran WA / YouTube', url: 'https://www.youtube.com/@pu_bpsdm_bapekom7?si=yNvfi7Oduow7YcDL' },
      { label: 'Instagram', url: 'https://www.instagram.com/pu_bpsdm_bapekom7?igsh=MXcybmk1eGxudnB6eg==' },
      { label: 'Facebook', url: 'https://web.facebook.com/balai7banjarmasin/?locale=id_ID&_rdc=1&_rdr#' }
    ]
  },
  {
    id: 'proj-political',
    title: 'Political Communication & Brand Campaign',
    role: 'Lead Personal Branding Consultant',
    company: 'Legislative & Mayoral Campaigns',
    period: 'Dec 2023 – Aug 2024',
    metrics: ['+79% Electability H. Taufik', '+38% Electability H. Sugian', 'DPRD Seat Secured 2024–2029'],
    description: 'Designed dual political communication and personal branding programs, executing end-to-end messaging, community sentiments monitoring, and dynamic PR.',
    details: [
      'Orchestrated multi-channel campaign architectures across Instagram, Facebook, and TikTok, driving average community engagement rates above 40%.',
      'Conducted extensive sentiment tracking and offline social listening surveys to position candidates effectively relative to localized voter aspirations.',
      'Managed crisis PR and communications under pressure, stabilizing public perception and establishing high-trust local community relationships.'
    ],
    category: 'Branding',
    highlight: 'H. Taufik Elected',
    links: [
      { label: 'IG Pak Taufik', url: 'https://www.instagram.com/h.taufikrahman4?igsh=ZmttcTBqbnJpaGtl' },
      { label: 'IG Pak Sugi', url: 'https://www.instagram.com/hsgofficial24?igsh=M2hvNXVmajZxcnE0' }
    ]
  },
  {
    id: 'proj-digital',
    title: 'Fashion Retail Online Growth Engine',
    role: 'Digital Marketing Manager',
    company: 'PT. ABC Tama Production (INTALU)',
    period: 'Mar 2023 – Sep 2024',
    metrics: ['400%+ audience growth', 'Gross Revenue Rp 1.2B+', '30%+ engagement per-post'],
    description: 'Supervised cross-functional digital marketing operations and high-converting advertisements across major networks, boosting brand awareness and direct conversions.',
    details: [
      'Assembled and directed a cross-functional digital unit (advertisers, copywriters, designers, video editors) for daily and seasonal collections launch programs.',
      'Optimized advertising budgets across Meta Ads, TikTok Shop, and Shopee algorithms, translating consumer insights into actionable marketing strategies.',
      'Consistently delivered weekly data-driven metrics reports via Google Analytics and Meta Business Suite to align client goals with bottom-line performance.'
    ],
    category: 'Marketing',
    highlight: '+400% Reach',
    links: [
      { label: 'Campaign Akhir Tahun', url: 'https://www.instagram.com/reel/C0WdUrIJwkf/?igsh=ZzE2NHNjN2F5bzJo' },
      { label: 'Campaign Event 17an', url: 'https://www.instagram.com/reel/C-XSXXSp9K6/?igsh=Z3FhZGM2ZGowaHIx' },
      { label: 'Official Merchandise Liburland 2024', url: 'https://www.instagram.com/reel/C9o7FqzpYDj/?igsh=MThkdzhwd2FkZXA2NQ%3D%3D' }
    ]
  },
  {
    id: 'proj-events',
    title: 'Electronics Community Campaigns & Events',
    role: 'Creative Event Officer',
    company: 'PT. Sinar Jaya Komunika (GADGETMART)',
    period: 'Feb 2022 – Mar 2023',
    metrics: ['20+ experiential events', 'Gross Revenue Rp 1B+', '1.000+ attendees'],
    description: 'Engineered high-footfall promotional events and experiential branding campaigns, linking local electronic consumer demand with top-tier brands.',
    details: [
      'Executed 20+ custom physical and social interactive operations perfectly on-time and within planned budget caps, maximizing direct sales conversion.',
      'Managed complex coordination across vendors, community leaders, local media, and corporate brands to assure seamless event experiences.',
      'Drove organic video social promotions (generating 26K–44K organic views/post) to build highly active regional interest prior to launch events.'
    ],
    category: 'Marketing',
    highlight: 'Rp 1B+ Done',
    links: [
      { label: 'Gadget Fest 2022', url: 'https://www.instagram.com/reel/Cmljo4RhgKm/?igsh=bG4xZTRkZnpnY244' },
      { label: 'Grand Opening Gadget Mart KM7', url: 'https://www.instagram.com/reel/CiB8dXatZL1/?utm_source=ig_web_button_share_sheet' },
      { label: 'Anniversary 21th Gadget Mart', url: 'https://www.instagram.com/reel/CoRl_OAr-dJ/?igsh=MXVyYXNxdGc1d3d5aw%3D%3D' }
    ]
  },
  {
    id: 'proj-csr',
    title: 'Sustainable Rural Empowerment Program',
    role: 'CSR & Community Development Program Lead',
    company: 'Hasnur Group',
    period: 'Volunteer',
    metrics: ['38 children empowered', '3 farming collectives established', 'ISO 26000 compliant'],
    description: 'Designed and deployed early community development protocols (calistung educational modules, agricultural networks) to enable village-level economic autonomy.',
    details: [
      'Instructed and monitored educational programs for 38 youth with a success threshold of >80% achieving baseline literacy and counting standards.',
      'Assisted 3 localized farmer cooperatives in designing market-oriented agricultural sales setups, bypassing exploitative supply chains to lift average incomes.',
      'Constructed detailed social mapping documents to assess needs, aligning outcomes with international standards for corporate social responsibility.'
    ],
    category: 'Sustainability',
    highlight: 'Village Autonomy',
    links: [
      { label: 'Dokumentasi Media Nasional', url: 'https://www.instagram.com/p/BD_KXbHv9Ne/?igsh=YmI2MzZ4ZzczODd2' }
    ]
  },
  {
    id: 'proj-kkn',
    title: 'Kuliah Kerja Nyata (KKN) Lok Baintan',
    role: 'Co-Organizer & Strategic Coordinator',
    company: 'Universitas Lambung Mangkurat',
    period: 'Jul 2021 – Sep 2021',
    metrics: ['Floating Market Community Engagement', 'Regional Content Architecture'],
    description: 'Managed and developed local tourism communication strategies, social mapping, and village digital presence to elevate regional cultural visibility.',
    details: [
      'Executed social-economic mapping and community development campaigns for Lok Baintan floating market residents.',
      'Created content architectures, documenting localized cultural events and floating market life to boost modern tourism.'
    ],
    category: 'Sustainability',
    highlight: 'Floating Market Campaign',
    links: [
      { label: 'Dokumentasi Lokbaintan Inside', url: 'https://www.instagram.com/lokbaintan_inside?igsh=MWxvODU0cjl2azB4aA%3D%3D' }
    ]
  }
];

export const skillsData: SkillCategory[] = [
  {
    title: 'Corporate Communication',
    skills: ['Communication Strategy', 'Stakeholder Engagement', 'Public Information (PPID)', 'Reputation Management', 'Crisis Communication', 'Corporate Messaging', 'Public Relations Strategy', 'Internal & External Communications', 'Press Relations'],
    iconName: 'MessageSquare'
  },
  {
    title: 'Sustainability & ESG',
    skills: ['ESG Reporting', 'Environmental Management (ISO 14001)', 'Occupational Health (ISO 45001)', 'Risk Assessment (ISO 31000)', 'Management Audit (ISO 19011)', 'ISO 26000 CSR Framework', 'Community Development Mapping', 'Stakeholder Socialization'],
    iconName: 'ShieldAlert'
  },
  {
    title: 'Branding & Campaigns',
    skills: ['Political Branding', 'Media Relations', 'Social Listening', 'Press Release Architecture', 'Brand Storytelling', 'Public Campaigns', 'Candidate Positioning', 'Voter Sentiment Intelligence', 'Creative Direction'],
    iconName: 'Sparkles'
  },
  {
    title: 'Digital Marketing & Growth',
    skills: ['Meta Ads Manager', 'Google Ads (SEM/GDN)', 'TikTok & Shopee Shop Algorithms', 'Performance Marketing', 'Google Analytics 4', 'A/B Testing Experiments', 'Conversion Funnels', 'Growth Hacking', 'SEO Strategy', 'Copywriting & Content Pillars'],
    iconName: 'TrendingUp'
  },
  {
    title: 'AI & Technical Stack',
    skills: ['Claude API Integration', 'Prompt Engineering', 'AI-Powered Creative Workflows', 'Video & Audio Generation AI', 'Data-Driven Automatic Reporting', 'ClickUp Workflows', 'Google Workspace Hubs', 'Digital Campaign Automation'],
    iconName: 'Cpu'
  }
];

export const certificationsData: Certification[] = [
  // BSN
  { provider: 'BSN (National Standardization Agency)', name: 'SNI ISO 14001:2015 (Environmental Management System)', year: '2026' },
  { provider: 'BSN (National Standardization Agency)', name: 'SNI ISO 45001:2018 (Occupational Health & Safety)', year: '2026' },
  { provider: 'BSN (National Standardization Agency)', name: 'SNI ISO 19011:2018 (Guidelines for Auditing Management Systems)', year: '2026' },
  { provider: 'BSN (National Standardization Agency)', name: 'SNI ISO 31000 (Risk Management System)', year: '2026' },
  
  // Anthropic / AI
  { provider: 'Anthropic', name: 'Building with the Claude API', year: '2026' },
  { provider: 'Anthropic', name: 'AI Fluency Framework & Foundations', year: '2026' },
  { provider: 'Anthropic', name: 'Claude 101 & Claude Code 101 Certificate', year: '2026' },
  
  // Google
  { provider: 'Google', name: 'Google Business Intelligence Professional', year: '2026' },
  { provider: 'Google', name: 'Google Project Management Professional', year: '2026' },
  { provider: 'Google', name: 'Google AI Essentials', year: '2026' },
  { provider: 'Google', name: 'Google Analytics Advanced Certification', year: '2026' },
  { provider: 'Google', name: 'AI-Powered Performance & Shopping Ads Systems', year: '2026' },
  
  // Meta / Microsoft / Universities
  { provider: 'Meta', name: 'Meta Marketing Analytics Certificate', year: '2026' },
  { provider: 'Microsoft', name: 'Microsoft Public Relations & Communications Associate', year: '2026' },
  { provider: 'Johns Hopkins University', name: 'Advanced Statistics for Data Science', year: '2026' },
  { provider: 'Johns Hopkins University', name: 'Strategic Communications in Technical Organizations', year: '2026' },
  { provider: 'University of California, Irvine', name: 'Corporate Communications Global Program', year: '2026' },
  { provider: 'IESE Business School', name: 'Communicating with Presence & Influence', year: '2026' }
];

export const testimonialsData: Testimonial[] = [
  {
    name: 'H. Taufik Rahman',
    role: 'Member of DPRD Prov. Kalimantan Selatan 2024–2029',
    text: 'Amin transformed our communication layout from standard static statements into a dynamic dialogue with the constituency. His data-driven public sentiment tracking and narrative adaptation achieved a +79% elektabilitas growth and secured our parliamentary seat.',
    impact: '+79% Electability'
  },
  {
    name: 'Bapekom PU Region VII',
    role: 'PPID Public Information Division Liaison',
    text: 'Completing public inquiries under rigid state transparency timelines can be a bottleneck. Amin structured our response systems, linking 10+ sub-functions and delivering a 98% resolution SLA while maintaining complete regulatory compliance under UU KIP.',
    impact: '98% SLA Resolution'
  },
  {
    name: 'Hasnur Group Community Development',
    role: 'CSR & Regional Relations Evaluator',
    text: 'What distinguishes Amin is his strict adherence to metrics. When launching the rural program, he set up concrete benchmarks for youth read/write metrics and guided farmers directly in localized commerce systems. A masterful application of ISO 26000 principles.',
    impact: '3 Farming Collectives'
  }
];

export const educationData = {
  degree: 'Bachelor of Communication Science (S.I.Kom)',
  concentration: 'Advertising & Brand Strategy',
  institution: 'Universitas Lambung Mangkurat, Banjarmasin',
  achievements: [
    'Graduated with honors (GPA: 3.42) in 2023.',
    'Served as Vice Chairman of BEM FISIP ULM (2019-2020), managing major student campaigns and cross-faculty coalitions.',
    'Coordinator of Division PMBM HIMAKOM FISIP ULM (2018-2019), directing strategic community engagement seminars.'
  ]
};
