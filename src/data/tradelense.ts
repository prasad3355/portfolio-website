import {
  siExpress,
  siGooglegemini,
  siNodedotjs,
  siPostgresql,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
  siVitest,
  siZod,
  type SimpleIcon,
} from 'simple-icons'
import tradelenseAnalyticsImg from '@/assets/images/tradelense-analytics.webp'
import tradelenseLandingImg from '@/assets/images/tradelense-landing.webp'
import tradelenseEmptyImg from '@/assets/images/tradelense-empty-state.webp'

export interface CaseStudyTechGroup {
  group: string
  items: {
    name: string
    icon?: SimpleIcon
    lightBadge?: boolean
    note?: string
  }[]
}

export interface CaseStudyScreenshot {
  src: string
  title: string
  caption: string
  alt: string
}

export const tradelenseCaseStudy = {
  title: 'TradeLense',
  subtitle: 'AI-Assisted Trading Journal & Analytics SaaS',
  role: 'Independently designed and developed by Prasad Swain',
  status: 'Active Development — MVP',
  repositoryNote: 'Private Repository (Commercial Product)',
  overview:
    'TradeLense is an AI-assisted trading journal and analytics platform designed to help traders record, analyse, and review their trading performance. It combines structured trade management, performance analytics, and AI-assisted chart data extraction in one platform.',
  problem: [
    'Many traders still track executions across disconnected spreadsheets, broker exports, and raw screenshot folders — making it slow to review consistency and calculate accurate realised performance.',
    'Manual data entry creates friction that causes traders to skip journaling losing trades or overlook mistakes, while unverified AI extraction risks writing inaccurate numerical data straight into a permanent record.',
  ],
  solution: [
    'TradeLense brings trade logging, performance statistics, and chart screenshot review into a single dark-mode workspace built with strict separation between frontend, backend, database, and AI layers.',
    'When a trader uploads a chart screenshot, Google Gemini assists with extracting structured trade fields — and the user always reviews and edits the extracted values before anything is validated and saved.',
  ],
  coreFeatures: [
    {
      title: 'Structured Trade Journal',
      description:
        'Full trade management workflow with add, edit, and delete functionality backed by PostgreSQL.',
    },
    {
      title: 'Trade Performance Dashboard',
      description:
        'Focused analytics view summarising trading performance and historical execution context.',
    },
    {
      title: 'Core Trading Statistics',
      description:
        'Calculates win-rate, total trades, and realised P/L with exact decimal arithmetic.',
    },
    {
      title: 'AI-Assisted Screenshot Extraction',
      description:
        'Uses Google Gemini API to extract candidate trade details directly from uploaded chart screenshots.',
    },
    {
      title: 'Human-in-the-Loop Review',
      description:
        'Extracted fields are presented for review and manual editing before validation and database insertion.',
    },
    {
      title: 'Supabase Authentication',
      description:
        'User authentication and account-scoped access ensuring each trader only accesses their own data.',
    },
    {
      title: 'Compressed Private Screenshot Storage',
      description:
        'Chart images are compressed prior to storage to keep uploads lightweight and reduce storage overhead.',
    },
  ],
  techGroups: [
    {
      group: 'Frontend',
      items: [
        { name: 'React 19', icon: siReact },
        { name: 'TypeScript', icon: siTypescript },
        { name: 'Vite', icon: siVite },
        { name: 'Tailwind CSS 4', icon: siTailwindcss },
      ],
    },
    {
      group: 'Backend',
      items: [
        { name: 'Node.js', icon: siNodedotjs },
        { name: 'Express.js', icon: siExpress, lightBadge: true },
      ],
    },
      {
        group: 'Database & Auth',
        items: [
          { name: 'Supabase', icon: siSupabase },
          { name: 'PostgreSQL', icon: siPostgresql, lightBadge: true },
        ],
      },
    {
      group: 'AI Integration',
      items: [{ name: 'Google Gemini API', icon: siGooglegemini }],
    },
    {
      group: 'Validation, Precision & Testing',
      items: [
        { name: 'Zod', icon: siZod },
        { name: 'decimal.js', note: 'Financial precision' },
        { name: 'Vitest', icon: siVitest },
      ],
    },
  ] as CaseStudyTechGroup[],
  engineeringHighlights: [
    {
      title: 'Structured Trade Data Management',
      description:
        'Organises every trade entry around consistent typed schemas rather than loose text notes, keeping analytics queries predictable and maintainable.',
    },
    {
      title: 'Human Review Before Insertion',
      description:
        'AI extraction never writes blindly to PostgreSQL. Traders review and correct extracted values in the UI before confirming a save.',
    },
    {
      title: 'Schema Validation with Zod',
      description:
        'Extracted payloads and user inputs are validated against strict Zod schemas to catch malformed or incomplete fields before persistence.',
    },
    {
      title: 'Authentication & User-Scoped Data',
      description:
        'Supabase authentication gates access so trade records and stored chart screenshots remain isolated per user account.',
    },
    {
      title: 'Accurate Financial Calculations',
      description:
        'Uses decimal.js instead of native floating-point arithmetic to avoid rounding drift when calculating realised P/L and trading statistics.',
    },
    {
      title: 'Image Compression Before Storage',
      description:
        'Chart screenshots are compressed prior to uploading into private storage, improving upload speed and keeping storage usage efficient.',
    },
    {
      title: 'Clear Layer Separation',
      description:
        'Frontend UI, Express backend API, Supabase/PostgreSQL storage, and Gemini AI integration are cleanly separated to simplify testing and iteration.',
    },
  ],
  screenshots: [
    {
      src: tradelenseAnalyticsImg,
      title: 'Analytics Dashboard (Preview Mode · Sample Data)',
      caption:
        'Performance overview UI rendered in preview mode using sample data (65 closed trades). Figures shown inside the screenshot are illustrative only, not live user statistics. Account identifier redacted for privacy.',
      alt: 'TradeLense analytics dashboard showing performance overview in preview mode with sample data and redacted account header',
    },
    {
      src: tradelenseLandingImg,
      title: 'Product Landing Page (Design Preview)',
      caption:
        'Early landing-page design preview introducing the AI-assisted trading journal concept. Placeholder metrics, ratings, and pricing links visible inside the mockup are design placeholders — not live TradeLense usage statistics, active users, or billing.',
      alt: 'TradeLense landing page design preview hero',
    },
    {
      src: tradelenseEmptyImg,
      title: 'Zero-State Analytics Onboarding',
      caption:
        'Standby view shown before a trader records their first trade, providing a clear call to upload a trade or explore the analytics preview.',
      alt: 'TradeLense analytics zero state showing standby mode and upload first trade button',
    },
  ] satisfies CaseStudyScreenshot[],
  currentStatus: [
    'Active MVP development covering the core trade journal workflow, analytics dashboard, Supabase authentication, screenshot compression, and Gemini-assisted extraction with human review.',
    'Payment processing, commercial billing, subscriptions, and live broker integrations are not part of the current MVP scope.',
    'Source code remains in a private repository as an independent commercial product.',
  ],
  contributions: [
    'Product concept, UX direction, and responsive dark-mode interface design.',
    'Frontend implementation in React 19, TypeScript, Vite, and Tailwind CSS 4.',
    'Backend API architecture using Node.js, Express.js, and Zod validation.',
    'Supabase authentication, PostgreSQL schema design, and private screenshot storage workflow.',
    'Google Gemini API integration with human-in-the-loop extraction review.',
    'Financial calculation accuracy with decimal.js and unit testing setup with Vitest.',
  ],
}
