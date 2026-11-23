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
};

const COLORS = ["#FFDA78", "#B6C5FF", "#BCEBD5", "#FFD6C1", "#FF8FAB", "#FFFFFF"];

/** Lightweight confetti — fewer particles, shorter life, simple rects only. */
export const ConfettiBurst = ({
  active = true,
  count = 56,
  replayKey = 0,
  withCheer = true,
}: {
  active?: boolean;
  count?: number;
  replayKey?: number;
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
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    if (withCheer) void playBaronCelebrate({ force: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * 0.36;
    const n = Math.min(count, 72);
    const particles: Particle[] = Array.from({ length: n }, (_, i) => {
      const angle = (Math.PI * 2 * i) / n + Math.random() * 0.4;
      const speed = 8 + Math.random() * 14;
      return {
        x: cx + (Math.random() - 0.5) * 80,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 6,
        w: 6 + Math.random() * 8,
        h: 8 + Math.random() * 10,
        color: COLORS[i % COLORS.length],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        life: 1,
      };
    });

    let frame = 0;
    let raf = 0;
    const gravity = 0.34;
    const drag = 0.99;
    const maxFrames = 180;

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;
      for (const p of particles) {
        p.vx *= drag;
        p.vy = p.vy * drag + gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > window.innerHeight + 40) p.life = 0;
        if (p.life <= 0) continue;
        alive += 1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1.1 - p.y / window.innerHeight);
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (alive > 0 && frame < maxFrames) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [active, count, mounted, replayKey, withCheer]);

  if (!mounted || !active) return null;

  return createPortal(
    <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[90]" aria-hidden />,
    document.body,
  );
};
