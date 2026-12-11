"use client";

import { useEffect, useRef } from "react";

interface Droplet {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  tone: "rose" | "champagne" | "crimson";
  alpha: number;
}

export function SerumPrismCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let w = 0;
    let h = 0;

    const drops: Droplet[] = Array.from({ length: 20 }, (_, i) => ({
      x: ((i * 173 + 17) % 100) / 100,
      y: ((i * 139 + 41) % 100) / 100,
      r: 42 + (i % 5) * 32,
      vx: (i % 2 === 0 ? 1 : -1) * (0.00018 + (i % 4) * 0.00008),
      vy: (i % 3 === 0 ? -1 : 1) * (0.00015 + (i % 3) * 0.00006),
      tone: i % 3 === 0 ? "crimson" : i % 3 === 1 ? "champagne" : "rose",
      alpha: 0.08 + (i % 4) * 0.025,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of drops) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < -0.15) d.x = 1.15;
        if (d.x > 1.15) d.x = -0.15;
        if (d.y < -0.15) d.y = 1.15;
        if (d.y > 1.15) d.y = -0.15;

        const cx = d.x * w;
        const cy = d.y * h;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, d.r);
        if (d.tone === "champagne") {
          g.addColorStop(0, `rgba(248, 218, 168, ${d.alpha * 1.15})`);
          g.addColorStop(1, "rgba(248, 218, 168, 0)");
        } else if (d.tone === "rose") {
          g.addColorStop(0, `rgba(234, 147, 160, ${d.alpha * 1.1})`);
          g.addColorStop(1, "rgba(234, 147, 160, 0)");
        } else {
          g.addColorStop(0, `rgba(201, 50, 86, ${d.alpha})`);
          g.addColorStop(1, "rgba(201, 50, 86, 0)");
        }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="prism-canvas" aria-hidden="true" />;
}
