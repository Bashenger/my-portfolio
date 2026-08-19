import Link from "next/link";
import {
  Code,
  Layers,
  Database,
  Wrench,
  Brain,
  Terminal,
  ArrowRight,
  CheckCircle2,
  Cpu,
} from "lucide-react";

export const metadata = {
  title: "02. Skills & Tools | Aditya Krishna Prasad Venna",
  description: "Comprehensive technical skills breakdown categorized by Languages, Full Stack, Databases, Tools, and AI/Automation.",
};

const skillCategories = [
  {
    id: "languages",
    num: "02.1",
    title: "Programming Languages",
    icon: Code,
    color: "#DFFF00",
    skills: [
      { name: "JavaScript (ES6+)", level: 95, exp: "Core Language / Full Stack" },
      { name: "TypeScript", level: 90, exp: "Type-Safe Architecture" },
      { name: "Python", level: 88, exp: "ML / Scripting / FastAPI" },
      { name: "SQL", level: 85, exp: "Relational Queries & Schemas" },
      { name: "C / C++", level: 78, exp: "Systems & Data Structures" },
      { name: "HTML5 / CSS3", level: 96, exp: "Semantic & Modern Layouts" },
    ],
  },
  {
    id: "fullstack",
    num: "02.2",
    title: "Full Stack & Web Engineering",
    icon: Layers,
    color: "#00F0FF",
    skills: [
      { name: "Next.js (App Router / SSR)", level: 94, exp: "Production Framework" },
      { name: "React.js", level: 95, exp: "Hooks, Context, State Machines" },
      { name: "Node.js & Express.js", level: 92, exp: "REST API Microservices" },
      { name: "Tailwind CSS", level: 96, exp: "Design Systems & Cyber Themes" },
      { name: "RESTful Architecture", level: 94, exp: "CRUD, Pagination, Auth" },
      { name: "JWT & Cookie Auth", level: 90, exp: "Secure Session Management" },
    ],
  },
  {
    id: "databases",
    num: "02.3",
    title: "Databases & Data Storage",
    icon: Database,
    color: "#DFFF00",
    skills: [
      { name: "MongoDB & Mongoose", level: 92, exp: "Aggregations & Geospatial" },
      { name: "PostgreSQL", level: 85, exp: "Relational Indexing & Joins" },
      { name: "Redis", level: 80, exp: "In-Memory Caching & Sessions" },
      { name: "Firebase / Firestore", level: 84, exp: "Real-time DB & Cloud Sync" },
    ],
  },
  {
    id: "tools",
    num: "02.4",
    title: "DevOps & Engineering Tools",
    icon: Wrench,
    color: "#00F0FF",
    skills: [
      { name: "Git & GitHub", level: 95, exp: "CI/CD & Version Control" },
      { name: "Docker & Containers", level: 82, exp: "Containerized Deployments" },
      { name: "Linux / Bash Shell", level: 88, exp: "CLI Workflows & Server Admin" },
      { name: "Postman & Insomnia", level: 92, exp: "API Testing & Mock Suites" },
      { name: "Vercel / Cloudflare", level: 90, exp: "Edge Hosting & DNS" },
    ],
  },
  {
    id: "ai-ml",
    num: "02.5",
    title: "AI, Machine Learning & Audio",
    icon: Brain,
    color: "#a855f7",
    skills: [
      { name: "PyTorch & Deep Learning", level: 84, exp: "Neural Models & Audio CNNs" },
      { name: "Librosa (Audio Forensics)", level: 86, exp: "MFCCs & Spectrograms" },
      { name: "FastAPI", level: 90, exp: "Asynchronous ML Serving" },
      { name: "Scikit-Learn & NumPy", level: 85, exp: "Feature Extraction & Data Prep" },
      { name: "Voice Clone Detection", level: 88, exp: "Anti-Scam Forensic Pipelines" },
    ],
  },
];

export default function SkillsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">
      {/* Header */}
      <div className="space-y-3 border-b border-neutral-800/80 pb-6">
        <div className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[#DFFF00]" />
          <span>// 02. TECHNICAL_RADAR</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-100">
          Skills & Technical Arsenal
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 font-sans max-w-2xl">
          An indexed inventory of languages, frameworks, persistence layers, and machine learning tools utilized across production systems.
        </p>
      </div>

      {/* Category Grid */}
      <div className="space-y-10">
        {skillCategories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.id}
              className="p-6 sm:p-8 rounded-2xl bg-[#111116]/85 border border-neutral-800/80 backdrop-blur-xl space-y-6 hover:border-neutral-700 transition-colors"
            >
              {/* Category Title */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800/80 pb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-700 flex items-center justify-center"
                    style={{ color: category.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-neutral-500 uppercase">
                      SECTION {category.num}
                    </span>
                    <h2 className="text-xl font-bold text-neutral-100">
                      {category.title}
                    </h2>
                  </div>
                </div>
                <span className="font-mono text-xs text-neutral-400">
                  {category.skills.length} MODULES
                </span>
              </div>

              {/* Skills List with Cyber Meters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-4 rounded-xl bg-black/40 border border-neutral-800/80 hover:border-neutral-700 transition-all space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-semibold text-neutral-200">
                        {skill.name}
                      </span>
                      <span
                        className="font-mono text-xs font-bold"
                        style={{ color: category.color }}
                      >
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Track */}
                    <div className="w-full h-1.5 rounded-full bg-neutral-800 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${skill.level}%`,
                          backgroundColor: category.color,
                          boxShadow: `0 0 10px ${category.color}80`,
                        }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
                      <span>{skill.exp}</span>
                      <CheckCircle2 className="w-3 h-3 text-neutral-600" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action to Projects */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#111116] border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <div className="font-mono text-xs text-[#DFFF00] tracking-wide">
            EXPLORE_APPLICATION()
          </div>
          <p className="text-sm text-neutral-300">
            See how these technologies power real-world repositories and live products.
          </p>
        </div>
        <Link
          href="/projects"
          className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold bg-[#DFFF00] text-black hover:shadow-[0_0_20px_rgba(223,255,0,0.4)] transition-all flex items-center gap-2"
        >
          <span>VIEW_PROJECTS_SHOWCASE</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
