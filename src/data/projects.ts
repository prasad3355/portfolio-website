import {
  siExpress,
  siGooglegemini,
  siKeras,
  siMongodb,
  siNodedotjs,
  siOpencv,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTensorflow,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons'
import tradelenseAnalyticsImg from '@/assets/images/tradelense-analytics.webp'
import tradelenseLandingImg from '@/assets/images/tradelense-landing.webp'
import tradelenseEmptyImg from '@/assets/images/tradelense-empty-state.webp'
import jobtrackDashboardImg from '@/assets/images/jobtrack-dashboard.webp'
import faceDetectionImg from '@/assets/images/face-detection.webp'

export type ProjectStatus = 'Active Development (MVP)' | 'Completed' | 'Open Source'

export interface ProjectTech {
  name: string
  icon: SimpleIcon
  color?: string
  twoTonePython?: boolean
  lightBadge?: boolean
}

export interface ProjectScreenshot {
  src: string
  alt: string
  label: string
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  subtitle: string
  category: string
  year?: string
  status: ProjectStatus
  tier: 'primary' | 'secondary' | 'compact'
  isPrivate?: boolean
  image: string
  imageAlt: string
  gallery?: ProjectScreenshot[]
  summary: string
  highlights?: string[]
  techStack: ProjectTech[]
  liveUrl?: string
  codeUrl?: string
  caseStudyUrl?: string
}

export const projects: ProjectItem[] = [
  {
    id: 'tradelense',
    index: '01',
    title: 'TradeLense',
    subtitle: 'AI-Assisted Trading Journal & Analytics SaaS',
    category: 'Commercial SaaS · Private Repository',
    status: 'Active Development (MVP)',
    tier: 'primary',
    isPrivate: true,
    image: tradelenseAnalyticsImg,
    imageAlt: 'TradeLense analytics dashboard showing performance overview in preview mode with sample data',
    gallery: [
      {
        src: tradelenseAnalyticsImg,
        alt: 'TradeLense analytics dashboard in preview mode with sample data',
        label: 'Analytics (Sample Data)',
      },
      {
        src: tradelenseLandingImg,
        alt: 'TradeLense landing page design preview',
        label: 'Landing (Preview)',
      },
      {
        src: tradelenseEmptyImg,
        alt: 'TradeLense analytics standby empty state before trades are recorded',
        label: 'Zero State',
      },
    ],
    summary:
      'An AI-assisted trading journal and analytics platform designed to help traders record, analyse, and review their trading performance — combining structured trade management, performance analytics, and AI-assisted chart screenshot extraction in one workspace.',
    highlights: [
      'Trade journal with add, edit, and delete workflows',
      'Win-rate, total trades, and realised P/L performance statistics',
      'Gemini-assisted chart screenshot extraction with human review before saving',
      'Supabase authentication and compressed screenshot storage',
    ],
    techStack: [
      { name: 'React', icon: siReact },
      { name: 'TypeScript', icon: siTypescript },
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'Express.js', icon: siExpress, lightBadge: true },
      { name: 'Supabase', icon: siSupabase },
      { name: 'PostgreSQL', icon: siPostgresql, color: '#6FA3D6' },
      { name: 'Gemini API', icon: siGooglegemini },
    ],
    caseStudyUrl: '/projects/tradelense',
  },
  {
    id: 'jobtrack',
    index: '02',
    title: 'JobTrack',
    subtitle: 'MERN Job Application Tracking Workspace',
    category: 'Full-Stack Web App · Open Source',
    status: 'Open Source',
    tier: 'secondary',
    image: jobtrackDashboardImg,
    imageAlt: 'JobTrack dashboard showing tracked applications, pipeline breakdown, activity feed, and filterable table',
    summary:
      'A full-stack MERN job application tracker featuring a live MongoDB dashboard, status pipeline breakdown, interview tracking, search and priority filtering, inline status updates, and CSV export.',
    highlights: [
      'Live totals across Applied, Interviews, Selected, and Rejected stages',
      'Pipeline breakdown bar, upcoming interviews panel, and recent activity feed',
      'Searchable, sortable applications table with priority filtering and CSV export',
      'Inline status changes with add, edit, and delete application actions',
    ],
    techStack: [
      { name: 'MongoDB', icon: siMongodb },
      { name: 'Express.js', icon: siExpress, lightBadge: true },
      { name: 'React', icon: siReact },
      { name: 'Node.js', icon: siNodedotjs },
    ],
    codeUrl: 'https://github.com/prasad3355/JobTrack-MERN',
    liveUrl: 'https://jobtrack-frontend-chi.vercel.app/',
  },
  {
    id: 'face-detection-system',
    index: '03',
    title: 'Real-Time Face Detection System',
    subtitle: 'CNN-Powered Computer Vision Pipeline',
    category: 'Computer Vision',
    year: '2025',
    status: 'Completed',
    tier: 'compact',
    image: faceDetectionImg,
    imageAlt: 'Digital wireframe visualization of a real-time face detection system',
    summary:
      'An intelligent face detection system built with Convolutional Neural Networks (CNN) and OpenCV to process live video streams in real time.',
    techStack: [
      { name: 'Python', icon: siPython, twoTonePython: true },
      { name: 'OpenCV', icon: siOpencv },
      { name: 'TensorFlow', icon: siTensorflow },
      { name: 'Keras', icon: siKeras },
    ],
  },
]
