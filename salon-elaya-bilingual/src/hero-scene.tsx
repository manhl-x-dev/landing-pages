// Premium barber hero: user cinematic photo + canvas FX (steam, sparkles, scissors, hair drift)
import { useEffect, useRef } from "react";
import heroImg from "./assets/barber-hero.jpg";

export function HeroScene({ theme }: { theme: "dark" | "light" }) {
  const dark = theme === "dark";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let W = 0;
    let H = 0;
    let raf = 0;
    let t = 0;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const r = wrap!.getBoundingClientRect();
      W = Math.max(1, Math.floor(r.width));
      H = Math.max(1, Math.floor(r.height));
      canvas!.width = Math.floor(W * DPR);
      canvas!.height = Math.floor(H * DPR);
      ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    type Hair = { x: number; y: number; s: number; vy: number; vx: number; a: number };
    let hairs: Hair[] = [];
    function seed() {
      hairs = Array.from({ length: 40 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        s: Math.random() * 2 + 0.6,
        vy: Math.random() * 0.4 + 0.15,
        vx: (Math.random() - 0.5) * 0.3,
        a: Math.random() * Math.PI * 2,
      }));
    }
    seed();

    type Steam = { x: number; y: number; r: number; speed: number; offset: number };
    let steams: Steam[] = [];
    function seedSteam() {
      steams = Array.from({ length: 12 }, (_, i) => ({
        x: W * 0.62 + Math.random() * W * 0.08,
        y: H * 0.72,
        r: 8 + Math.random() * 10,
        speed: 0.4 + Math.random() * 0.5,
        offset: i * 0.5,
      }));
    }
    seedSteam();

    function drawScissors(x: number, y: number, scale: number, angle: number) {
      if (!ctx) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);
      const open = Math.sin(t * 3) * 0.35;
      ctx.strokeStyle = "#e8e8e8";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-35, -45 - open * 20); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-35, 45 + open * 20); ctx.stroke();
      ctx.beginPath(); ctx.arc(18, -18, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(18, 18, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#d4a24a";
      ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function loop() {
      if (!ctx) return;
      t += 0.016;
      ctx.clearRect(0, 0, W, H);

      // steam
      for (const s of steams) {
        const yy = s.y - ((t * s.speed * 30 + s.offset * 20) % (H * 0.35));
        const xx = s.x + Math.sin(t * 2 + s.offset) * 12;
        const alpha = Math.max(0, 0.28 - (s.y - yy) / 600);
        const grad = ctx.createRadialGradient(xx, yy, 0, xx, yy, s.r * 2);
        grad.addColorStop(0, `rgba(255,255,255,${alpha})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(xx, yy, s.r * 2, 0, Math.PI * 2); ctx.fill();
      }

      // gold sparkles
      for (let i = 0; i < 6; i++) {
        const x = W * 0.15 + i * (W / 7) + Math.sin(t * 1.5 + i) * 8;
        const y = H * 0.2 + Math.cos(t * 2 + i) * 10;
        const s = (Math.sin(t * 4 + i) * 0.5 + 0.5) * 3 + 1;
        ctx.fillStyle = `rgba(212,162,74,${0.5 + Math.sin(t * 4 + i) * 0.3})`;
        ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
      }

      // scissors top-left away from text
      drawScissors(W * 0.18, H * 0.3, 1.2, Math.sin(t) * 0.2 - 0.4);

      // drifting hair
      for (const h of hairs) {
        h.y += h.vy; h.x += h.vx + Math.sin(t + h.a) * 0.2;
        if (h.y > H) { h.y = -10; h.x = Math.random() * W; }
        ctx.fillStyle = "rgba(20,12,5,0.7)";
        ctx.beginPath(); ctx.arc(h.x, h.y, h.s, 0, Math.PI * 2); ctx.fill();
      }

      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={
        dark
          ? "relative h-auto w-full overflow-hidden rounded-lg bg-[#1F1F1F]"
          : "relative h-auto w-full overflow-hidden rounded-lg bg-[#EDEDED]"
      }
      style={{ aspectRatio: "4 / 5", minHeight: 420 }}
    >
      <img
        src={heroImg}
        alt="Barber trimming beard in premium shop"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      {/* readability gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: dark
            ? "linear-gradient(to top, rgba(0,0,0,.55), rgba(0,0,0,.08) 55%, transparent)"
            : "linear-gradient(to top, rgba(0,0,0,.35), rgba(0,0,0,.05) 55%, transparent)",
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />

      {/* gold line accent */}
      <div
        className="absolute bottom-0 left-0 h-1 w-24 rounded-full"
        style={{ backgroundColor: "#d4a24a" }}
      />

      {/* floating rating */}
      <div
        className={
          dark
            ? "float-a absolute bottom-16 left-4 flex items-center gap-2 rounded-2xl border border-[#272727] bg-[#181818]/95 px-3 py-2 backdrop-blur-md"
            : "float-a absolute bottom-16 left-4 flex items-center gap-2 rounded-2xl border border-white bg-white/95 px-3 py-2 shadow-lg backdrop-blur-md"
        }
      >
        <span className="text-amber-400">
          <svg viewBox="0 0 256 256" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M128 32l34 70 76 12-55 54 13 76-68-36-68 36 13-76-55-54 76-12z" /></svg>
        </span>
        <span className={dark ? "text-sm font-semibold text-white" : "text-sm font-semibold text-[#181818]"}>4.7 · 119</span>
      </div>

      {/* floating booking */}
      <div
        className={
          dark
            ? "float-b absolute bottom-6 right-4 flex items-center gap-2 rounded-2xl bg-white px-3 py-2"
            : "float-b absolute bottom-6 right-4 flex items-center gap-2 rounded-2xl bg-[#181818] px-3 py-2 shadow-lg"
        }
      >
        <span className={dark ? "text-black" : "text-white"}>
          <svg viewBox="0 0 256 256" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M46 224c-4 0-7-4-6-8l9-30A104 104 0 1 1 152 152a102 102 0 0 1-56 16l-44 6a6 6 0 0 1-6 6z" /></svg>
        </span>
        <span className={dark ? "text-sm font-semibold text-black" : "text-sm font-semibold text-white"}>WhatsApp</span>
        <span className={dark ? "live-dot bg-green-600" : "live-dot bg-green-500"} />
      </div>
    </div>
  );
}
