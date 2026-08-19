import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectById, getProjects } from "@/lib/projectsData";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Cpu,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Database,
  Terminal,
  Activity,
  Calendar,
  Sparkles,
} from "lucide-react";

// Generate dynamic metadata for the project
export async function generateMetadata({ params }) {
  const project = await getProjectById(params.id);
  if (!project) {
    return { title: "Project Not Found | Aditya Krishna Prasad Venna" };
  }
  return {
    title: `${project.title} | Project Architecture`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }) {
  const project = await getProjectById(params.id);

  if (!project) {
    notFound();
  }

  const isFullStack = project.category === "Full Stack";
  const isPython = project.category === "Python/AI";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      {/* Navigation Breadcrumb & Back Action */}
      <div className="flex items-center justify-between">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-neutral-400 hover:text-[#DFFF00] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>RETURN_TO_PROJECTS()</span>
        </Link>
        <span className="font-mono text-xs text-neutral-600">
          SYS_ID // {project.id}
        </span>
      </div>

      {/* Hero Breakdown Header */}
      <div className="p-8 rounded-2xl bg-[#111116]/90 border border-neutral-800 backdrop-blur-xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`px-3 py-1 rounded-md text-xs font-mono font-medium tracking-wide uppercase border ${
                isFullStack
                  ? "bg-[#DFFF00]/10 text-[#DFFF00] border-[#DFFF00]/30"
                  : isPython
                  ? "bg-purple-500/10 text-purple-400 border-purple-500/30"
                  : "bg-[#00F0FF]/10 text-[#00F0FF] border-[#00F0FF]/30"
              }`}
            >
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-md text-xs font-mono bg-neutral-900 border border-neutral-800 text-neutral-400">
              STATUS: {project.status || "Completed"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {project.githubRepo && (
              <a
                href={project.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-xs font-mono text-neutral-200 hover:border-[#00F0FF] hover:text-[#00F0FF] hover:shadow-[0_0_15px_rgba(0,240,255,0.25)] transition-all flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                <span>GITHUB_REPO</span>
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#DFFF00] text-black text-xs font-mono font-bold hover:shadow-[0_0_20px_rgba(223,255,0,0.5)] transition-all flex items-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>LAUNCH_DEMO</span>
              </a>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-neutral-100 tracking-tight">
            {project.title}
          </h1>
          <p className="text-sm sm:text-base font-mono text-[#00F0FF]">
            {project.subtitle}
          </p>
        </div>

        <p className="text-base text-neutral-300 font-sans leading-relaxed pt-2">
          {project.longDescription || project.description}
        </p>

        {/* Dynamic Key Performance Metrics */}
        {project.metrics && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-neutral-800/80">
            {Object.entries(project.metrics).map(([key, val]) => (
              <div
                key={key}
                className="p-3.5 rounded-xl bg-black/40 border border-neutral-800"
              >
                <span className="text-[10px] font-mono text-neutral-500 uppercase block">
                  {key}
                </span>
                <span className="text-lg font-mono font-bold text-[#DFFF00]">
                  {val}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Technical Architecture Breakdown */}
      {project.architecture && (
        <div className="space-y-4">
          <div className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#00F0FF]" />
            <span>// ARCHITECTURE_SPECIFICATIONS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(project.architecture).map(([layer, spec]) => (
              <div
                key={layer}
                className="p-5 rounded-xl bg-[#111116]/80 border border-neutral-800/80 hover:border-neutral-700 transition-all space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase text-neutral-400">
                  <Terminal className="w-3.5 h-3.5 text-[#DFFF00]" />
                  <span>{layer.toUpperCase()} LAYER</span>
                </div>
                <p className="text-sm text-neutral-300 font-sans leading-relaxed">
                  {spec}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Feature Matrix */}
      {project.features && (
        <div className="space-y-4">
          <div className="font-mono text-xs text-[#DFFF00] tracking-widest uppercase flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#DFFF00]" />
            <span>// CORE_ENGINEERING_FEATURES</span>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#111116]/80 border border-neutral-800/80 space-y-3">
            {project.features.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 py-2 border-b border-white/[0.04] last:border-0 text-sm text-neutral-300"
              >
                <CheckCircle2 className="w-4 h-4 text-[#DFFF00] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tech Stack Modules */}
      <div className="space-y-4">
        <div className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase flex items-center gap-2">
          <Database className="w-4 h-4 text-[#00F0FF]" />
          <span>// APPLIED_TECH_STACK</span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {project.techStack?.map((tech) => (
            <div
              key={tech}
              className="px-3.5 py-1.5 rounded-lg bg-[#111116] border border-neutral-700 text-xs font-mono text-neutral-200 hover:border-[#DFFF00]/50 hover:text-[#DFFF00] transition-colors"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          href="/projects"
          className="font-mono text-xs text-neutral-400 hover:text-neutral-100 flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>VIEW_OTHER_REPOSITORIES</span>
        </Link>
        <Link
          href="/contact"
          className="px-6 py-2.5 rounded-xl font-mono text-xs font-bold bg-[#DFFF00] text-black hover:shadow-[0_0_20px_rgba(223,255,0,0.4)] transition-all"
        >
          DISCUSS_THIS_ARCHITECTURE()
        </Link>
      </div>
    </div>
  );
}
