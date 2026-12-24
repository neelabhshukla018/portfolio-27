export interface ExperienceItem {
  id: string;
  company: string;
  url?: string;
  location: string;
  role: string;
  duration: string;
  responsibilities: string[];
  verification?: {
    prefix: string;
    label: string;
    url: string;
  };
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score?: string;
  annotation: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubProfileUrl: string;
  accentStyle: "ivory" | "charcoal" | "stone";
  featured?: boolean;
}

export const SITE_CONFIG = {
  name: "Neelabh Shukla",
  role: "Full-Stack Developer",
  greeting: "Hello, I'm",
  signatureWord: "Portfolio.",
  tagline: "Turn Ideas into Designable Real-world Products",
  description:
    "I build modern web applications, explore intelligent AI solutions, and turn ideas into working digital products.",


  email: "neelabhshukla79@gmail.com",
  githubUsername: "neelabhshukla018",
  githubUrl: "https://github.com/neelabhshukla018",
  linkedinUrl: "https://linkedin.com/in/neelabhshukla018",
  leetcodeUsername: "neelabhshukla018",
  leetcodeUrl: "https://leetcode.com/u/neelabhshukla018/",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

export const ABOUT_CONTENT = {
  paragraphs: [
    "I am a Full-Stack Developer who loves turning random ideas into designable, working products.",
    "I am an open-source contributor in GSSoC '26, where I achieved 31st rank among 48K+ participants.",
  ],
  currentlyLearning: {
    label: "Currently learning",
    topic: "DevOps Engineering",
  },
} as const;

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "btech",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Shri Ramswaroop Memorial University",
    location: "Lucknow, UP",
    period: "2024 – 2028",
    score: "CGPA: 8.31 / 10",
    annotation: "current chapter",
  },
  {
    id: "school",
    degree: "Class X – XII (CBSE)",
    institution: "Saraswati Vidya Mandir Sr. Sec. School",
    location: "Sultanpur, UP",
    period: "2021 – 2023",
    score: "82%",
    annotation: "foundations",
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "sira-fabrics",
    company: "Sira Fabrics Pvt. Limited",
    url: "https://lyvn.in/",
    location: "Remote",
    role: "Shopify Developer Intern",
    duration: "July 2026 – October 2026",
    responsibilities: [
      "Enhanced storefront usability and customer experience by customizing Shopify themes, Liquid templates, and responsive UI components.",
      "Reduced API response time by 40% for 20,000 daily users using Redis caching.",

    ],
    tags: ["Shopify", "Liquid", "Responsive UI", "Performance"],
  },
  {
    id: "iitiancraft",
    company: "IITianCraft",
    url: "https://iitiancraft.com/",
    location: "Remote",
    role: "Web Developer Intern",
    duration: "June 2026 – November 2026",
    responsibilities: [
      "Improved storefront performance by fixing issues, optimizing product pages, and refining features",
      "Improved backend reliability by integrating REST APIs and optimizing database operations.",
    ],
    tags: ["Redis", "REST APIs", "Database Optimization", "Backend"],
  },
  {
    id: "gssoc-2026",
    company: "GirlScript Summer of Code (GSSoC '26)",
    location: "Remote · Open Source",
    role: "Top 50 AI Track Contributor",
    duration: "2026 · Issued 1 December 2026",
    responsibilities: [
      "Ranked 31st among the Top 50 AI Track Contributors of GSSoC 2026, a season with more than 55,000 participants worldwide.",
      "Achieved a leaderboard score of 3,913 (Top 3%) with Global Rank #1,147 among 47,924 ranked participants.",
    ],
    verification: {
      prefix: "Earned official certificate and letter of recognition —",
      label: "Verify ID: GSSOC26-AIT-31-FUWC",
      url: "https://gssoc.girlscript.org/verify/GSSOC26-AIT-31-FUWC",
    },
    tags: ["Open Source", "AI Track", "Top 50", "Rank #31", "Top 3%"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    index: "01",
    title: "Languages",
    subtitle: "Core programming & DSA foundations",
    items: ["Java", "JavaScript", "TypeScript", "Python"],
  },
  {
    id: "web",
    index: "02",
    title: "Frontend & Backend",
    subtitle: "Full-stack interfaces, APIs & storefronts",
    items: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Tailwind CSS",
      "Shopify Liquid",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "cloud",
    index: "03",
    title: "Databases, Cloud & Tools",
    subtitle: "Storage, deployment & engineering workflow",
    items: [
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "AWS (EC2, S3, EBS, VPC)",
      "Cloudflare",
      "Render",
      "Vercel",
      "GitHub Actions (CI/CD)",
      "Git",
      "GitHub",
      "VS Code",
      "Antigravity",
    ],
  },
];

