"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { Filter, Layers, Code, Brain, Terminal } from "lucide-react";

export default function ProjectFilter({ initialProjects = [] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    { name: "All", icon: Layers },
    { name: "Full Stack", icon: Code },
    { name: "Web", icon: Terminal },
    { name: "Python/AI", icon: Brain },
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? initialProjects
      : initialProjects.filter(
          (p) =>
            p.category.toLowerCase() === selectedCategory.toLowerCase() ||
            (selectedCategory === "Python/AI" && p.category.includes("Python"))
        );

  const getCount = (catName) => {
    if (catName === "All") return initialProjects.length;
    return initialProjects.filter(
      (p) =>
        p.category.toLowerCase() === catName.toLowerCase() ||
        (catName === "Python/AI" && p.category.includes("Python"))
    ).length;
  };

  return (
    <div className="space-y-8">
      {/* Filter Pill Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-2 bg-[#111116]/80 rounded-2xl border border-neutral-800/80 backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.name;
            const count = getCount(cat.name);

            return (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 flex items-center gap-2 ${
                  isSelected
                    ? "bg-[#DFFF00] text-black font-semibold shadow-[0_0_16px_rgba(223,255,0,0.4)]"
                    : "text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800/60"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.name}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    isSelected
                      ? "bg-black text-[#DFFF00]"
                      : "bg-neutral-800 text-neutral-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Status display */}
        <div className="hidden sm:flex items-center gap-2 px-3 text-xs font-mono text-neutral-400">
          <Filter className="w-3.5 h-3.5 text-[#00F0FF]" />
          <span>SHOWING: {filteredProjects.length} REPOSITORIES</span>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 rounded-2xl bg-[#111116]/40 border border-dashed border-neutral-800 space-y-3">
          <Terminal className="w-10 h-10 text-neutral-600 mx-auto" />
          <h4 className="text-neutral-300 font-mono text-sm font-semibold">
            NO_PROJECTS_FOUND_FOR_QUERY
          </h4>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto font-mono">
            No projects match the selected category filter &quot;{selectedCategory}&quot;.
          </p>
          <button
            onClick={() => setSelectedCategory("All")}
            className="mt-2 px-3 py-1 rounded text-xs font-mono bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/30 hover:bg-[#00F0FF]/20"
          >
            RESET_FILTER()
          </button>
        </div>
      )}
    </div>
  );
}
