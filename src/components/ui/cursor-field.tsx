// Фон из мелких ASCII-символов по всему сайту, как у bluehour.vip: почти невидим,
// а там, где проходит курсор, символы загораются малиновым и плавно гаснут следом.
// Работает только с мышью (на телефоне не нужен) и выключается при prefers-reduced-motion.
// Холст лежит под контентом и не ловит клики.
import { useEffect, useRef } from "react";

const CHARS = " .`',:;^!|I";
const CELL = 16;
const RADIUS = 150;

export function CursorField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let glyph: number[] = [];
    let heat: Float32Array = new Float32Array(0);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      glyph = Array.from({ length: cols * rows }, () => 1 + Math.floor(Math.random() * (CHARS.length - 1)));
      heat = new Float32Array(cols * rows);
      ctx.font = `11px "Geist Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
    };
    resize();

    let mx = -9999;
    let my = -9999;
    let raf = 0;
    let running = false;

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      const dark = document.documentElement.classList.contains("dark");
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = c * CELL + CELL / 2;
          const y = r * CELL + CELL / 2;
          const d = Math.hypot(x - mx, y - my);
          if (d < RADIUS) heat[i] = Math.max(heat[i], 1 - d / RADIUS);
          else heat[i] *= 0.94;
          if (heat[i] < 0.02) {
            heat[i] = 0;
            continue;
          }
          alive = true;
          const t = heat[i];
          ctx.fillStyle = `rgba(${dark ? "255,79,163" : "226,24,128"},${(0.15 + t * 0.85).toFixed(3)})`;
          const g = Math.min(CHARS.length - 1, glyph[i] + Math.round(t * 3));
          ctx.fillText(CHARS[g], x, y);
        }
      }
      if (alive) raf = requestAnimationFrame(frame);
      else running = false;
    };

    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      kick();
    };
    const leave = () => {
      mx = -9999;
      my = -9999;
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