export const COMPLEMENTARY_SKILLS = {
  ai: ["Generative AI", "Agentic AI", "API Integration", "Claude"],
  soft: ["Communication", "Teamwork", "Problem-Solving"],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "socialint",
    index: "01",
    name: "SocialInt",
    category: "AI Platform · Analytics",
    tagline: "Sentiment & engagement intelligence",
    description:
      "AI-powered social intelligence platform analyzing social media content for sentiment and engagement.",
    highlights: ["Sentiment Analysis", "Engagement Insights", "AI Pipeline"],
    tech: ["Python", "FastAPI", "React.js", "AI APIs"],
    githubProfileUrl: SITE_CONFIG.githubUrl,
    accentStyle: "charcoal",
    featured: true,
  },
  {
    id: "despire",
    index: "02",
    name: "DeSpire",
    category: "AI Product · Publishing",
    tagline: "Thoughtful AI-assisted blogging",
    description:
      "AI-powered blogging platform for content creation, editing and publishing.",
    highlights: ["Drafting Workflow", "Editorial Editor", "Publishing Flow"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "AI Integration"],
    githubProfileUrl: SITE_CONFIG.githubUrl,
    accentStyle: "ivory",
    featured: true,
  },
  {
    id: "editra",
    index: "03",
    name: "Editra",
    category: "Web Tool · Media",
    tagline: "Modern browser image editing",
    description:
      "Modern image editing web tool with Node.js/React CI workflows.",
    highlights: ["Image Editing", "Responsive Canvas", "CI Workflows"],
    tech: ["React.js", "Node.js", "GitHub Actions", "Tailwind CSS"],
    githubProfileUrl: SITE_CONFIG.githubUrl,
    accentStyle: "stone",
  },
  {
    id: "genviq",
    index: "04",
    name: "Genviq",
    category: "Full-Stack · API Service",
    tagline: "Service-backed web architecture",
    description:
      "Full-stack web application backed by a dedicated REST API service on Render.",
    highlights: ["Dedicated REST API", "Render Hosting", "End-to-End Stack"],
    tech: ["React.js", "Node.js", "REST APIs", "Render"],
    githubProfileUrl: SITE_CONFIG.githubUrl,
    accentStyle: "ivory",
  },
];

export interface CertificateMeta {
  title: string;
  issuer?: string;
  date?: string;
  category?: string;
  note?: string;
}

export interface CertificateItem {
  id: string;
  fileName: string;
  src: string;
  title: string;
  issuer?: string;
  date?: string;
  category?: string;
  note?: string;
}

// Optional metadata overrides keyed by exact filename inside public/certificates/
// Any other image uploaded to public/certificates/ is displayed automatically
// with a clean title derived from its filename.
export const CERTIFICATE_META: Record<string, CertificateMeta> = {
  "Gssoc_26.jpg": {
    title: "GirlScript Summer of Code 2026",
     date: "December 2026",
    
  },
  "smartly.jpg": {
    title: "GSSoC '26 AI Track — Top 50",
    date: "December 2026",
   
  },
  "LOr.jpg": {
    title: "Letter of Recognition",
    date: "December 2026",
    
    
  },
};

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Academics" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export type NavSectionId = (typeof NAV_ITEMS)[number]["id"];
