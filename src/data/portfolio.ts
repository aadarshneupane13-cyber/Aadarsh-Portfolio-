export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  name: 'Email' | 'LinkedIn' | 'Instagram' | 'GitHub' | 'Facebook';
  label: string;
  handle: string;
  href: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  url?: string;
  summary: string;
  responsibilities: string[];
}

export interface EducationEntry {
  id: string;
  title: string;
  institution: string;
  detail: string;
  url?: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
}

export interface ShowcaseProject {
  id: string;
  name: string;
  shortMark: string;
  domain: string;
  status: string;
  role: string;
  tagline: string;
  description: string;
  highlights: string[];
  stackOrServices: string[];
  liveUrl?: string;
  liveLabel?: string;
  secondaryUrl?: string;
  image?: string;
  imageFit?: 'cover' | 'contain';
  accentGradient: string;
}

export interface SkillItem {
  name: string;
  level?: 'Beginner' | 'Intermediate';
  note: string;
}

export interface SkillCategory {
  id: 'technology' | 'creative' | 'business';
  title: string;
  subtitle: string;
  accent: string;
  items: SkillItem[];
}

export type GalleryCategory =
  | 'All'
  | 'Photography'
  | 'Cinematic Videos'
  | 'Travel Visuals'
  | 'Behind the Scenes'
  | 'Personal Creative Work';

export interface VisualItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  caption: string;
  image: string;
  isVideo?: boolean;
  runtime?: string;
  layout: 'hero' | 'tall' | 'wide' | 'standard';
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'photography', label: 'Photography', href: '#photography' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROFILE = {
  name: 'Aadarsh Neupane',
  shortName: 'Aadarsh',
  location: 'Butwal, Nepal',
  availability: 'Open to ventures & collaborations',
  headline: "Building Ideas. Creating Experiences. Shaping What's Next.",
  intro:
    "I'm an entrepreneur, technology enthusiast, and creative professional passionate about building meaningful digital products, growing businesses, and creating experiences that connect people.",
  roles: [
    'Entrepreneur',
    'Co-Founder & CCO at Suvakrio Group',
    'Event Organizer & Digital Marketing Manager',
    'Photographer & Videographer',
  ],
  rotatingPrompts: [
    'businesses from early ideas',
    'youth events and live experiences',
    'digital marketing strategies',
    'stories through photography & film',
  ],
  email: 'aadarshneupane13@gmail.com',
  website: 'https://aadarshneupane.com.np/',
  portfolioUrl: 'https://aadarshneupane.vercel.app/',
  portrait: '/images/aadarsh-profile.jpg',
  logo: '/images/aadarsh-logo.png',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    label: 'LinkedIn',
    handle: 'aadarsh-neupane',
    href: 'https://www.linkedin.com/in/aadarsh-neupane-657705418',
  },
  {
    name: 'Instagram',
    label: 'Instagram',
    handle: '@aad_rsh11',
    href: 'https://www.instagram.com/aad_rsh11/',
  },
  {
    name: 'GitHub',
    label: 'GitHub',
    handle: 'aadarshneupane13-cyber',
    href: 'https://github.com/aadarshneupane13-cyber',
  },
  {
    name: 'Facebook',
    label: 'Facebook',
    handle: 'AadarshNeupane.69',
    href: 'https://www.facebook.com/AadarshNeupane.69',
  },
];

export const ABOUT_PILLARS = [
  {
    num: '01',
    title: 'Entrepreneurship & Business Development',
    text: 'Co-founding ventures at Suvakrio Group, shaping commercial strategy, strategic partnerships, and turning early concepts into structured initiatives.',
  },
  {
    num: '02',
    title: 'Technology & Digital Innovation',
    text: 'Pursuing a Bachelor in Information Technology Engineering (BE IT) in Nepal while actively exploring AI tools, Python, and modern web ecosystems.',
  },
  {
    num: '03',
    title: 'Event Management & Digital Marketing',
    text: 'Leading concert and youth event planning, sponsorship coordination, and promotional campaigns that bring real communities together.',
  },
  {
    num: '04',
    title: 'Creative Storytelling',
    text: 'Capturing atmosphere, motion, and human moments through photography, videography, and thoughtful content creation.',
  },
];

