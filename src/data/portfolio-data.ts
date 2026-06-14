// ============================================================
// Portfolio Data — Edit this file to update all site content
// ============================================================

export const personalInfo = {
  name: "Daniell A",
  tagline: "AI & Data Science Student",
  roles: [
    "Machine Learning Enthusiast",
    "Data Science Intern",
    "AI Developer",
    "Full-Stack Builder",
    "Problem Solver",
  ],
  resumeUrl: "/resume.pdf",
  email: "danielldavid2006@gmail.com",
  linkedin: "https://www.linkedin.com/in/daniell-a-a16820292",
  github: "https://github.com/danielldavid2006-cloud",
};

export const aboutData = {
  summary:
    "AI & Data Science student with a strong foundation in machine learning, data analytics, and programming. I love building intelligent systems — from database chatbots powered by LLMs to real-time computer vision applications. My journey spans deep learning, NLP, generative AI, and full-stack web development, with hands-on internship experience at two tech companies.",
  objective:
    "Eager to contribute technical expertise in an entry-level AI or data-focused role. I'm passionate about transforming raw data into actionable insights and building data-driven, intelligent applications that solve real-world problems.",
  stats: [
    { label: "Projects Completed", value: 5, suffix: "+" },
    { label: "Technologies Learned", value: 20, suffix: "+" },
    { label: "Hackathon Top 30", value: 300, suffix: "+ teams" },
  ],
};

export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export const skillsData: SkillCategory[] = [
  {
    title: "Programming & Databases",
    icon: "code",
    skills: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "PostgreSQL", level: 72 },
      { name: "ChromaDB", level: 68 },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: "brain",
    skills: [
      { name: "Machine Learning", level: 85 },
      { name: "Deep Learning", level: 82 },
      { name: "NLP", level: 80 },
      { name: "Generative AI & LLMs", level: 78 },
      { name: "Computer Vision", level: 75 },
      { name: "RAG & Prompt Engineering", level: 76 },
    ],
  },
  {
    title: "Data Science & Analytics",
    icon: "chart",
    skills: [
      { name: "Pandas & NumPy", level: 90 },
      { name: "Data Visualization", level: 85 },
      { name: "Matplotlib & Seaborn", level: 82 },
      { name: "Statistical Analysis & EDA", level: 80 },
      { name: "Power BI & Tableau", level: 75 },
    ],
  },
  {
    title: "Web Development & Tools",
    icon: "globe",
    skills: [
      { name: "HTML / CSS / JavaScript", level: 80 },
      { name: "React.js", level: 72 },
      { name: "FastAPI & Streamlit", level: 78 },
      { name: "TensorFlow & Keras", level: 80 },
      { name: "Scikit-learn & NLTK", level: 82 },
      { name: "Git & GitHub", level: 78 },
    ],
  },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  category: "ai-ml" | "web" | "data-analytics";
  githubUrl: string;
  liveUrl?: string;
  image: string;
}

