export type CustomTechIconId =
  | "rest-api"
  | "generative-ai"
  | "agentic-ai"
  | "antigravity"
  | "aws"
  | "groq";

export interface TechItem {
  id: string;
  name: string;
  /** Verified Devicon or Simple Icons SVG URL (original brand colors). */
  iconUrl?: string;
  /** Custom inline SVG icon ID for conceptual/new technologies without a Devicon asset. */
  customIcon?: CustomTechIconId;
  /** Optional subtle width tweak for wide wordmarks (e.g. AWS, npm). */
  wide?: boolean;
  /** Invert black monochrome icons in dark mode so they remain crisp. */
  invertOnDark?: boolean;
}

export interface TechCategory {
  id: string;
  index: string;
  label: string;
  /** Independent loop duration in seconds (slower/faster per row). */
  durationSeconds: number;
  /** How many times to repeat the base set per half-track so ultra-wide screens never show a gap. */
  repeatPerHalf: number;
  items: TechItem[];
}

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const SIMPLE = "https://cdn.simpleicons.org";

export const TECH_STACK_ROWS: TechCategory[] = [
  {
    id: "languages",
    index: "01",
    label: "Languages",
    durationSeconds: 28,
    repeatPerHalf: 3,
    items: [
      { id: "java", name: "Java", iconUrl: `${DEVICON}/java/java-original.svg` },
      { id: "javascript", name: "JavaScript", iconUrl: `${DEVICON}/javascript/javascript-original.svg` },
      { id: "typescript", name: "TypeScript", iconUrl: `${DEVICON}/typescript/typescript-original.svg` },
      { id: "python", name: "Python", iconUrl: `${DEVICON}/python/python-original.svg` },
      { id: "c", name: "C", iconUrl: `${DEVICON}/c/c-original.svg` },
    ],
  },
  {
    id: "frontend",
    index: "02",
    label: "Frontend",
    durationSeconds: 33,
    repeatPerHalf: 3,
    items: [
      { id: "html5", name: "HTML5", iconUrl: `${DEVICON}/html5/html5-original.svg` },
      { id: "css3", name: "CSS3", iconUrl: `${DEVICON}/css3/css3-original.svg` },
      { id: "react", name: "React", iconUrl: `${DEVICON}/react/react-original.svg` },
      { id: "nextjs", name: "Next.js", iconUrl: `${DEVICON}/nextjs/nextjs-original.svg`, invertOnDark: true },
      { id: "tailwindcss", name: "Tailwind CSS", iconUrl: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
      { id: "bootstrap", name: "Bootstrap", iconUrl: `${DEVICON}/bootstrap/bootstrap-original.svg` },
      { id: "shopify", name: "Shopify Liquid", iconUrl: `${SIMPLE}/shopify/7AB55C` },
    ],
  },
  {
    id: "backend",
    index: "03",
    label: "Backend & APIs",
    durationSeconds: 36,
    repeatPerHalf: 3,
    items: [
      { id: "nodejs", name: "Node.js", iconUrl: `${DEVICON}/nodejs/nodejs-original.svg` },
      { id: "express", name: "Express.js", iconUrl: `${DEVICON}/express/express-original.svg`, invertOnDark: true },
      { id: "fastapi", name: "FastAPI", iconUrl: `${DEVICON}/fastapi/fastapi-original.svg` },
      { id: "rest-api", name: "REST API", customIcon: "rest-api" },
      { id: "cloudinary", name: "Cloudinary", iconUrl: `${SIMPLE}/cloudinary/3448C5` },
      { id: "socketio", name: "Socket.IO", iconUrl: `${DEVICON}/socketio/socketio-original.svg`, invertOnDark: true },
    ],
  },
  {
    id: "database",
    index: "04",
    label: "Database & ORM",
    durationSeconds: 30,
    repeatPerHalf: 3,
    items: [
      { id: "mongodb", name: "MongoDB", iconUrl: `${DEVICON}/mongodb/mongodb-original.svg` },
      { id: "postgresql", name: "PostgreSQL", iconUrl: `${DEVICON}/postgresql/postgresql-original.svg` },
      { id: "redis", name: "Redis", iconUrl: `${DEVICON}/redis/redis-original.svg` },
      { id: "mysql", name: "MySQL", iconUrl: `${DEVICON}/mysql/mysql-original.svg` },
      { id: "prisma", name: "Prisma", iconUrl: `${DEVICON}/prisma/prisma-original.svg`, invertOnDark: true },
      { id: "neon", name: "Neon", iconUrl: `${SIMPLE}/neon/00E599` },
    ],
  },
  {
    id: "ai",
    index: "05",
    label: "AI & Agentic AI",
    durationSeconds: 26,
    repeatPerHalf: 5,
    items: [
      { id: "generative-ai", name: "Generative AI", customIcon: "generative-ai" },
      { id: "agentic-ai", name: "Agentic AI", customIcon: "agentic-ai" },
      { id: "claude", name: "Claude", iconUrl: `${SIMPLE}/claude/D97757` },
    ],
  },
  {
    id: "cloud",
    index: "06",
    label: "Deployment & Cloud",
    durationSeconds: 34,
    repeatPerHalf: 3,
    items: [
      {
        id: "aws",
        name: "AWS",
        customIcon: "aws",
        wide: true,
      },
      { id: "vercel", name: "Vercel", iconUrl: `${DEVICON}/vercel/vercel-original.svg`, invertOnDark: true },
      { id: "netlify", name: "Netlify", iconUrl: `${DEVICON}/netlify/netlify-original.svg` },
      { id: "render", name: "Render", iconUrl: `${SIMPLE}/render/46E3B7` },
      { id: "cloudflare", name: "Cloudflare", iconUrl: `${DEVICON}/cloudflare/cloudflare-original.svg` },
      { id: "githubactions", name: "GitHub Actions", iconUrl: `${DEVICON}/githubactions/githubactions-original.svg` },
    ],
  },
  {
    id: "tools",
    index: "07",
    label: "Developer Tools",
    durationSeconds: 38,
    repeatPerHalf: 2,
    items: [
      { id: "git", name: "Git", iconUrl: `${DEVICON}/git/git-original.svg` },
      { id: "github", name: "GitHub", iconUrl: `${DEVICON}/github/github-original.svg`, invertOnDark: true },
      { id: "vscode", name: "VS Code", iconUrl: `${DEVICON}/vscode/vscode-original.svg` },
      { id: "figma", name: "Figma", iconUrl: `${DEVICON}/figma/figma-original.svg` },
      { id: "canva", name: "Canva", iconUrl: `${DEVICON}/canva/canva-original.svg` },
      { id: "postman", name: "Postman", iconUrl: `${DEVICON}/postman/postman-original.svg` },
      { id: "vite", name: "Vite", iconUrl: `${DEVICON}/vitejs/vitejs-original.svg` },
      {
        id: "npm",
        name: "npm",
        iconUrl: `${DEVICON}/npm/npm-original-wordmark.svg`,
        wide: true,
      },
      { id: "antigravity", name: "Antigravity", customIcon: "antigravity" },
    ],
  },
];

/**
 * Extra tech items used exclusively by the Projects section so we can display
 * exact project technology labels without modifying the Skills marquee rows.
 */
export const PROJECT_TECH_ITEMS: TechItem[] = [
  { id: "reactjs", name: "React.js", iconUrl: `${DEVICON}/react/react-original.svg` },
  { id: "mongodb-atlas", name: "MongoDB Atlas", iconUrl: `${DEVICON}/mongodb/mongodb-original.svg` },
  { id: "rest-apis", name: "REST APIs", customIcon: "rest-api" },
  { id: "clerk", name: "Clerk", iconUrl: `${SIMPLE}/clerk/6C47FF` },
  { id: "gemini", name: "Google Gemini API", iconUrl: `${SIMPLE}/googlegemini/8E75B2` },
  { id: "apify", name: "Apify", iconUrl: `${SIMPLE}/apify/00A86B` },
  { id: "groq", name: "Groq API", customIcon: "groq" },
  { id: "razorpay", name: "Razorpay", iconUrl: `${SIMPLE}/razorpay/3395FF` },
  { id: "pwa", name: "PWA", iconUrl: `${SIMPLE}/pwa/5A0FC8` },
  { id: "jwt", name: "JWT", iconUrl: `${SIMPLE}/jsonwebtokens/D63AFF` },
  { id: "supabase", name: "Supabase", iconUrl: `${DEVICON}/supabase/supabase-original.svg` },
];
