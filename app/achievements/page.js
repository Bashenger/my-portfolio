import Link from "next/link";
import {
  Award,
  Terminal,
  Trophy,
  ShieldCheck,
  CheckCircle,
  ExternalLink,
  ArrowRight,
  Flame,
  Star,
  Cpu,
} from "lucide-react";

export const metadata = {
  title: "04. Achievements & Badges | Aditya Krishna Prasad Venna",
  description: "Academic honors, hackathons, certifications, and open-source milestones.",
};

const achievementsList = [
  {
    id: "hackathon-1",
    type: "HACKATHON",
    title: "AI Voice Anti-Scam Shield Winner",
    organization: "Cyber Security Hackathon",
    date: "2024",
    highlight: "1st Place / Top Innovation Award",
    description:
      "Engineered real-time acoustic forensic model for instant deepfake voice detection during active call streams, achieving 96.4% classification accuracy.",
    badge: "WINNER",
    badgeColor: "#DFFF00",
  },
  {
    id: "academic-honor",
    type: "ACADEMIC",
    title: "Dean's Merit List & Academic Excellence",
    organization: "CHRIST (Deemed to be University)",
    date: "2023 - 2024",
    highlight: "Top 5% Departmental Percentile",
    description:
      "Consistent academic performance in Advanced Database Architectures, Data Structures & Algorithms, and Distributed Computing systems.",
    badge: "HONORS",
    badgeColor: "#00F0FF",
  },
  {
    id: "fullstack-cert",
    type: "CERTIFICATION",
    title: "Full Stack Software Architecture & Next.js Systems",
    organization: "Professional Web Engineering",
    date: "2024",
    highlight: "Certified Specialist",
    description:
      "Comprehensive mastery over React Server Components, Next.js App Router patterns, Tailwind CSS systems, and REST API microservices.",
    badge: "VERIFIED",
    badgeColor: "#DFFF00",
  },
  {
    id: "ml-cert",
    type: "CERTIFICATION",
    title: "Applied Machine Learning & Signal Processing",
    organization: "Deep Learning Foundations",
    date: "2024",
    highlight: "PyTorch & Audio Forensics",
    description:
      "Specialization covering MFCC audio spectrograms, neural network fine-tuning, convolutional feature maps, and low-latency inference pipelines.",
    badge: "VERIFIED",
    badgeColor: "#a855f7",
  },
  {
    id: "opensource",
    type: "OPEN SOURCE",
    title: "Active Open-Source Contributor",
    organization: "GitHub Open Source Community",
    date: "2023 - 2025",
    highlight: "Multiple Full-Stack Repositories",
    description:
      "Maintained FixMyHome, Paw_Fetch-Match, and various developer tooling utilities with clean git commit history, CI workflows, and documentation.",
    badge: "CONTRIBUTOR",
    badgeColor: "#00F0FF",
  },
];

export default function AchievementsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">
      {/* Header */}
      <div className="space-y-3 border-b border-neutral-800/80 pb-6">
        <div className="font-mono text-xs text-purple-400 tracking-widest uppercase flex items-center gap-2">
          <Award className="w-4 h-4 text-[#DFFF00]" />
          <span>// 04. MILESTONES_&_BADGES</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-100">
          Achievements & Recognition
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 font-sans max-w-2xl">
          A verifiable log of hackathon triumphs, academic awards, technical certifications, and engineering credentials.
        </p>
      </div>

      {/* Grid of Badges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievementsList.map((item) => (
          <div
            key={item.id}
            className="p-6 sm:p-7 rounded-2xl bg-[#111116]/85 border border-neutral-800/80 backdrop-blur-xl hover:border-neutral-700 transition-all flex flex-col justify-between space-y-4 hover:-translate-y-0.5"
          >
            <div className="space-y-3">
              {/* Badge & Date */}
              <div className="flex items-center justify-between">
                <span
                  className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold tracking-wider"
                  style={{
                    backgroundColor: `${item.badgeColor}15`,
                    color: item.badgeColor,
                    border: `1px solid ${item.badgeColor}40`,
                  }}
                >
                  {item.type} :: {item.badge}
                </span>
                <span className="text-xs font-mono text-neutral-500">
                  {item.date}
                </span>
              </div>

              {/* Title & Organization */}
              <div>
                <h3 className="text-lg font-bold text-neutral-100">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-[#00F0FF] mt-0.5">
                  {item.organization}
                </p>
              </div>

              {/* Highlight Pill */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/40 border border-neutral-800 text-xs font-mono text-[#DFFF00]">
                <Star className="w-3 h-3 text-[#DFFF00]" />
                <span>{item.highlight}</span>
              </div>

              {/* Description */}
              <p className="text-xs text-neutral-400 leading-relaxed font-sans pt-1">
                {item.description}
              </p>
            </div>

            {/* Bottom Status line */}
            <div className="pt-4 border-t border-neutral-800/60 flex items-center justify-between text-[11px] font-mono text-neutral-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-[#DFFF00]" /> VERIFIED_RECORD
              </span>
              <span>ID: {item.id}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Next Step Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#111116] border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <div className="font-mono text-xs text-[#00F0FF] tracking-wide">
            COLLABORATE_ON_NEXT_VENTURE()
          </div>
          <p className="text-sm text-neutral-300">
            Have a challenge or high-impact project? Connect directly via the terminal interface.
          </p>
        </div>
        <Link
          href="/contact"
          className="px-5 py-2.5 rounded-xl font-mono text-xs font-bold bg-[#00F0FF] text-black hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all flex items-center gap-2"
        >
          <span>INITIATE_CONTACT</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
