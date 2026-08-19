"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Github, Linkedin, Menu, X, Terminal, ExternalLink } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu upon navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { num: "00", name: "Home", href: "/" },
    { num: "01", name: "About", href: "/about" },
    { num: "02", name: "Skills", href: "/skills" },
    { num: "03", name: "Projects", href: "/projects" },
    { num: "04", name: "Achievements", href: "/achievements" },
    { num: "05", name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#070709]/85 backdrop-blur-xl border-b border-neutral-800/80 shadow-lg shadow-black/40"
          : "bg-[#070709]/40 backdrop-blur-md border-b border-white/[0.04]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand Identity / System Status */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-neutral-100 hover:text-[#DFFF00] transition-colors"
        >
          <div className="w-8 h-8 rounded border border-neutral-700/80 bg-neutral-900/90 flex items-center justify-center group-hover:border-[#DFFF00] group-hover:shadow-[0_0_12px_rgba(223,255,0,0.4)] transition-all duration-300">
            <Terminal className="w-4 h-4 text-[#DFFF00]" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-sm font-semibold tracking-wider text-neutral-100 group-hover:text-[#DFFF00] transition-colors flex items-center gap-1.5">
              ADITYA KRISHNA PRASAD VENNA<span className="text-[#00F0FF]">_</span>
            </span>
            <span className="font-mono text-[10px] text-neutral-500 tracking-widest uppercase">
              SYS::ONLINE <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-pulse"></span>
            </span>
          </div>
        </Link>

        {/* Center: Desktop Numbered Route Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-[#111116]/80 px-3 py-1.5 rounded-full border border-neutral-800/80 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? "bg-[#DFFF00] text-black font-semibold shadow-[0_0_14px_rgba(223,255,0,0.45)]"
                    : "text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800/60"
                }`}
              >
                <span
                  className={`text-[10px] ${
                    isActive ? "text-neutral-900 font-bold" : "text-[#00F0FF]/80"
                  }`}
                >
                  {link.num}.
                </span>
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Social Anchor Links & Action */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/Bashenger"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="w-9 h-9 rounded-lg border border-neutral-800 bg-[#111116] flex items-center justify-center text-neutral-400 hover:text-[#00F0FF] hover:border-[#00F0FF]/50 hover:shadow-[0_0_12px_rgba(0,240,255,0.3)] transition-all duration-300"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/akpvenna/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="w-9 h-9 rounded-lg border border-neutral-800 bg-[#111116] flex items-center justify-center text-neutral-400 hover:text-[#00F0FF] hover:border-[#00F0FF]/50 hover:shadow-[0_0_12px_rgba(0,240,255,0.3)] transition-all duration-300"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <Link
            href="/contact"
            className="px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-neutral-900 border border-neutral-700 text-neutral-200 hover:border-[#DFFF00] hover:text-[#DFFF00] hover:shadow-[0_0_15px_rgba(223,255,0,0.25)] transition-all duration-300"
          >
            HIRE_ME()
          </Link>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href="https://github.com/Bashenger"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-neutral-400 hover:text-[#00F0FF]"
          >
            <Github className="w-4 h-4" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-lg border border-neutral-800 bg-[#111116] text-neutral-300 hover:text-[#DFFF00] hover:border-[#DFFF00]/40 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-neutral-800/80 bg-[#070709]/95 backdrop-blur-2xl px-5 py-6 space-y-3 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2.5 rounded-lg text-sm font-mono flex items-center justify-between transition-all ${
                    isActive
                      ? "bg-[#DFFF00] text-black font-semibold shadow-[0_0_15px_rgba(223,255,0,0.4)]"
                      : "text-neutral-300 hover:bg-neutral-800/60 hover:text-neutral-100"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={isActive ? "text-black" : "text-[#00F0FF]"}>
                      {link.num}.
                    </span>
                    {link.name}
                  </span>
                  {isActive && <span className="text-xs font-bold font-mono">ACTIVE</span>}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Bashenger"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-[#00F0FF]"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/akpvenna/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-[#00F0FF]"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>
            <Link
              href="/contact"
              className="px-3 py-1.5 rounded text-xs font-mono bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/40"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
