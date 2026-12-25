import marketPulseImg from '../assets/project-marketpulse.jpg';
import portfolioImg from '../assets/project-portfolio.jpg';
import vehicleDetectionImg from '../assets/project-vehicle-detection.jpg';

/**
 * CENTRALIZED PROJECTS DATA
 * ------------------------------------------------------------------
 * Update project descriptions, tech stacks, liveUrl, and githubUrl here.
 * Leave liveUrl or githubUrl as empty strings ('') until real links exist.
 * Empty URLs are safely displayed as placeholders with helpful prompts.
 */
/**
 * Returns a safe, non-local external HTTP(S) URL, or '' if empty/invalid/local.
 * Prevents localhost/loopback links from acting as production project links.
 */
export function getValidProjectUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return '';
    }
    const host = parsed.hostname.toLowerCase();
    const isLocalHost =
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '[::1]' ||
      host.endsWith('.local');

    if (isLocalHost) return '';
    return parsed.href;
  } catch {
    return '';
  }
}

export const projectsData = [
  {
    id: 'marketpulse',
    title: 'MarketPulse',
    category: 'Full-Stack Web App',
    status: 'Featured Concept',
    featured: true,
    image: marketPulseImg,
    description:
      'A full-stack web application concept focused on tracking market trends, organizing watchlists, and presenting insights through a clean, responsive dashboard.',
    longDescription:
      'MarketPulse is structured as a full-stack web platform combining a responsive React dashboard with a Node.js and Express.js backend API. It focuses on modular component design, clean data visualization layouts, and structured backend architecture ready for real-time market data sources.',
    highlights: [
      'Responsive dashboard layout with modular glassmorphic KPI cards and chart sections.',
      'Designed around RESTful Express.js endpoints for structured data fetching and filtering.',
      'Clean separation between frontend state management and backend API routes.',
      'Built to be easily connected to MongoDB or MySQL for user watchlists and saved notes.',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    liveUrl: '', // Replace with deployed MarketPulse URL (never use localhost/127.0.0.1)
    githubUrl: '', // Replace with real GitHub repo URL
  },
  {
    id: 'developer-portfolio',
    title: 'Developer Portfolio',
    category: 'Full-Stack Portfolio',
    status: 'Current Build',
    featured: true,
    image: portfolioImg,
    description:
      'Personal responsive developer portfolio featuring glassmorphism, dark/light themes, smooth Framer Motion transitions, and an Express.js contact API.',
    longDescription:
      'This personal portfolio is built with a centralized configuration approach so personal details, skills, education placeholders, and projects can be updated cleanly without hunting through UI components. It pairs a polished React + Vite + Tailwind frontend with a secure Express.js contact backend.',
    highlights: [
      'Single centralized config for personal details, skills, education, and resume summary.',
      'Dark/light theme toggle, scroll reveals, typing animation, and custom desktop cursor.',
      'Accessible contact form with frontend validation and Express.js API integration.',
      'Includes rate limiting, CORS policy, Helmet security headers, and a custom 404 page.',
    ],
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Express.js'],
    liveUrl: 'https://sahilportfolio-opal.vercel.app/', // Replace with deployed Vercel URL
    githubUrl: 'https://github.com/142sahilchaudhary/Portfolio', // Replace with GitHub repository URL
  },
  {
    id: 'ai-vehicle-detection',
    title: 'AI Vehicle Detection System',
    category: 'Frontend & CV Concept',
    status: 'Concept Project',
    featured: 'true',
    image: vehicleDetectionImg,
    description:
      'A frontend interface and live camera-based vehicle detection concept designed to display bounding-box overlays, vehicle counts, and traffic status panels.',
    longDescription:
      'The AI Vehicle Detection System explores how a modern web interface can present real-time computer vision output cleanly. The UI concept pairs a live camera viewport with visual detection bounding boxes, categorized vehicle count summaries, and clear monitoring status indicators.',
    highlights: [
      'Clean monitoring interface designed around live camera feeds and detection overlays.',
      'Categorized vehicle summary layout for cars, trucks, and two-wheelers.',
      'Mobile-friendly dark dashboard aesthetic suited for low-glare monitoring environments.',
      'Structured frontend ready to integrate with a Python/TensorFlow.js detection backend.',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Camera API'],
    liveUrl: '', // Replace with real demo URL when available
    githubUrl: '', // Replace with real GitHub repo URL
  },
];
