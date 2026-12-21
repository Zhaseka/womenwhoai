// Мелкие ASCII-символы по всему сайту, как у bluehour.vip. В покое их не видно.
// Нажал на тёмный фон: от точки нажатия расходится волна символов, малиновых, и гаснет.
// Если держать кнопку и вести мышь, символы тянутся следом.
// Работает только с мышью (на телефоне не нужен) и выключается при prefers-reduced-motion.
// Холст лежит под контентом и не ловит клики.
import { useEffect, useRef } from "react";

const CHARS = " .`',:;^!|I";
const CELL = 11;
const RADIUS = 90;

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
      ctx.font = `8px "Geist Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
    };
    resize();

    let mx = -9999;
    let my = -9999;
    let pressed = false;
    let ripples: { x: number; y: number; t: number }[] = [];
    let raf = 0;
    let running = false;

    const frame = () => {
      const now = performance.now();
      ripples = ripples.filter((r) => now - r.t < 700);
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      const dark = document.documentElement.classList.contains("dark");
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = c * CELL + CELL / 2;
          const y = r * CELL + CELL / 2;
          let hot = 0;
          if (pressed) {
            const d = Math.hypot(x - mx, y - my);
            if (d < RADIUS) hot = 1 - d / RADIUS;
          }
          for (const rp of ripples) {
            const age = (now - rp.t) / 700;
            const ring = age * 260;
            const d = Math.abs(Math.hypot(x - rp.x, y - rp.y) - ring);
            if (d < 18) hot = Math.max(hot, (1 - d / 18) * (1 - age));
          }
          if (hot > heat[i]) heat[i] = hot;
          else heat[i] *= 0.9;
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
      if (alive || ripples.length || pressed) raf = requestAnimationFrame(frame);
      else running = false;
    };

    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    // Волна только при нажатии на пустой фон, не на ссылки, кнопки и поля
    const interactive = (t: EventTarget | null) => t instanceof Element && !!t.closest("a,button,input,textarea,select,label,[role=button]");
    const down = (e: PointerEvent) => {
      if (interactive(e.target)) return;
      pressed = true;
      mx = e.clientX;
      my = e.clientY;
      ripples.push({ x: mx, y: my, t: performance.now() });
      kick();
    };
    const move = (e: PointerEvent) => {
      if (!pressed) return;
      mx = e.clientX;
      my = e.clientY;
      kick();
    };
    const up = () => {
      pressed = false;
    };
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("blur", up);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("blur", up);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
