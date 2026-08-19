import Link from "next/link";
import { getProjects } from "@/lib/projectsData";
import ProjectCard from "@/components/ProjectCard";
import ProfilePhotoFrame from "@/components/ProfilePhotoFrame";
import {
  ArrowRight,
  Terminal,
  Cpu,
  Layers,
  Code2,
  Sparkles,
  ShieldCheck,
  Github,
  Linkedin,
  Flame,
  Zap,
} from "lucide-react";

export default async function HomePage() {
  const allProjects = await getProjects();
  const featuredProjects = allProjects.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-24">
      {/* Hero Section with Photo Beside Name & Credentials */}
      <section className="relative pt-4 md:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left / Top Column: Profile Photo Frame with Orbit Rings */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <ProfilePhotoFrame />
          </div>

          {/* Right / Main Column: Name, Headline, Bio, and Controls */}
          <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111116]/90 border border-neutral-800 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DFFF00] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DFFF00]"></span>
              </span>
              <span className="font-mono text-xs text-neutral-300 tracking-wide uppercase">
                STATUS: <span className="text-[#DFFF00] font-semibold">OPEN TO ROLES & COLLABORATION</span>
              </span>
            </div>

            {/* Name & Role Section */}
            <div className="space-y-2">
              <div className="font-mono text-xs sm:text-sm tracking-widest uppercase text-[#00F0FF] flex items-center justify-center lg:justify-start gap-2">
                <Terminal className="w-4 h-4 text-[#DFFF00]" />
                <span>// FULL STACK & SYSTEMS ARCHITECT</span>
              </div>

              {/* Prominent Name beside photo */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-100 leading-[1.15]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-100 via-[#DFFF00] to-[#00F0FF]">
                  Aditya Krishna Prasad Venna
                </span>
              </h1>

              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-300 tracking-tight">
                Architecting High-Performance Web & AI Systems.
              </h2>
            </div>

            {/* Bio Narrative */}
            <p className="text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto lg:mx-0 font-sans leading-relaxed">
              I engineer resilient full-stack applications, intelligent AI pipelines, and ultra-responsive interfaces.
              Guided by the minimalism of Nothing OS and the precision of cybernetic software architecture.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/projects"
                className="px-6 py-3 rounded-xl font-mono text-xs sm:text-sm font-bold bg-[#DFFF00] text-black shadow-[0_0_20px_rgba(223,255,0,0.4)] hover:shadow-[0_0_30px_rgba(223,255,0,0.6)] hover:scale-[1.02] transition-all duration-300 flex items-center gap-2"
              >
                <span>EXPLORE_PROJECTS()</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl font-mono text-xs sm:text-sm font-semibold bg-[#111116] border border-neutral-700 text-neutral-200 hover:border-[#00F0FF] hover:text-[#00F0FF] hover:shadow-[0_0_20px_rgba(0,240,255,0.25)] transition-all duration-300 flex items-center gap-2"
              >
                <span>INITIALIZE_CONTACT</span>
                <span className="text-[#00F0FF]">→</span>
              </Link>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href="https://github.com/Bashenger"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Repository Profile"
                  className="p-3 rounded-xl bg-[#111116] border border-neutral-800 text-neutral-400 hover:text-neutral-100 hover:border-[#DFFF00]/40 transition-all"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/akpvenna/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-xl bg-[#111116] border border-neutral-800 text-neutral-400 hover:text-neutral-100 hover:border-[#00F0FF]/40 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Metrics / Terminal Specs Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-10">
          <div className="p-4 rounded-xl bg-[#111116]/80 border border-neutral-800/80 backdrop-blur-md">
            <div className="text-xs font-mono text-neutral-500 uppercase flex items-center gap-1.5">
              <Code2 className="w-3 h-3 text-[#DFFF00]" /> CORE_STACK
            </div>
            <div className="text-base font-bold text-neutral-100 mt-1 font-mono">
              Next.js / Node
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#111116]/80 border border-neutral-800/80 backdrop-blur-md">
            <div className="text-xs font-mono text-neutral-500 uppercase flex items-center gap-1.5">
              <Zap className="w-3 h-3 text-[#00F0FF]" /> DEV_PHILOSOPHY
            </div>
            <div className="text-base font-bold text-neutral-100 mt-1 font-mono">
              Zero_Bloat
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#111116]/80 border border-neutral-800/80 backdrop-blur-md">
            <div className="text-xs font-mono text-neutral-500 uppercase flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3 text-[#DFFF00]" /> LATENCY_FOCUS
            </div>
            <div className="text-base font-bold text-neutral-100 mt-1 font-mono">
              Sub-100ms
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#111116]/80 border border-neutral-800/80 backdrop-blur-md">
            <div className="text-xs font-mono text-neutral-500 uppercase flex items-center gap-1.5">
              <Cpu className="w-3 h-3 text-[#00F0FF]" /> AI_WORKFLOWS
            </div>
            <div className="text-base font-bold text-neutral-100 mt-1 font-mono">
              PyTorch / ML
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-800/80 pb-4">
          <div className="space-y-1">
            <div className="font-mono text-xs text-[#DFFF00] tracking-widest uppercase flex items-center gap-2">
              <span>// 03. SELECTED WORK</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-100">
              Featured Engineering Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-xs font-mono text-[#00F0FF] hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>VIEW_ALL_REPOSITORIES ({allProjects.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Philosophy & Architecture Highlights */}
      <section className="p-8 rounded-2xl bg-[#111116]/75 border border-neutral-800/80 backdrop-blur-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#DFFF00]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00F0FF]/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#DFFF00]">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-mono text-sm font-bold text-neutral-200">
              Full-Stack Velocity
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans">
              End-to-end craftsmanship combining Next.js App Router, reactive Node.js APIs, and strict data layer schemas for maximum throughput.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#00F0FF]">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-mono text-sm font-bold text-neutral-200">
              AI & Signal Processing
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans">
              Integrating audio forensics, spectral decomposition, and machine learning models for real-time threat analysis and automation.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-purple-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-mono text-sm font-bold text-neutral-200">
              Cybernetic Aesthetics
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans">
              Industrial dot-matrix minimalism inspired by Nothing OS. Clean typography, AMOLED darkness, and responsive fluid micro-animations.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/about"
          className="group p-5 rounded-xl bg-[#111116]/80 border border-neutral-800/80 hover:border-[#DFFF00]/50 hover:shadow-[0_0_20px_rgba(223,255,0,0.15)] transition-all flex flex-col justify-between h-36"
        >
          <div className="flex justify-between items-start">
            <span className="font-mono text-xs text-[#DFFF00]">01. ABOUT</span>
            <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-[#DFFF00] group-hover:translate-x-1 transition-all" />
          </div>
          <div>
            <h4 className="font-bold text-neutral-200 group-hover:text-neutral-100">
              Biography & Story
            </h4>
            <p className="text-[11px] text-neutral-500 font-mono mt-1">
              Background & Dev Philosophy
            </p>
          </div>
        </Link>

        <Link
          href="/skills"
          className="group p-5 rounded-xl bg-[#111116]/80 border border-neutral-800/80 hover:border-[#00F0FF]/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all flex flex-col justify-between h-36"
        >
          <div className="flex justify-between items-start">
            <span className="font-mono text-xs text-[#00F0FF]">02. SKILLS</span>
            <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-[#00F0FF] group-hover:translate-x-1 transition-all" />
          </div>
          <div>
            <h4 className="font-bold text-neutral-200 group-hover:text-neutral-100">
              Tech Radar & Stack
            </h4>
            <p className="text-[11px] text-neutral-500 font-mono mt-1">
              Full Stack & ML Tools
            </p>
          </div>
        </Link>

        <Link
          href="/achievements"
          className="group p-5 rounded-xl bg-[#111116]/80 border border-neutral-800/80 hover:border-purple-400/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-all flex flex-col justify-between h-36"
        >
          <div className="flex justify-between items-start">
            <span className="font-mono text-xs text-purple-400">04. ACHIEVEMENTS</span>
            <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
          </div>
          <div>
            <h4 className="font-bold text-neutral-200 group-hover:text-neutral-100">
              Certifications & Badges
            </h4>
            <p className="text-[11px] text-neutral-500 font-mono mt-1">
              Milestones & Recognition
            </p>
          </div>
        </Link>

        <Link
          href="/contact"
          className="group p-5 rounded-xl bg-[#111116]/80 border border-neutral-800/80 hover:border-[#DFFF00]/50 hover:shadow-[0_0_20px_rgba(223,255,0,0.15)] transition-all flex flex-col justify-between h-36"
        >
          <div className="flex justify-between items-start">
            <span className="font-mono text-xs text-[#DFFF00]">05. CONTACT</span>
            <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-[#DFFF00] group-hover:translate-x-1 transition-all" />
          </div>
          <div>
            <h4 className="font-bold text-neutral-200 group-hover:text-neutral-100">
              Let&apos;s Connect
            </h4>
            <p className="text-[11px] text-neutral-500 font-mono mt-1">
              Interactive Contact Portal
            </p>
          </div>
        </Link>
      </section>
    </div>
  );
}