export const EXPERIENCE_LIST: ExperienceEntry[] = [
  {
    id: 'suvakrio-group',
    company: 'Suvakrio Group',
    role: 'Co-Founder & Chief Commercial Officer (CCO)',
    period: 'June 2026 – Present',
    location: 'Butwal, Nepal',
    current: true,
    url: 'https://www.suvakrio.com/team/aadarsh-neupane',
    summary:
      'Leading commercial planning, partnership strategy, and venture expansion across Suvakrio Group’s software, EdTech, and digital media initiatives.',
    responsibilities: [
      'Business development and commercial planning',
      'Growth initiatives',
      'New venture development',
      'Strategic partnerships',
    ],
  },
  {
    id: 'event-vibes',
    company: 'Event Vibes',
    role: 'Event Organizer & Digital Marketing Manager',
    period: 'July 2026 – Present',
    location: 'Nepal',
    current: true,
    url: 'https://www.instagram.com/event_vibes___/',
    summary:
      'Orchestrating live concerts and youth cultural experiences while driving digital campaigns, branding, and sponsor relations from concept to showtime.',
    responsibilities: [
      'Concert and youth event organization',
      'Digital marketing campaigns',
      'Sponsorship coordination',
      'Branding and promotional strategy',
      'Event execution',
    ],
  },
];

export const EDUCATION_LIST: EducationEntry[] = [
  {
    id: 'beit',
    title: 'Bachelor in Information Technology Engineering (BE IT)',
    institution: 'Nepal',
    detail: 'Studying software systems, computing infrastructure, and modern technology.',
  },
  {
    id: 'everest',
    title: 'Higher Secondary (+2)',
    institution: 'Everest English Boarding School',
    detail: 'Completed +2 studies in Butwal, Nepal.',
    url: 'https://everest.edu.np/',
  },
  {
    id: 'siddhartha',
    title: 'Secondary Education Examination (SEE)',
    institution: 'Siddhartha English Boarding School',
    detail: 'Completed SEE and participated in Tilottama Municipality child-friendly community initiatives.',
    url: 'https://sebs.edu.np/',
  },
];

export const CERTIFICATIONS_LIST: CertificationEntry[] = [
  {
    id: 'adb-ai',
    title: 'Seizing the Full Potential of AI',
    issuer: 'ADB Institute',
  },
  {
    id: 'tata-cyber',
    title: 'Cybersecurity Analyst Job Simulation',
    issuer: 'Tata · Forage',
  },
  {
    id: 'redbull-sales',
    title: 'On-Premise Sales Job Simulation',
    issuer: 'Red Bull · Forage',
  },
];

