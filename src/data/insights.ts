import metaAiImg from '@/assets/images/insight-meta-ai.webp'
import appleAiImg from '@/assets/images/insight-apple-ai.webp'
import geminiAiImg from '@/assets/images/insight-gemini-ai.webp'

export interface InsightPost {
  slug: string
  title: string
  category: string
  readTime: string
  excerpt: string
  image: string
  imageAlt: string
  tags: string[]
}

export const insights: InsightPost[] = [
  {
    slug: 'meta-ai-voice-cloning',
    title: "Meta's AI Can Clone Your Voice in Another Language",
    category: 'Artificial Intelligence',
    readTime: '5 min read',
    excerpt:
      "Meta's voice technology replicates your voice and translates it into different languages while preserving your unique vocal characteristics.",
    image: metaAiImg,
    imageAlt: "Meta's AI voice cloning and cross-language translation illustration",
    tags: ['Voice AI', 'Speech Synthesis', 'Machine Learning', 'Meta'],
  },
  {
    slug: 'apple-ai-iphone-features',
    title: 'Apple Unveils AI-Powered iPhone Features',
    category: 'Mobile Technology',
    readTime: '6 min read',
    excerpt:
      'A closer look at on-device AI capabilities in Apple Intelligence, from smart photo editing and real-time translation to privacy-first architecture.',
    image: appleAiImg,
    imageAlt: 'Apple AI-powered iPhone features illustration',
    tags: ['iOS', 'On-Device AI', 'Apple Intelligence', 'Mobile'],
  },
  {
    slug: 'google-gemini-major-upgrade',
    title: "Google's Gemini AI Gets Major Upgrade",
    category: 'Large Language Models',
    readTime: '7 min read',
    excerpt:
      'Exploring enhanced reasoning, native multimodal understanding, extended context, and coding performance across Google’s Gemini upgrade.',
    image: geminiAiImg,
    imageAlt: 'Google Gemini AI major upgrade illustration',
    tags: ['LLM', 'Multimodal AI', 'Google', 'Gemini'],
  },
]
