export interface ExperienceItem {
  id: string
  role: string
  organization: string
  duration: string
  current?: boolean
  summary: string
  highlights: string[]
  tags: string[]
}

export const experiences: ExperienceItem[] = [
  {
    id: 'google-campus-ambassador',
    role: 'Google Campus Ambassador',
    organization: 'Google',
    duration: 'Oct 2025 – Present',
    current: true,
    summary:
      'Selected as an official Google Campus Ambassador to bridge technology and community at NIST University, leading tech evangelism initiatives and organizing workshops on Google technologies.',
    highlights: [
      'Organize technical workshops and hackathons for 500+ students',
      'Evangelize Google Cloud, Firebase, and Android development platforms',
      'Build and mentor a student developer community focused on practical skills',
      'Collaborate with faculty and industry experts for tech events',
    ],
    tags: ['Leadership', 'Community Building', 'Tech Evangelism', 'Public Speaking'],
  },
  {
    id: 'metabriq-web-intern',
    role: 'Web Development Intern',
    organization: 'Metabriq',
    duration: '2 Months',
    summary:
      'Developed and optimized responsive web applications for enterprise clients, focusing on performance, cross-browser compatibility, and modern JavaScript frameworks.',
    highlights: [
      'Built responsive web applications using React, HTML5, CSS3, and JavaScript ES6+',
      'Integrated RESTful APIs for dynamic content rendering and real-time data updates',
      'Improved page load performance by 40% through code optimization and lazy loading',
      'Ensured cross-browser compatibility across Chrome, Firefox, Safari, and Edge',
      'Implemented modern UI patterns including infinite scroll and skeleton loaders',
    ],
    tags: ['React', 'JavaScript', 'REST APIs', 'Responsive Design', 'Performance'],
  },
  {
    id: 'cttc-ml-intern',
    role: 'Machine Learning Intern',
    organization: 'CTTC, Bhubaneswar',
    duration: '1 Month (Summer)',
    summary:
      'Gained hands-on experience developing and training machine learning models on real-world datasets, covering preprocessing, feature engineering, evaluation, and deployment pipelines.',
    highlights: [
      'Developed ML classification models achieving 85%+ accuracy on test datasets',
      'Performed data preprocessing: cleaning, normalization, and feature extraction',
      'Implemented algorithms using TensorFlow, Keras, and Scikit-learn libraries',
      'Analyzed and visualized dataset patterns using Pandas, NumPy, and Matplotlib',
      'Collaborated on real-world AI/ML problem-solving with industry mentors',
    ],
    tags: ['Python', 'TensorFlow', 'Machine Learning', 'Data Analysis', 'Model Training'],
  },
  {
    id: 'nrc-social-media',
    role: 'Social Media Handler',
    organization: 'NRC, NIST University',
    duration: 'March 2025 – Present',
    current: true,
    summary:
      'Managing digital presence and content strategy for the NIST Robotics Club (NRC), covering major robotics events including Robo War and Robo Race.',
    highlights: [
      'Increased social media engagement by 60% through strategic content planning',
      'Created promotional graphics, videos, and copy for robotics competitions',
      'Managed Instagram, Facebook, and LinkedIn presence for 1000+ followers',
      'Coordinated with event teams for real-time updates and live coverage',
    ],
    tags: ['Content Strategy', 'Social Media', 'Graphic Design', 'Community Management'],
  },
]
