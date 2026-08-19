"use client";

import { useState } from "react";

export default function ProfilePhotoFrame() {
  const [imgSrc, setImgSrc] = useState("/profile.jpg");
  const [fallbackStep, setFallbackStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleImageError = () => {
    if (fallbackStep === 0) {
      setImgSrc("/profile.png");
      setFallbackStep(1);
    } else if (fallbackStep === 1) {
      setImgSrc("/avatar.png");
      setFallbackStep(2);
    } else {
      setImgSrc("/avatar.svg");
      setFallbackStep(3);
    }
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group w-full max-w-[280px] sm:max-w-[320px] aspect-square mx-auto lg:mx-0 cursor-pointer select-none"
    >
      {/* Outer Space Planetary Glow */}
      <div
        className="absolute -inset-3 bg-gradient-to-r from-[#DFFF00]/30 via-[#00F0FF]/35 to-purple-500/25 rounded-3xl blur-2xl transition-all duration-500 pointer-events-none"
        style={{
          opacity: isHovered ? 1 : 0.5,
          transform: isHovered ? "scale(1.08)" : "scale(1)",
        }}
      />

      {/* Orbit Rings (Nothing OS / Space Reticle) */}
      <div
        className="absolute -inset-4 border border-dashed border-[#00F0FF]/30 rounded-full animate-spin [animation-duration:30s] pointer-events-none transition-all duration-300"
        style={{
          borderColor: isHovered ? "rgba(0, 240, 255, 0.7)" : "rgba(0, 240, 255, 0.3)",
          boxShadow: isHovered ? "0 0 15px rgba(0, 240, 255, 0.3)" : "none",
        }}
      />
      <div
        className="absolute -inset-7 border border-dotted border-[#DFFF00]/25 rounded-full animate-spin [animation-duration:45s] [animation-direction:reverse] pointer-events-none transition-all duration-300"
        style={{
          borderColor: isHovered ? "rgba(223, 255, 0, 0.6)" : "rgba(223, 255, 0, 0.2)",
        }}
      />

      {/* Main Glass Container */}
      <div
        className="relative w-full h-full rounded-2xl bg-[#111116] border overflow-hidden backdrop-blur-xl transition-all duration-500 flex items-center justify-center p-2.5"
        style={{
          borderColor: isHovered ? "rgba(0, 240, 255, 0.85)" : "rgba(255, 255, 255, 0.08)",
          boxShadow: isHovered
            ? "0 0 35px rgba(0, 240, 255, 0.35), 0 0 70px rgba(223, 255, 0, 0.15)"
            : "0 8px 32px 0 rgba(0, 0, 0, 0.8)",
        }}
      >
        {/* Corner Cyber Brackets */}
        <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-[#DFFF00] z-20 pointer-events-none" />
        <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-[#00F0FF] z-20 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-[#00F0FF] z-20 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-[#DFFF00] z-20 pointer-events-none" />

        {/* Profile Image with Explicit Guaranteed Zoom */}
        <div className="relative w-full h-full rounded-xl overflow-hidden bg-black flex items-center justify-center pointer-events-none">
          <img
            src={imgSrc}
            alt="Aditya Krishna Prasad Venna"
            onError={handleImageError}
            className="w-full h-full object-cover object-center pointer-events-none"
            style={{
              transform: isHovered ? "scale(1.25)" : "scale(1)",
              transition: "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
              willChange: "transform",
            }}
          />
        </div>

        {/* Floating ID badge over image bottom */}
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-[90%] px-3 py-1.5 rounded-lg bg-[#070709]/90 border border-neutral-700/80 backdrop-blur-md flex items-center justify-between text-[10px] font-mono shadow-lg transition-colors pointer-events-none"
          style={{
            borderColor: isHovered ? "rgba(223, 255, 0, 0.7)" : "rgba(255, 255, 255, 0.1)",
          }}
        >
          <span className="flex items-center gap-1.5 text-neutral-200">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DFFF00] animate-pulse"></span>
            SYS_USER // AKPV
          </span>
          <span className="text-[#00F0FF] font-semibold">
            {isHovered ? "ZOOM_ACTIVE" : "VERIFIED"}
          </span>
        </div>
      </div>

      {/* Orbiting Satellite Marker */}
      <div
        className="absolute -top-1 -right-1 z-30 px-2.5 py-0.5 rounded-full bg-[#DFFF00] text-black text-[9px] font-mono font-bold tracking-wider uppercase transition-all duration-300 pointer-events-none"
        style={{
          boxShadow: isHovered ? "0 0 16px #DFFF00" : "0 0 8px rgba(223, 255, 0, 0.6)",
          transform: isHovered ? "scale(1.1)" : "scale(1)",
        }}
      >
        DEV_SPEC
      </div>
    </div>
  );
}