export const projectsData: Project[] = [
  {
    id: "liveness-detection",
    title: "Liveness Detection & Identity Verification",
    description:
      "Browser-based facial liveness detection & identity verification simulator using TensorFlow.js and MediaPipe FaceMesh.",
    longDescription:
      "Developed a browser-based facial liveness detection & identity verification simulator using TensorFlow.js and MediaPipe FaceMesh. Features multi-challenge liveness checks (blink, smile, head turn) for real-time authentication.",
    techStack: ["TensorFlow.js", "MediaPipe", "Computer Vision", "JavaScript"],
    category: "ai-ml",
    githubUrl: "https://github.com/danielldavid2006-cloud/liveness-simulator-web",
    image: "/projects/liveness-detection.png",
  },
  {
    id: "face-mask-detection",
    title: "Face Mask Detection System",
    description:
      "Real time face mask detection using MobileNetV2 and OpenCV — 98%+ accuracy.",
    longDescription:
      "Built a real-time face mask detection system using MobileNetV2 and OpenCV, achieving approximately 98%+ accuracy. The model classifies whether a person is wearing a mask in live video feeds.",
    techStack: ["MobileNetV2", "OpenCV", "Deep Learning", "Python"],
    category: "ai-ml",
    githubUrl: "https://github.com/danielldavid2006-cloud/face-mask-detection",
    image: "/projects/face-mask-detection.png",
  },
  {
    id: "medical-chatbot",
    title: "Medical Diagnostic Chatbot",
    description:
      "Diagnostic chatbot system with AI-powered symptom analysis.",
    longDescription:
      "Developed an AI-powered diagnostic chatbot system that analyzes user symptoms and provides preliminary health guidance through natural language processing. Uses NLP to map queries to possible medical conditions.",
    techStack: ["Python", "NLP", "NLTK", "Machine Learning", "Streamlit"],
    category: "ai-ml",
    githubUrl: "https://github.com/danielldavid2006-cloud/Medical-Chatbot-",
    image: "/projects/medical-chatbot.png",
  },
  {
    id: "fish-marketplace",
    title: "Online Fish & Seafood Marketplace",
    description:
      "A full-stack e-commerce website for selling fresh fish and seafood with product catalog, cart, and order processing.",
    longDescription:
      "Built a full-stack e-commerce website for selling fresh fish and seafood products. Integrated product catalog management, cart functionality, and order processing to provide a seamless online purchasing experience.",
    techStack: ["React.js", "JavaScript", "HTML", "CSS", "Node.js"],
    category: "web",
    githubUrl: "https://github.com/danielldavid2006-cloud/fish-marketplace",
    image: "/projects/fish-marketplace.png",
  },
  {
    id: "sales-dashboard",
    title: "Sales Dashboard",
    description:
      "A professional Power BI Sales Dashboard translating complex sales data into clear, interactive visual stories.",
    longDescription:
      "Developed a professional Power BI Sales Dashboard that translated complex sales data into clear, interactive visual stories. Empowered stakeholders with actionable insights through effective KPI tracking and performance analysis.",
    techStack: ["Power BI", "Data Analytics", "SQL", "Excel", "DAX"],
    category: "data-analytics",
    githubUrl: "https://github.com/danielldavid2006-cloud/sales-dashboard",
    image: "/projects/sales-dashboard.png",
  },
];

export interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  type: "internship" | "certification" | "workshop" | "achievement";
  icon?: string;
}

export const experienceData: TimelineItem[] = [
  {
    id: "intern-concern",
    title: "AI & Data Analytics Intern",
    subtitle: "Concern Infotech",
    date: "Feb 2026 – Apr 2026",
    description:
      "Completed a stipend-based AI & Data Analytics Internship, developing dashboards, implementing search features, building chatbots, and integrating APIs to create data-driven and intelligent applications.",
    type: "internship",
  },
  {
    id: "intern-qibr",
    title: "Data Science Intern",
    subtitle: "QIBR Technology",
    date: "Jul 2025 – Nov 2025",
    description:
      "Developed a database chatbot by extracting and normalizing metadata from multiple sources and integrating APIs with an LLM to enable automated, context-aware data retrieval and query handling.",
    type: "internship",
  },
  {
    id: "achievement-hackathon",
    title: "Top 30 — StartupTN Tenkasi Hackathon",
    subtitle: "Team Tech Bytes",
    date: "2025",
    description:
      "Led Team Tech Bytes to secure a Top 30 position out of 300+ teams at the StartupTN Tenkasi Hackathon. Recognized with a Special Mention Award by the District Revenue Officer, Tenkasi District, for innovative excellence.",
    type: "achievement",
  },
];

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  grade: string;
  description: string;
}

export const educationData: EducationItem[] = [
  {
    id: "edu-btech",
    degree: "B.Tech in Artificial Intelligence & Data Science",
    institution: "Jeppiaar Institute of Technology",
    year: "2023 – 2027",
    grade: "CGPA: 7.9",
    description:
      "Specializing in machine learning, deep learning, natural language processing, generative AI, and data analytics. Active participant in hackathons and technical events.",
  },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
