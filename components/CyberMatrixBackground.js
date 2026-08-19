"use client";

import { useEffect, useRef } from "react";

export default function CyberMatrixBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates with easing
    let mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      active: false,
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        mouse.targetX = e.touches[0].clientX;
        mouse.targetY = e.touches[0].clientY;
        mouse.active = true;
      }
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("resize", handleResize);

    // 3D Matrix particle system
    const particleCount = Math.min(Math.floor((width * height) / 14000), 85);
    let particles = [];

    const colors = [
      { r: 223, g: 255, b: 0, hex: "#DFFF00" }, // Chartreuse
      { r: 0, g: 240, b: 255, hex: "#00F0FF" }, // Cyber Cyan
      { r: 180, g: 190, b: 200, hex: "#b4bec8" }, // Subtle silver
    ];

    class Particle3D {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = (Math.random() - 0.5) * width * 1.5;
        this.y = (Math.random() - 0.5) * height * 1.5;
        this.z = initial ? Math.random() * 800 + 100 : 900;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.vz = -(Math.random() * 0.8 + 0.3); // Moves forward slowly
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.radius = Math.random() * 1.8 + 1.2;
        this.pulse = Math.random() * Math.PI;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;
        this.pulse += 0.03;

        // Reset if too close or out of bounds
        if (this.z <= 50 || Math.abs(this.x) > width || Math.abs(this.y) > height) {
          this.reset(false);
        }
      }

      getProjection(mouseXOffset, mouseYOffset) {
        // Perspective projection factor
        const fov = 400;
        const scale = fov / (fov + this.z);
        const projX = (this.x + mouseXOffset * 0.05 * (scale * 2)) * scale + width / 2;
        const projY = (this.y + mouseYOffset * 0.05 * (scale * 2)) * scale + height / 2;
        const alpha = Math.min(Math.max((900 - this.z) / 800, 0), 0.85);

        return { x: projX, y: projY, scale, alpha };
      }
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle3D());
      }
    }

    initParticles();

    // Render loop
    const render = () => {
      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      const mouseXOffset = mouse.x - width / 2;
      const mouseYOffset = mouse.y - height / 2;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle Cyber Dot Matrix Background Grid
      const gridSize = 40;
      const dotRadius = 0.8;
      ctx.fillStyle = "rgba(255, 255, 255, 0.035)";
      
      const startX = (mouseXOffset * 0.02) % gridSize;
      const startY = (mouseYOffset * 0.02) % gridSize;

      for (let x = startX; x < width; x += gridSize) {
        for (let y = startY; y < height; y += gridSize) {
          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Update & project 3D particles
      const projections = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update();
        const proj = p.getProjection(mouseXOffset, mouseYOffset);
        projections.push({ particle: p, proj });
      }

      // 3. Draw inter-particle constellation lines
      const maxDistance = 120;
      for (let i = 0; i < projections.length; i++) {
        const p1 = projections[i];
        if (p1.proj.x < -50 || p1.proj.x > width + 50 || p1.proj.y < -50 || p1.proj.y > height + 50) continue;

        for (let j = i + 1; j < projections.length; j++) {
          const p2 = projections[j];
          const dx = p1.proj.x - p2.proj.x;
          const dy = p1.proj.y - p2.proj.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const lineAlpha = (1 - dist / maxDistance) * 0.25 * Math.min(p1.proj.alpha, p2.proj.alpha);
            ctx.beginPath();
            ctx.strokeStyle =
              p1.particle.color.hex === "#DFFF00"
                ? `rgba(223, 255, 0, ${lineAlpha})`
                : `rgba(0, 240, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(p1.proj.x, p1.proj.y);
            ctx.lineTo(p2.proj.x, p2.proj.y);
            ctx.stroke();
          }
        }

        // Draw interactive line to mouse if near
        const dMouseX = p1.proj.x - mouse.x;
        const dMouseY = p1.proj.y - mouse.y;
        const distMouse = Math.sqrt(dMouseX * dMouseX + dMouseY * dMouseY);

        if (distMouse < 140 && mouse.active) {
          const mouseLineAlpha = (1 - distMouse / 140) * 0.35 * p1.proj.alpha;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 240, 255, ${mouseLineAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(p1.proj.x, p1.proj.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // 4. Draw glowing nodes
      for (let i = 0; i < projections.length; i++) {
        const { particle, proj } = projections[i];
        if (proj.x < -20 || proj.x > width + 20 || proj.y < -20 || proj.y > height + 20) continue;

        const pulseScale = Math.sin(particle.pulse) * 0.2 + 1;
        const r = particle.radius * proj.scale * pulseScale;

        // Outer glow
        const glowGradient = ctx.createRadialGradient(
          proj.x,
          proj.y,
          0,
          proj.x,
          proj.y,
          r * 4
        );
        glowGradient.addColorStop(
          0,
          `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${proj.alpha * 0.6})`
        );
        glowGradient.addColorStop(
          1,
          `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, 0)`
        );

        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, r * 4, 0, Math.PI * 2);
        ctx.fill();

        // Solid core
        ctx.fillStyle = `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${proj.alpha})`;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, Math.max(r, 0.8), 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="cyber-matrix-canvas"
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none w-full h-full bg-[#070709]"
    />
  );
}
