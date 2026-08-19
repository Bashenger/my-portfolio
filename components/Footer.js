import Link from "next/link";
import { Github, Linkedin, Terminal, ArrowUpRight, Cpu } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-neutral-800/80 bg-[#070709]/90 backdrop-blur-md mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: System Identity */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded bg-[#111116] border border-neutral-700 flex items-center justify-center">
                <Cpu className="w-3.5 h-3.5 text-[#DFFF00]" />
              </div>
              <span className="font-mono text-sm font-semibold tracking-wider text-neutral-100">
                ADITYA KRISHNA PRASAD VENNA <span className="text-[#00F0FF]">PORTFOLIO_OS</span>
              </span>
            </div>
            <p className="text-sm text-neutral-400 max-w-md leading-relaxed font-sans">
              Engineered with modern Next.js App Router, Tailwind CSS, and Nothing OS-inspired Cyber-Minimalism. High performance, zero bloat, pure AMOLED aesthetics.
            </p>
            <div className="flex items-center gap-4 text-xs font-mono text-neutral-500 pt-2">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#DFFF00] animate-ping inline-block"></span>
                <span className="w-2 h-2 rounded-full bg-[#DFFF00] inline-block -ml-3.5"></span>
                LATENCY: 12ms
              </span>
              <span>//</span>
              <span>LOCATION: BENGALURU, IN</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <div className="font-mono text-xs text-[#DFFF00] tracking-widest uppercase flex items-center gap-2">
              <span>// INDEX</span>
            </div>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <Link href="/about" className="text-neutral-400 hover:text-[#00F0FF] transition-colors">
                  01. About Me
                </Link>
              </li>
              <li>
                <Link href="/skills" className="text-neutral-400 hover:text-[#00F0FF] transition-colors">
                  02. Skills & Stack
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-neutral-400 hover:text-[#00F0FF] transition-colors">
                  03. Project Showcase
                </Link>
              </li>
              <li>
                <Link href="/achievements" className="text-neutral-400 hover:text-[#00F0FF] transition-colors">
                  04. Achievements
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-neutral-400 hover:text-[#00F0FF] transition-colors">
                  05. Contact Interface
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Network & Socials */}
          <div className="space-y-3">
            <div className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase">
              // NETWORK
            </div>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <a
                  href="https://github.com/Bashenger"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between text-neutral-400 hover:text-neutral-100 transition-colors"
                >
                  <span className="flex items-center gap-1.5">
                    <Github className="w-3.5 h-3.5 text-[#DFFF00]" /> GitHub
                  </span>
                  <ArrowUpRight className="w-3 h-3 group-hover:text-[#00F0FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/akpvenna/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between text-neutral-400 hover:text-neutral-100 transition-colors"
                >
                  <span className="flex items-center gap-1.5">
                    <Linkedin className="w-3.5 h-3.5 text-[#00F0FF]" /> LinkedIn
                  </span>
                  <ArrowUpRight className="w-3 h-3 group-hover:text-[#00F0FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            © {currentYear} ADITYA KRISHNA PRASAD VENNA. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF]"></span>
            <span>BUILD: v2.4.0-CYBER-MATRIX</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