export const PROJECTS_LIST: ShowcaseProject[] = [
  {
    id: 'suvakrio-group',
    name: 'Suvakrio Group',
    shortMark: 'SG',
    domain: 'suvakrio.com',
    status: 'Venture',
    role: 'Co-Founder & Chief Commercial Officer (CCO)',
    tagline: 'A Butwal-founded holding company building software, EdTech, and digital ventures in Nepal.',
    description:
      'Suvakrio Group develops its own technology products—including NepEduAI—alongside digital marketing and software solutions for businesses and institutions.',
    highlights: [
      'Commercial planning and multi-venture growth strategy',
      'New venture development across software, AI education, and media',
      'Strategic partnerships and institutional outreach in Nepal',
    ],
    stackOrServices: ['Business Development', 'Commercial Strategy', 'Venture Building', 'Partnerships'],
    liveUrl: 'https://www.suvakrio.com/',
    liveLabel: 'Visit Suvakrio Group',
    secondaryUrl: 'https://www.suvakrio.com/team/aadarsh-neupane',
    image: '/images/suvakrio-logo.svg',
    imageFit: 'contain',
    accentGradient:
      'radial-gradient(65% 85% at 100% 0%, rgba(139, 92, 246, 0.28), transparent 70%), radial-gradient(55% 75% at 0% 100%, rgba(59, 130, 246, 0.22), transparent 70%)',
  },
  {
    id: 'nepeduai',
    name: 'NepEduAI',
    shortMark: 'NE',
    domain: 'nepeduai.com',
    status: 'Live',
    role: 'Co-Founder & CCO (Suvakrio Group)',
    tagline: 'AI learning assistant tailored to Nepal’s SEE and NEB syllabus in Nepali and English.',
    description:
      'Built under Suvakrio Group to make syllabus-aligned AI tutoring, chapter notes, past papers, mock tests, and school management tools accessible to students and schools across Nepal.',
    highlights: [
      'Answers mapped to Nepal’s SEE & NEB syllabus in Nepali and English',
      'Includes chapter notes, past papers, mock tests, and School ERP portals',
      'Commercial positioning, outreach, and growth under Suvakrio Group',
    ],
    stackOrServices: ['AI', 'Next.js', 'Python', 'EdTech'],
    liveUrl: 'https://nepeduai.com/',
    liveLabel: 'Open NepEduAI',
    image: '/images/suvakrio-logo.svg',
    imageFit: 'contain',
    accentGradient:
      'radial-gradient(65% 85% at 100% 0%, rgba(59, 130, 246, 0.30), transparent 70%), radial-gradient(55% 75% at 0% 100%, rgba(139, 92, 246, 0.22), transparent 70%)',
  },
  {
    id: 'suvakriosmm',
    name: 'SuvakrioSMM',
    shortMark: 'SM',
    domain: 'suvakrio.com · digital marketing',
    status: 'Venture',
    role: 'Co-Founder & Commercial Lead',
    tagline: 'Digital marketing and social media growth wing within the Suvakrio ecosystem.',
    description:
      'Focused on helping brands and local initiatives build consistent social presence through creative direction, campaign strategy, content creation, and digital promotion.',
    highlights: [
      'Social media positioning and campaign planning for growing brands',
      'Alignment of visual creative work with commercial marketing goals',
      'Integrated under Suvakrio Group’s marketing and media vertical',
    ],
    stackOrServices: ['Digital Marketing', 'Content Creation', 'Brand Strategy', 'Canva'],
    liveUrl: 'https://www.suvakrio.com/team/aadarsh-neupane',
    liveLabel: 'View on Suvakrio',
    accentGradient:
      'radial-gradient(65% 85% at 100% 0%, rgba(168, 85, 247, 0.26), transparent 70%), radial-gradient(55% 75% at 0% 100%, rgba(96, 165, 250, 0.22), transparent 70%)',
  },
  {
    id: 'event-vibes',
    name: 'Event Vibes',
    shortMark: 'EV',
    domain: 'instagram.com/event_vibes___',
    status: 'Active',
    role: 'Event Organizer & Digital Marketing Manager',
    tagline: 'Concerts, youth events, sponsorship strategy, and high-energy digital campaigns.',
    description:
      'Organizing live music concerts and youth-focused events in Nepal—managing digital promotional rollouts, brand partnerships, sponsorship coordination, and on-ground execution.',
    highlights: [
      'End-to-end concert & youth event planning and live execution',
      'Targeted social media rollout, teaser content, and audience engagement',
      'Sponsorship coordination and brand partner alignment',
    ],
    stackOrServices: ['Event Management', 'Digital Marketing', 'Sponsorships', 'Branding'],
    liveUrl: 'https://www.instagram.com/event_vibes___/',
    liveLabel: 'Event Vibes on Instagram',
    image: '/images/event-vibes-logo-clean.png',
    imageFit: 'contain',
    accentGradient:
      'radial-gradient(65% 85% at 100% 0%, rgba(139, 92, 246, 0.28), transparent 70%), radial-gradient(55% 75% at 0% 100%, rgba(56, 189, 248, 0.22), transparent 70%)',
  },
  {
    id: 'personal-portfolio',
    name: 'Personal Portfolio',
    shortMark: 'AN',
    domain: 'aadarshneupane.com.np',
    status: 'Live',
    role: 'Creator & Developer',
    tagline: 'An editorial digital home uniting business, technology, and visual storytelling.',
    description:
      'Designed and built to communicate my work across entrepreneurship, engineering curiosity, event production, and photography with clean typography and interactive motion.',
    highlights: [
      'Responsive dark editorial architecture with subtle spatial motion',
      'Interactive showcase, timeline, command menu, and visual gallery',
      'Deployed across custom domain and Vercel edge infrastructure',
    ],
    stackOrServices: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://aadarshneupane.com.np/',
    liveLabel: 'Visit Live Portfolio',
    secondaryUrl: 'https://aadarshneupane.vercel.app/',
    image: '/images/aadarsh-profile.jpg',
    imageFit: 'cover',
    accentGradient:
      'radial-gradient(65% 85% at 100% 0%, rgba(99, 102, 241, 0.30), transparent 70%), radial-gradient(55% 75% at 0% 100%, rgba(139, 92, 246, 0.24), transparent 70%)',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'technology',
    title: 'Technology',
    subtitle: 'Foundational programming and practical AI workflow exploration.',
    accent: 'from-blue-500/20 to-violet-500/10',
    items: [
      {
        name: 'Python',
        level: 'Beginner',
        note: 'Core scripting, problem solving, and foundational programming concepts.',
      },
      {
        name: 'AI Tools',
        level: 'Intermediate',
        note: 'Applying modern AI tools for research, productivity, prototyping, and creative workflows.',
      },
    ],
  },
  {
    id: 'creative',
    title: 'Creative',
    subtitle: 'Visual storytelling across camera frames, motion edits, and brand design.',
    accent: 'from-violet-500/20 to-fuchsia-500/10',
    items: [
      {
        name: 'Canva',
        level: 'Intermediate',
        note: 'Designing promotional assets, event visuals, pitch graphics, and social creatives.',
      },
      {
        name: 'Photography',
        note: 'Composing candid moments, travel scenes, portraits, and natural light frames.',
      },
      {
        name: 'Videography',
        note: 'Shooting cinematic reels, event highlights, and behind-the-scenes visual stories.',
      },
      {
        name: 'Content Creation',
        note: 'Crafting engaging narratives across short-form video, visuals, and digital platforms.',
      },
    ],
  },
  {
    id: 'business',
    title: 'Business',
    subtitle: 'Commercial execution, partnerships, live events, and brand communication.',
    accent: 'from-indigo-500/20 to-blue-500/10',
    items: [
      {
        name: 'Event Management',
        note: 'Coordinating concerts, youth events, stage flow, and on-ground logistics.',
      },
      {
        name: 'Sponsorship Coordination',
        note: 'Structuring brand partnerships, sponsor outreach, and value-aligned collaborations.',
      },
      {
        name: 'Business Development',
        note: 'Identifying growth avenues, commercial planning, and early venture execution.',
      },
      {
        name: 'Digital Marketing',
        note: 'Running promotional campaigns, social rollouts, and audience growth strategies.',
      },
      {
        name: 'Communication',
        note: 'Aligning founders, artists, sponsors, and teams with clarity and intent.',
      },
    ],
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Photography',
  'Cinematic Videos',
  'Travel Visuals',
  'Behind the Scenes',
  'Personal Creative Work',
];

export const VISUAL_GALLERY: VisualItem[] = [
  {
    id: 'vis-1',
    title: 'Open Roads & Machines',
    category: 'Photography',
    location: 'Butwal, Nepal',
    caption: 'On the road with two wheels and clear skies—where most new ideas take shape.',
    image: '/images/aadarsh-profile.jpg',
    layout: 'hero',
  },
  {
    id: 'vis-2',
    title: 'Mustang Horizons',
    category: 'Travel Visuals',
    location: 'Mustang, Nepal',
    caption: 'High-altitude silence, windswept ridges, and shifting shadows across the Himalayan valley.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1400&auto=format&fit=crop',
    layout: 'wide',
  },
  {
    id: 'vis-3',
    title: 'Stage Lights & Crowd Energy',
    category: 'Cinematic Videos',
    location: 'Live Concert · Nepal',
    caption: 'Motion reel framing the buildup before curtain call and the roar of a live crowd.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop',
    isVideo: true,
    runtime: '01:45',
    layout: 'tall',
  },
  {
    id: 'vis-4',
    title: 'Backstage Soundcheck',
    category: 'Behind the Scenes',
    location: 'Event Production',
    caption: 'Lighting cues, audio consoles, and the focused calm minutes before doors open.',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop',
    layout: 'standard',
  },
  {
    id: 'vis-5',
    title: 'Through the Viewfinder',
    category: 'Personal Creative Work',
    location: 'Studio & Field',
    caption: 'Framing perspective, shadow, and motion—treating every frame as a quiet story.',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
    isVideo: true,
    runtime: '02:10',
    layout: 'standard',
  },
  {
    id: 'vis-6',
    title: 'Mountain Pass Asphalt',
    category: 'Travel Visuals',
    location: 'Himalayan Foothills',
    caption: 'Long highway stretches and steep switchbacks captured during golden hour rides.',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop',
    layout: 'wide',
  },
  {
    id: 'vis-7',
    title: 'Golden Hour Frame',
    category: 'Photography',
    location: 'Nepal',
    caption: 'Chasing the last warmth of natural light before twilight settles over the hills.',
    image: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=1200&auto=format&fit=crop',
    layout: 'standard',
  },
];
