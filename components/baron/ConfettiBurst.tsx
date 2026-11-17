"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { playBaronCelebrate } from "@/lib/portal/baron-audio";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rot: number;
  vr: number;
  life: number;
  shape: 0 | 1 | 2;
};

const COLORS = ["#FFDA78", "#B6C5FF", "#BCEBD5", "#FFD6C1", "#FF8FAB", "#7CFFCB", "#FFFFFF", "#FF6B6B", "#4ECDC4", "#FF9F43"];

/** Full-screen canvas confetti that sprays outward then falls — cheer plays with the burst. */
export const ConfettiBurst = ({
  active = true,
  count = 160,
  replayKey = 0,
  withCheer = true,
}: {
  active?: boolean;
  count?: number;
  /** Change to restart the burst. */
  replayKey?: number;
  /** Set false for quiet confetti (no crowd cheer / Yaaay). */
  withCheer?: boolean;
  className?: string;
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    if (!active || !mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Cheer + confetti start together (optional — stretch uses quiet bursts mid-session)
    if (withCheer) void playBaronCelebrate({ force: true });

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const cx = canvas.width * 0.5;
    const cy = canvas.height * 0.36;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.45;
      const speed = 10 + Math.random() * 20;
      const fromTop = i % 5 === 0;
      const fromSide = i % 7 === 0;
      return {
        x: fromTop
          ? Math.random() * canvas.width
          : fromSide
            ? i % 2
              ? 0
              : canvas.width
            : cx + (Math.random() - 0.5) * 90,
        y: fromTop ? -24 : fromSide ? Math.random() * canvas.height * 0.55 : cy,
        vx: fromTop
          ? (Math.random() - 0.5) * 7
          : fromSide
            ? (i % 2 ? -1 : 1) * (8 + Math.random() * 12)
            : Math.cos(angle) * speed,
        vy: fromTop
          ? 3 + Math.random() * 7
          : fromSide
            ? (Math.random() - 0.35) * 10
            : Math.sin(angle) * speed - 8,
        w: 7 + Math.random() * 11,
        h: 9 + Math.random() * 15,
        color: COLORS[i % COLORS.length],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.4,
        life: 1,
        shape: (i % 3) as 0 | 1 | 2,
      };
    });

    let frame = 0;
    let raf = 0;
    const gravity = 0.32;
    const drag = 0.991;

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      for (const p of particles) {
        p.vx *= drag;
        p.vy = p.vy * drag + gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > canvas.height + 50) p.life = 0;
        if (p.life <= 0) continue;
        alive += 1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, Math.min(1, 1.25 - p.y / canvas.height));
        if (p.shape === 1) {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 2) {
          ctx.fillRect(-p.w * 0.2, -p.h * 0.7, p.w * 0.4, p.h * 1.4);
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }
      if (alive > 0 && frame < 420) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [active, count, mounted, replayKey, withCheer]);

  if (!mounted || !active) return null;

  return createPortal(
    <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[90]" aria-hidden />,
    document.body,
  );
};
