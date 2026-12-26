import {
  siAmazonwebservices,
  siCss3,
  siExpress,
  siFigma,
  siFlask,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siKeras,
  siMongodb,
  siNodedotjs,
  siNumpy,
  siOpencv,
  siPandas,
  siPostgresql,
  siPython,
  siReact,
  siScikitlearn,
  siTensorflow,
  type SimpleIcon,
} from 'simple-icons'

export type MultiColorMark = 'python' | 'figma'

export interface SkillItem {
  name: string
  icon?: SimpleIcon
  /** Optional custom color override when official hex is too dark on graphite */
  color?: string
  /** Authentic multi-color SVG mark where Simple Icons only exposes a single fill */
  multiColor?: MultiColorMark
  /** Render the official dark-ink logo on a subtle light pill for contrast */
  lightBadge?: boolean
  /** Fallback Lucide glyph for conceptual skills without a single brand logo */
  lucideGlyph?: 'rest'
}

export interface SkillCategory {
  id: string
  index: string
  title: string
  description: string
  skills: SkillItem[]
  capabilities: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai-ml',
    index: '01',
    title: 'AI & Machine Learning',
    description:
      'Building intelligent systems that learn from data, process visual input, and support practical predictions.',
    skills: [
      { name: 'Python', icon: siPython, multiColor: 'python' },
      { name: 'TensorFlow', icon: siTensorflow },
      { name: 'Keras', icon: siKeras },
      { name: 'OpenCV', icon: siOpencv },
      { name: 'Scikit-learn', icon: siScikitlearn },
      { name: 'NumPy', icon: siNumpy, color: '#4DABCF' },
      { name: 'Pandas', icon: siPandas, lightBadge: true },
      { name: 'Flask', icon: siFlask, lightBadge: true },
    ],
    capabilities: [
      'Real-time face detection and recognition',
      'Classification and prediction models',
      'Data preprocessing and feature engineering',
      'Model optimization and deployment',
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Development',
    description:
      'Crafting responsive, cross-browser, and performant user interfaces with modern web standards.',
    skills: [
      { name: 'HTML5', icon: siHtml5 },
      { name: 'CSS3', icon: siCss3 },
      { name: 'JavaScript', icon: siJavascript },
      { name: 'React', icon: siReact },
    ],
    capabilities: [
      'Fully responsive web applications',
      'Cross-browser compatible interfaces',
      'Performance-optimized pages',
      'API integration and dynamic content',
    ],
  },
  {
    id: 'tools',
    index: '03',
    title: 'Tools & Platforms',
    description:
      'Development workflow, version control, cloud platforms, and design collaboration tools.',
    skills: [
      { name: 'Git', icon: siGit },
      { name: 'GitHub', icon: siGithub, lightBadge: true },
      { name: 'AWS', icon: siAmazonwebservices, lightBadge: true },
      { name: 'Figma', icon: siFigma, multiColor: 'figma' },
    ],
    capabilities: [
      'Git-based workflow and CI/CD pipelines',
      'Cloud hosting and serverless architecture',
      'Design-to-code handoff and collaboration',
      'Agile development methodologies',
    ],
  },
  {
    id: 'backend-databases',
    index: '04',
    title: 'Backend Development & Databases',
    description:
      'Building typed APIs, relational and document data models, and structured server-side workflows.',
    skills: [
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'Express.js', icon: siExpress, lightBadge: true },
      { name: 'MongoDB', icon: siMongodb },
      { name: 'PostgreSQL', icon: siPostgresql, color: '#6FA3D6' },
      { name: 'REST APIs', lucideGlyph: 'rest' },
    ],
    capabilities: [
      'RESTful API design and integration',
      'Schema modeling with PostgreSQL and MongoDB',
      'Request validation and structured error handling',
      'Separation of API, database, and client layers',
    ],
  },
]
