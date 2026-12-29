export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  detailsSlug: string;
  /** Replace with a path under /images/ when real screenshots are ready */
  screenshot?: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  period: string;
  location?: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  score: string;
  period?: string;
}

export interface SkillGroup {
  index: string;
  category: string;
  items: string[];
}

export const portfolio = {
  personal: {
    name: "Sriram Kumar B",
    shortName: "Sriram",
    title: "Full Stack Developer | AI & ML Applications",
    location: "Kovilpatti, Tamil Nadu, India",
    email: "sriramkumar1567@gmail.com",
    phone: "+91 6385219174",
    linkedin: "https://linkedin.com/in/sriram-kumar-a4bb71361",
    github: "https://github.com/sriramkumar5",
    summary:
      "Full Stack Developer focused on building reliable web applications and practical AI/ML workflows — from LLM-powered content pipelines and RAG systems to offline-first speech recognition tools.",
    aboutIntro: [
      "I'm Sriram Kumar, a Full Stack Developer focused on building modern web applications and AI-powered solutions.",
      "I work across frontend development, backend engineering and AI integration, combining practical software development with technologies such as LLMs, RAG and machine learning.",
    ],
    /** Leave empty until a real photo is supplied */
    avatarUrl: "",
  },

  skills: [
    {
      index: "01",
      category: "Frontend",
      items: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3"],
    },
    {
      index: "02",
      category: "Backend & APIs",
      items: ["Python", "FastAPI", "Node.js", "Express", "REST APIs"],
    },
    {
      index: "03",
      category: "AI & Machine Learning",
      items: ["LLMs", "RAG", "OpenAI", "Whisper", "Machine Learning"],
    },
    {
      index: "04",
      category: "Data & Tools",
      items: ["PostgreSQL", "Supabase", "MinIO", "Docker", "Git", "Vercel"],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: "writepanda",
      title: "WritePanda",
      subtitle: "AI Content Repurposing Platform",
      description:
        "An AI-assisted content workflow transforming long-form podcasts and videos into blogs, newsletters, social posts, show notes, timestamps and short clips.",
      problem:
        "Creators and teams spend hours manually turning a single long-form podcast or video into platform-ready written and short-form assets.",
      solution:
        "A unified AI workflow that ingests long-form media and generates structured blogs, newsletters, social posts, show notes, timestamps, and short clip outputs from one source.",
      features: [
        "Automated transcription",
        "Filler-word removal",
        "Animated captions",
        "AI face tracking",
        "SEO title and tag generation",
        "LLM-powered content generation",
        "RAG-based context-relevant outputs",
        "Editing and multi-format export",
        "YouTube publishing workflow",
      ],
      technologies: [
        "React",
        "TypeScript",
        "Python",
        "OpenAI",
        "LLMs",
        "RAG",
        "Machine Learning",
      ],
      liveUrl: "https://writepanda.ai",
      githubUrl: "",
      detailsSlug: "/projects/writepanda",
      screenshot: "/images/writepanda.png",
      featured: true,
    },
    {
      id: "pandascribe",
      title: "PandaScribe",
      subtitle: "Offline Voice-to-Text Application",
      description:
        "An offline-first dictation application with on-device speech recognition, real-time transcription and voice correction commands.",
      problem:
        "Cloud-only dictation tools introduce latency, privacy concerns, and fail when working offline or in low-connectivity environments.",
      solution:
        "An offline-first voice-to-text app combining on-device Whisper speech recognition with real-time transcription, voice correction commands, and AI-assisted cleanup.",
      features: [
        "Offline-first dictation",
        "On-device speech recognition",
        "Real-time transcription",
        "Voice correction commands",
        "AI text cleanup",
        "Context-aware formatting",
        "Privacy-aware local processing",
      ],
      technologies: [
        "React",
        "TypeScript",
        "Python",
        "Whisper",
        "On-device AI",
        "Supabase",
        "Vercel",
      ],
      liveUrl: "https://pandascribe.app",
      githubUrl: "",
      detailsSlug: "/projects/pandascribe",
      screenshot: "/images/pandascribe.jpg",
      featured: true,
    },
  ] satisfies Project[],

  experience: [
    {
      id: "freelance",
      company: "Independent / Freelance",
      role: "Full Stack & AI Developer",
      employmentType: "Freelance",
      period: "Available for Projects",
      highlights: [
        "Building custom full-stack web applications, LLM/RAG workflows, and AI-powered digital products for startups and clients.",
      ],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      id: "msc-cs",
      degree: "M.Sc. Computer Science",
      institution: "PSG College of Arts and Science",
      score: "79.38%",
      period: "Completed",
    },
    {
      id: "bsc-cs",
      degree: "B.Sc. Computer Science",
      institution: "SRNY College of Arts and Science",
      score: "73.6%",
      period: "Completed",
    },
  ] satisfies EducationItem[],

  certifications: ["Full Stack Development Certification"],

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
