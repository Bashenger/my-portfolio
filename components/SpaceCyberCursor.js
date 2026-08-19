"use client";

import { useEffect, useState, useRef } from "react";

export default function SpaceCyberCursor() {
  const [mounted, setMounted] = useState(false);
  const [hasCustomIcon, setHasCustomIcon] = useState(false);
  const [customIconSrc, setCustomIconSrc] = useState("/cursor-icon.png");

  const cursorRingRef = useRef(null);
  const cursorCanvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check if custom cursor image exists in public folder
    const img = new Image();
    img.src = "/cursor-icon.png";
    img.onload = () => {
      setHasCustomIcon(true);
      setCustomIconSrc("/cursor-icon.png");
    };
    img.onerror = () => {
      const img2 = new Image();
      img2.src = "/cursor.png";
      img2.onload = () => {
        setHasCustomIcon(true);
        setCustomIconSrc("/cursor.png");
      };
      img2.onerror = () => {
        const img3 = new Image();
        img3.src = "/cursor.svg";
        img3.onload = () => {
          setHasCustomIcon(true);
          setCustomIconSrc("/cursor.svg");
        };
        img3.onerror = () => setHasCustomIcon(false);
      };
    };

    setMounted(true);

    const ring = cursorRingRef.current;
    const canvas = cursorCanvasRef.current;
    if (!canvas || !ring) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let mouse = {
      x: -200,
      y: -200,
      targetX: -200,
      targetY: -200,
      isHovering: false,
      isClicking: false,
    };
    let ringPos = { x: -200, y: -200, scale: 1, angle: 0 };
    let particles = [];
    let ripples = [];

    const handlePointerMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;

      if (mouse.x < 0) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        ringPos.x = e.clientX;
        ringPos.y = e.clientY;
      }

      // Add stardust particle trail on movement
      if (Math.random() > 0.35) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8 - 0.25,
          alpha: 0.85,
          size: Math.random() * 2 + 1,
          color: Math.random() > 0.5 ? "#DFFF00" : "#00F0FF",
        });
      }

      // Check if hovering interactive elements
      const target = e.target;
      if (
        target &&
        (target.tagName === "A" ||
          target.tagName === "BUTTON" ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.closest("a") ||
          target.closest("button") ||
          target.closest(".cyber-glass-hover") ||
          target.closest(".group") ||
          target.classList?.contains("cursor-pointer") ||
          target.closest(".cursor-pointer"))
      ) {
        mouse.isHovering = true;
      } else {
        mouse.isHovering = false;
      }
    };

    const handlePointerDown = (e) => {
      mouse.isClicking = true;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 4,
        maxRadius: 42,
        alpha: 0.9,
        color: mouse.isHovering ? "#DFFF00" : "#00F0FF",
      });
    };

    const handlePointerUp = () => {
      mouse.isClicking = false;
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    handleResize();

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("resize", handleResize);

    const render = () => {
      if (mouse.targetX >= 0) {
        // Smooth lerp
        mouse.x += (mouse.targetX - mouse.x) * 0.45;
        mouse.y += (mouse.targetY - mouse.y) * 0.45;

        ringPos.x += (mouse.targetX - ringPos.x) * 0.2;
        ringPos.y += (mouse.targetY - ringPos.y) * 0.2;
        ringPos.angle += mouse.isHovering ? 0.08 : 0.025;

        const targetScale = mouse.isClicking ? 0.8 : mouse.isHovering ? 1.6 : 1;
        ringPos.scale += (targetScale - ringPos.scale) * 0.2;

        // Position DOM orbital ring
        ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) rotate(${ringPos.angle}rad) scale(${ringPos.scale})`;
        ring.style.borderColor = mouse.isHovering
          ? "rgba(223, 255, 0, 0.9)"
          : "rgba(0, 240, 255, 0.7)";
        ring.style.boxShadow = mouse.isHovering
          ? "0 0 22px rgba(223, 255, 0, 0.45), inset 0 0 10px rgba(223, 255, 0, 0.2)"
          : "0 0 15px rgba(0, 240, 255, 0.25)";
        ring.style.opacity = "1";
      }

      // Render Canvas Trails & Ripples
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw stardust particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.025;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle =
          p.color === "#DFFF00"
            ? `rgba(223, 255, 0, ${p.alpha})`
            : `rgba(0, 240, 255, ${p.alpha})`;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.fill();
      }

      // Draw cosmic ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.4;
        r.alpha -= 0.045;

        if (r.alpha <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle =
          r.color === "#DFFF00"
            ? `rgba(223, 255, 0, ${r.alpha})`
            : `rgba(0, 240, 255, ${r.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius * 0.6, 0, Math.PI * 2);
        ctx.setLineDash([3, 4]);
        ctx.strokeStyle = `rgba(255, 255, 255, ${r.alpha * 0.7})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden select-none">
      {/* Particle trail canvas */}
      <canvas
        ref={cursorCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Outer Orbit Reticle Ring with Satellites */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-cyan-400/70 pointer-events-none transition-[width,height,border-color] duration-150 ease-out flex items-center justify-center opacity-0"
        style={{
          willChange: "transform",
        }}
      >
        {/* Orbital satellite markers */}
        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#DFFF00] shadow-[0_0_8px_#DFFF00]" />
        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
        <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/80" />
        <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/80" />

        {/* Center custom image icon if provided */}
        {hasCustomIcon && (
          <img
            src={customIconSrc}
            alt="Cursor Icon"
            className="w-5 h-5 object-contain filter drop-shadow-[0_0_8px_#00F0FF] pointer-events-none select-none"
          />
        )}
      </div>
    </div>
  );
}
