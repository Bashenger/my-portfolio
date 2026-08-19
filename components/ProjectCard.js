import Link from "next/link";
import { Github, ExternalLink, ArrowRight, Layers, Cpu, Sparkles } from "lucide-react";

export default function ProjectCard({ project }) {
  if (!project) return null;

  const isFullStack = project.category === "Full Stack";
  const isPython = project.category === "Python/AI";

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl bg-[#111116]/85 border border-neutral-800/80 p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_8px_30px_rgba(0,240,255,0.12)] hover:-translate-y-1">
      {/* Top Accent Line / Matrix Dot Accent */}
      <div className="absolute top-0 right-8 -translate-y-1/2 px-2.5 py-0.5 rounded-full text-[10px] font-mono border border-neutral-800 bg-[#070709] text-neutral-400 group-hover:border-[#00F0FF]/40 group-hover:text-[#00F0FF] transition-colors">
        ID: {project.id}
      </div>

      <div className="space-y-4">
        {/* Header: Category Pill & Year */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-md text-xs font-mono font-medium tracking-wide uppercase border ${
              isFullStack
                ? "bg-[#DFFF00]/10 text-[#DFFF00] border-[#DFFF00]/30"
                : isPython
                ? "bg-purple-500/10 text-purple-400 border-purple-500/30"
                : "bg-[#00F0FF]/10 text-[#00F0FF] border-[#00F0FF]/30"
            }`}
          >
            {project.category}
          </span>
          <span className="text-xs font-mono text-neutral-500">
            {project.year || "2024"}
          </span>
        </div>

        {/* Title & Subtitle */}
        <div>
          <Link
            href={`/projects/${project.id}`}
            className="block group-hover:text-[#00F0FF] transition-colors"
          >
            <h3 className="text-xl font-bold text-neutral-100 tracking-tight flex items-center gap-2">
              {project.title}
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#00F0FF]" />
            </h3>
          </Link>
          {project.subtitle && (
            <p className="text-xs font-mono text-neutral-400 mt-1 line-clamp-1">
              {project.subtitle}
            </p>
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-neutral-400 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Quick Highlights / Metrics preview */}
        {project.metrics && (
          <div className="grid grid-cols-2 gap-2 pt-2 pb-1 border-y border-white/[0.04] text-[11px] font-mono">
            {Object.entries(project.metrics).slice(0, 2).map(([key, val]) => (
              <div key={key} className="bg-black/30 px-2.5 py-1 rounded border border-white/[0.03]">
                <span className="text-neutral-500 block uppercase text-[9px]">{key}</span>
                <span className="text-[#DFFF00] font-semibold">{val}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack?.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-neutral-900/90 text-neutral-300 border border-neutral-800 hover:border-neutral-600 transition-colors"
            >
              {tech}
            </span>
          ))}
          {project.techStack?.length > 5 && (
            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-neutral-900 text-neutral-500">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>
      </div>

      {/* Card Footer: Action Links */}
      <div className="pt-6 mt-6 border-t border-neutral-800/80 flex items-center justify-between gap-3">
        <Link
          href={`/projects/${project.id}`}
          className="text-xs font-mono font-medium text-neutral-300 hover:text-[#DFFF00] flex items-center gap-1.5 transition-colors"
        >
          <span>VIEW_BREAKDOWN</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <div className="flex items-center gap-2">
          {project.githubRepo && (
            <a
              href={project.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title}`}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-neutral-100 hover:border-[#00F0FF]/50 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${project.title}`}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-[#DFFF00] hover:border-[#DFFF00]/50 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
