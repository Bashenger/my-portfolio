import { getProjects } from "@/lib/projectsData";
import ProjectFilter from "@/components/ProjectFilter";
import { FolderGit2, Terminal, Sparkles, ExternalLink, Github } from "lucide-react";

export const metadata = {
  title: "03. Projects Showcase | Aditya Krishna Prasad Venna",
  description: "Server-rendered portfolio showcase of full-stack web platforms, machine learning systems, and developer tools.",
};

export default async function ProjectsPage() {
  // SSR Data Fetching (Server Component)
  const projects = await getProjects();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      {/* Header with Server Component Info */}
      <div className="space-y-4 border-b border-neutral-800/80 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-mono text-xs text-[#DFFF00] tracking-widest uppercase flex items-center gap-2">
            <FolderGit2 className="w-4 h-4" />
            <span>// 03. REPOSITORY_SHOWCASE</span>
          </div>
          <div className="px-3 py-1 rounded-full bg-[#111116] border border-neutral-800 text-[11px] font-mono text-neutral-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse"></span>
            <span>RENDER_MODE: SERVER-SIDE (SSR)</span>
          </div>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-100">
          Projects & Code Repositories
        </h1>

        <p className="text-sm sm:text-base text-neutral-400 font-sans max-w-2xl">
          An curated collection of real-world production platforms, automated ML pipelines, and full-stack web systems. Filter by domain or explore dynamic architectural breakdowns.
        </p>

        <div className="flex items-center gap-3 pt-2">
          <a
            href="https://github.com/Bashenger"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#00F0FF] hover:underline"
          >
            <Github className="w-3.5 h-3.5" />
            <span>VISIT_GITHUB_PROFILE (@Bashenger - Aditya Krishna Prasad Venna)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Client Filter Component with SSR Pre-populated Data */}
      <ProjectFilter initialProjects={projects} />
    </div>
  );
}
