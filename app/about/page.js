import Link from "next/link";
import ProfilePhotoFrame from "@/components/ProfilePhotoFrame";
import {
  User,
  GraduationCap,
  Terminal,
  Compass,
  Code2,
  Cpu,
  Shield,
  Sparkles,
  ArrowRight,
  Github,
  Linkedin,
} from "lucide-react";

export const metadata = {
  title: "01. About | Aditya Krishna Prasad Venna",
  description: "Background story, education, development philosophy, and core engineering principles.",
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">
      {/* Page Header */}
      <div className="space-y-3 border-b border-neutral-800/80 pb-6">
        <div className="font-mono text-xs text-[#DFFF00] tracking-widest uppercase flex items-center gap-2">
          <User className="w-4 h-4" />
          <span>// 01. PROFILE_MANIFEST</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-100">
          About The Developer
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 font-sans max-w-2xl">
          A deep dive into my journey, core technical philosophy, education, and engineering mindset.
        </p>
      </div>

      {/* Main Bio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Fast Specs Card */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-[#111116]/85 border border-neutral-800/80 backdrop-blur-xl space-y-4">
            <div className="flex justify-center pb-2">
              <ProfilePhotoFrame />
            </div>

            <div className="text-center">
              <h2 className="text-base font-bold text-neutral-100 font-mono">
                ADITYA KRISHNA PRASAD VENNA
              </h2>
              <p className="text-xs font-mono text-[#00F0FF]">
                Full Stack & Systems Engineer
              </p>
            </div>

            <div className="pt-3 border-t border-neutral-800/80 space-y-2 text-xs font-mono">
              <div className="flex justify-between py-1 border-b border-white/[0.04]">
                <span className="text-neutral-500">BASE_LOCATION</span>
                <span className="text-neutral-300">Bengaluru, India</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/[0.04]">
                <span className="text-neutral-500">EXPERTISE</span>
                <span className="text-neutral-300">Next.js, Node, PyTorch</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/[0.04]">
                <span className="text-neutral-500">STATUS</span>
                <span className="text-[#DFFF00] font-semibold">Active & Available</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-neutral-500">DESIGN_LANG</span>
                <span className="text-[#00F0FF]">Cyber-Minimalism</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <a
                href="https://github.com/Bashenger"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 rounded-lg bg-neutral-900 border border-neutral-800 text-xs font-mono text-center text-neutral-300 hover:text-[#DFFF00] hover:border-[#DFFF00]/40 transition-colors flex items-center justify-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/akpvenna/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 rounded-lg bg-neutral-900 border border-neutral-800 text-xs font-mono text-center text-neutral-300 hover:text-[#00F0FF] hover:border-[#00F0FF]/40 transition-colors flex items-center justify-center gap-1.5"
              >
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Right Columns: Story & Narrative */}
        <div className="md:col-span-2 space-y-6">
          <div className="p-7 rounded-2xl bg-[#111116]/85 border border-neutral-800/80 backdrop-blur-xl space-y-4">
            <h2 className="text-xl font-bold text-neutral-100 flex items-center gap-2">
              <span className="text-[#DFFF00] font-mono text-base">01.1</span>
              <span>The Background Story</span>
            </h2>
            
            <div className="space-y-3 text-sm text-neutral-300 leading-relaxed font-sans">
              <p>
                My passion lies at the intersection of full-stack engineering, clean systems design, and applied artificial intelligence. Starting from curiosity about how complex web applications handle state and scale under load, I have developed platforms spanning on-demand service logistics to machine learning voice-clone detection engines.
              </p>
              <p>
                I prioritize writing maintainable, declarative code with zero unnecessary dependencies. I believe software should not only execute fast and reliably on the server but also deliver a visually captivating, sensory-rich experience in the browser.
              </p>
            </div>
          </div>

          {/* Education & Academic Foundation */}
          <div className="p-7 rounded-2xl bg-[#111116]/85 border border-neutral-800/80 backdrop-blur-xl space-y-4">
            <h2 className="text-xl font-bold text-neutral-100 flex items-center gap-2">
              <span className="text-[#00F0FF] font-mono text-base">01.2</span>
              <span>Academic Foundation</span>
            </h2>

            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-xl bg-neutral-900/90 border border-neutral-800 relative">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h4 className="text-sm font-bold text-neutral-100 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#DFFF00]" />
                    <span>Master of Science / Computer Applications</span>
                  </h4>
                  <span className="text-xs font-mono text-[#00F0FF]">
                    CHRIST (Deemed to be University)
                  </span>
                </div>
                <p className="text-xs text-neutral-400 mt-2 font-sans">
                  Specialized in Full Stack Web Engineering, Distributed Database Architectures, Data Structures & Algorithms, and Cloud Systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Engineering Philosophy & Tenets */}
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="font-mono text-xs text-[#DFFF00] tracking-widest uppercase">
            // 01.3 PRINCIPLES
          </div>
          <h2 className="text-2xl font-bold text-neutral-100">
            Development Philosophy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-[#111116]/80 border border-neutral-800/80 hover:border-[#DFFF00]/40 transition-all space-y-3">
            <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#DFFF00]">
              <Code2 className="w-4 h-4" />
            </div>
            <h3 className="font-mono text-sm font-bold text-neutral-100">
              1. Deterministic Architecture
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans">
              Code should be predictable, modular, and self-documenting. Clear separation between data fetching, business logic, and UI presentation layers.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#111116]/80 border border-neutral-800/80 hover:border-[#00F0FF]/40 transition-all space-y-3">
            <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#00F0FF]">
              <Shield className="w-4 h-4" />
            </div>
            <h3 className="font-mono text-sm font-bold text-neutral-100">
              2. Security & Zero-Trust
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans">
              Rigorous input sanitization, JWT authorization safeguards, CORS policies, and rate-limiting baked into every API layer from day one.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#111116]/80 border border-neutral-800/80 hover:border-purple-400/40 transition-all space-y-3">
            <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-purple-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="font-mono text-sm font-bold text-neutral-100">
              3. Cyber Minimalist UI
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans">
              Inspired by the industrial design of Nothing OS. AMOLED deep blacks, high-contrast chartreuse & cyan accents, and fluid 60fps micro-animations.
            </p>
          </div>
        </div>
      </div>

      {/* Next Step Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#111116] border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <div className="font-mono text-xs text-[#00F0FF] tracking-wide">
            CONTINUE_EXPLORATION()
          </div>
          <p className="text-sm text-neutral-300">
            Inspect the technical stack breakdown and categorized tools.
          </p>
        </div>
        <Link
          href="/skills"
          className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold bg-[#00F0FF] text-black hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all flex items-center gap-2"
        >
          <span>PROCEED_TO_SKILLS</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
