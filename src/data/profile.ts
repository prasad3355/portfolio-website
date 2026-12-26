import prasadProfile from '@/assets/images/prasad-profile.webp'

export interface SocialLink {
  label: string
  href: string
  handle: string
  kind: 'github' | 'linkedin' | 'email'
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
  location: string
  cgpa: string
  progress: string
}

export interface StatItem {
  value: string
  label: string
}

export const profile = {
  name: 'Prasad Swain',
  firstName: 'Prasad',
  lastName: 'Swain',
  role: 'Software Developer',
  tagline: 'AI/ML Engineer · Web Developer',
  shortBio:
    'Computer Science Engineering student building intelligent systems with Machine Learning and crafting modern, responsive web experiences.',
  location: 'Berhampur, Odisha, India',
  email: 'prasad456434@gmail.com',
  avatar: prasadProfile,
  avatarAlt: 'Portrait of Prasad Swain',
  story: [
    "I'm a Computer Science Engineering student at NIST University, Berhampur, pursuing my B.Tech (2023–2027) with a focus on creating intelligent systems that solve real-world problems.",
    'My work brings together machine learning and modern web development — from computer vision models built with Python and OpenCV to responsive, performant interfaces built with React and TypeScript.',
    'As a Google Campus Ambassador and active community contributor, I believe in learning by building, teaching by sharing, and approaching every project with the same standard: make it work, make it right, make it matter.',
  ],
  specialties: [
    {
      title: 'Machine Learning',
      description: 'Models that learn from data and support practical prediction and classification tasks.',
    },
    {
      title: 'Computer Vision',
      description: 'Real-time visual processing and neural network pipelines with OpenCV and TensorFlow.',
    },
    {
      title: 'Web Development',
      description: 'Responsive, performant web applications crafted with modern frontend technologies.',
    },
    {
      title: 'UI/UX Design',
      description: 'Clean, accessible user interfaces with careful attention to hierarchy and detail.',
    },
  ],
  education: {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'NIST University',
    period: '2023 – 2027',
    location: 'Berhampur, Odisha',
    cgpa: '7.7/10',
    progress: '7th Semester Completed',
  } satisfies EducationItem,
  stats: [
    { value: '15+', label: 'Projects' },
    { value: '3+', label: 'Internships' },
    { value: '7.7/10', label: 'CGPA' },
    { value: '2027', label: 'Graduation' },
  ] satisfies StatItem[],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/prasad3355',
      handle: 'github.com/prasad3355',
      kind: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/prasad-swain-768503319/',
      handle: 'in/prasad-swain-768503319',
      kind: 'linkedin',
    },
    {
      label: 'Email',
      href: 'mailto:prasad456434@gmail.com',
      handle: 'prasad456434@gmail.com',
      kind: 'email',
    },
  ] satisfies SocialLink[],
}
