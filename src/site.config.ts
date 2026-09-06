/**
 * ────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — single source of truth
 * ────────────────────────────────────────────────────────────────────────────
 *  Edit this file to make the portfolio your own. Every identity, link,
 *  SEO string, nav entry, and content list is read from here.
 *
 *  After cloning:
 *    1. Update `identity`, `contact`, `assets`, and `socials` below.
 *    2. Edit `seo` defaults and `nav` items.
 *    3. Replace `experiences`, `projects`, `hackathons`, `research`.
 *
 *  Runtime-only values (API keys, etc.) still live in `.env.local`.
 * ────────────────────────────────────────────────────────────────────────────
 */

export type SocialPlatform =
  | "twitter"
  | "github"
  | "linkedin"
  | "leetcode"
  | "tryhackme"
  | "codeforces"
  | "medium"
  | "substack";

export const siteConfig = {
  // ── Identity ──────────────────────────────────────────────────────────────
  identity: {
    name: "C Sai Prathyun Gupta",
    firstName: "Prathyun",
    title: "AI/ML & Full-Stack Engineer",
    tagline: "AI/ML & Full-Stack Engineer",
    bio: "AI/ML and full-stack engineer specializing in GenAI, LLMs, RAG, and agentic AI systems. I build production-ready applications with scalable backends and responsive user experiences.",
    age: "21",
    intros: [
      "AI/ML Engineer",
      "Full-Stack Developer",
      "GenAI Builder",
      "Open Source Contributor",
    ],
  },

  // ── Contact & URL ─────────────────────────────────────────────────────────
  contact: {
    email: "saiprathyun85@gmail.com",
    url: "https://saiprathyun.dev",
    calUrl: "",
    resumeUrl: "/prathyun-resume.pdf",
  },

  // ── Assets (Local hosting) ────────────────────────────────────────────────
  assetsUrl: "",
  assets: {
    ogImage: "/default-image.webp",
    blogOgImage: "/default-image-blogs.webp",
    favicon: "/favicon.png",
    banner: "/banner.jpg",
  },

  // ── Socials (platform → username + url) ───────────────────────────────────
  // Set empty username/url to disable rendering on the hero section.
  socials: {
    twitter: {
      label: "Twitter",
      username: "prathyun333",
      url: "https://x.com/prathyun333",
    },
    github: {
      label: "Github",
      username: "Gupta-02",
      url: "https://github.com/Gupta-02",
    },
    linkedin: {
      label: "LinkedIn",
      username: "c-sai-prathyun-gupta-817758314",
      url: "https://www.linkedin.com/in/c-sai-prathyun-gupta-817758314/",
    },
    medium: {
      label: "Medium",
      username: "saiprathyun85",
      url: "https://medium.com/@saiprathyun85",
    },
    substack: {
      label: "Substack",
      username: "prathyun",
      url: "https://substack.com/@prathyun",
    },
    leetcode: {
      label: "LeetCode",
      username: "",
      url: "",
    },
    tryhackme: {
      label: "TryHackMe",
      username: "",
      url: "",
    },
    codeforces: {
      label: "Codeforces",
      username: "",
      url: "",
    },
  } satisfies Record<SocialPlatform, { label: string; username: string; url: string }>,

  // ── SEO defaults ──────────────────────────────────────────────────────────
  seo: {
    titleTemplate: "%s | C Sai Prathyun Gupta",
    defaultTitle: "C Sai Prathyun Gupta",
    defaultDescription:
      "AI/ML and full-stack engineer portfolio showcasing GenAI, LLM, RAG, agentic AI, and open-source projects.",
    keywords: [
      "C Sai Prathyun Gupta",
      "AI/ML Engineer",
      "Full Stack Developer",
      "Generative AI",
      "LLMs",
      "RAG",
      "LangChain",
      "LangGraph",
      "React",
      "Next.js",
      "TypeScript",
      "Python",
      "Node.js",
      "Open Source",
    ],
    twitterHandle: "",
    locale: "en_US",
    themeColor: "#0B0D0E",
  },

  // ── Navigation ────────────────────────────────────────────────────────────
  nav: [
    { path: "/", name: "About" },
    { path: "/projects", name: "Projects" },
    { path: "/experience", name: "Experience" },
    { path: "/hackathons", name: "Hacks" },
    { path: "/blogs", name: "Blogs" },
  ],

  // ── Content: Experiences ──────────────────────────────────────────────────
  experiences: [
    {
      role: "ECWOC Contributor",
      year: "Jan 2026 - Feb 2026",
      company: "Elite Coders Winter of Code",
      type: "Open-Source",
      location: "Remote",
      responsibility: [
        [
          { text: "Ranked " },
          { text: "2nd among 1,500+ contributors", bold: true },
          { text: " while shipping features across 21 repositories." },
        ],
        [
          { text: "Resolved " },
          { text: "100+ critical bugs", bold: true },
          { text: " across open-source projects, demonstrating systems design and debugging expertise." },
        ],
      ],
      techstacks: ["JavaScript", "TypeScript", "React", "Node.js", "Git", "GitHub"],
    },
    {
      role: "Open Source Contributor",
      company: "GirlScript Summer of Code",
      year: "Jun 2025 - Oct 2025",
      type: "Open-Source",
      location: "Remote",
      responsibility: [
        [
          { text: "Delivered MERN-stack feature enhancements and " },
          { text: "50+ merged pull requests", bold: true },
          { text: " across open-source projects." },
        ],
        [
          { text: "Optimized database queries to achieve a " },
          { text: "25% latency reduction", bold: true },
          { text: " and refactored APIs for scalability." },
        ],
      ],
      techstacks: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs", "GitHub"],
    },
    {
      role: "Super Contributor",
      company: "Hacktoberfest · DigitalOcean",
      year: "Sep 2025 - Oct 2025",
      type: "Open-Source",
      location: "Remote",
      responsibility: [
        [
          { text: "Merged " },
          { text: "8 pull requests", bold: true },
          { text: " into production repositories and resolved 6 critical issues." }
        ],
        [
          { text: "Recognized as a " },
          { text: "Super Contributor", bold: true },
          { text: " for debugging and code quality contributions." }
        ]
      ],
      techstacks: ["JavaScript", "TypeScript", "React", "Node.js", "GitHub"],
    },
  ],

  // ── Content: Projects ─────────────────────────────────────────────────────
  projects: [
    {
      title: "Unsubscribely",
      category: "DeFi · AI Agent Platform",
      description:
        "DeFi subscription management platform where users lock ALGO in escrow smart contracts and an autonomous agent handles payments, cancellations, and on-chain proofs.",
      techstacks: ["TypeScript", "React", "PuyoPy", "Algorand", "Node.js", "Supabase", "Playwright"],
      status: "Live",
      link: "https://www.unsubly.xyz/",
      github: "",
      preview: "/projects/unsubscribely.png",
    },
    {
      title: "Wealth Wise",
      category: "FinTech · Agentic AI Platform",
      description:
        "Full-stack financial advisory platform serving 120+ users with a LangGraph multi-agent system for expense analysis, risk profiling, and personalized recommendations. Its RAG pipeline improved relevance by 35% with sub-1.8s latency.",
      techstacks: ["Python", "React", "Tailwind CSS", "RAG", "LLMs", "LangChain", "PostgreSQL", "Groq API"],
      status: "Live",
      link: "https://wealthwisee.vercel.app/",
      github: "",
      preview: "/projects/wealthwise.png",
    },
    {
      title: "OMEX AI",
      category: "AI · Code Security",
      description:
        "LLM-powered code analysis and security tool used by 50+ developers. Gemini API and Lyzr AI detect 12+ vulnerability classes, improved test coverage by 40%, and deliver a 220ms average response time on Vercel.",
      techstacks: ["React", "Tailwind CSS", "Gemini API", "Lyzr AI", "Node.js", "Express.js", "OAuth", "Vercel"],
      status: "Live",
      link: "https://omex-ai.vercel.app/",
      github: "",
      preview: "/projects/omex-ai.png",
    },
    {
      title: "Zen Notes AI",
      category: "Real-Time Collaboration · AI",
      description:
        "Real-time collaborative notes platform with live multi-cursor editing for 30+ concurrent users and under 150ms sync latency. AI summarization and auto-tagging reduced manual work by 30%.",
      techstacks: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "Liveblocks", "Vercel"],
      status: "Live",
      link: "https://zennotesai.vercel.app/",
      github: "",
      preview: "/projects/zen-notes-ai.png",
    },
  ],

  // ── Content: Hackathons ───────────────────────────────────────────────────
  hackathons: [
    {
      title: "Windsurf Enterprise-Level Hackathon",
      event: "Windsurf",
      year: "2025",
      placement: "Winner",
      college: "",
      body: [
        { text: "Won the Windsurf Enterprise-Level Hackathon by building and presenting an AI-focused software solution." }
      ],
      techstacks: ["AI", "React", "TypeScript", "Node.js"],
    },
    {
      title: "Jupiter Web3 Hackathon",
      event: "Jupiter",
      year: "2025",
      placement: "Runner-Up",
      college: "1x Grant Awarded",
      body: [
        { text: "Finished as runner-up and received " },
        { text: "one grant", bold: true },
        { text: " for the project presented at the Jupiter Web3 Hackathon." }
      ],
      techstacks: ["Web3", "JavaScript", "React", "Node.js"],
    },
  ],

  // ── Additional profile details ───────────────────────────────────────────
  education: [
    {
      institution: "Keshav Memorial Institute of Technology",
      degree: "B.Tech, Computer Science (AI & ML)",
      year: "Oct 2022 - Jul 2026",
      detail: "CGPA: 8.75 · Hyderabad, Telangana, India",
    },
    {
      institution: "Sri Chaitanya Junior College",
      degree: "Secondary Education (Intermediate)",
      year: "Oct 2020 - May 2022",
      detail: "92.7% · Hyderabad, Telangana, India",
    },
  ],
  certifications: [
    "GenAI 101 — Built capstone project as part of the workshop",
    "AI & ML Search with OpenSearch (Elasticsearch + AI/ML)",
  ],
  achievements: [
    "Winner, Windsurf Enterprise-Level Hackathon",
    "Runner-Up, Jupiter Web3 Hackathon (awarded 1x Grant)",
    "Recognized as Super Contributor, Hacktoberfest (DigitalOcean)",
    "124 public repositories, 79 stars, 51 followers, and 6 GitHub achievement badges",
  ],

  // ── Content: Research ─────────────────────────────────────────────────────
  research: [] as Array<{
    title: string;
    year: string;
    authors?: string[];
    venue?: string;
    link?: string;
    description?: string;
  }>,
};

export type SiteConfig = typeof siteConfig;
