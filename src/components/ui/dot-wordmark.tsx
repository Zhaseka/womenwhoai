// Надпись в подвале из точек, как «blue hour» внизу bluehour.vip.
// Текст рисуется в скрытом холсте, по нему собирается сетка точек. Под курсором точки
// разлетаются в стороны, увеличиваются и светлеют, потом пружиной возвращаются на место.
// Размер подстраивается под ширину. Без мыши или при prefers-reduced-motion надпись просто стоит.
import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; ox: number; oy: number; vx: number; vy: number; e: number };

export function DotWordmark({ text }: { text: string }) {
  const box = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = box.current;
    const canvas = ref.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let dots: Dot[] = [];
    let w = 0;
    let h = 0;
    let gap = 8;
    let mx = -9999;
    let my = -9999;
    let raf = 0;
    let running = false;

    const build = () => {
      w = wrap.clientWidth;
      gap = w < 640 ? 5 : w < 1024 ? 7 : 9;
      const off = document.createElement("canvas");
      const octx = off.getContext("2d")!;
      const font = (size: number) => `700 ${size}px Geist, system-ui, sans-serif`;
      octx.font = font(100);
      const size = (w / octx.measureText(text).width) * 100 * 0.98;
      h = Math.ceil(size * 0.95);
      // Пока блок скрыт или ещё не разложен, ширина 0, и getImageData падает
      if (!(w > 0 && h > 0)) return;
      off.width = w;
      off.height = h;
      octx.font = font(size);
      octx.textBaseline = "alphabetic";
      octx.textAlign = "center";
      octx.fillText(text, w / 2, size * 0.78);
      const data = octx.getImageData(0, 0, w, h).data;
      dots = [];
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          if (data[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 128) dots.push({ x, y, ox: x, oy: y, vx: 0, vy: 0, e: 0 });
        }
      }
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      wrap.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const r0 = gap * 0.36;
      for (const d of dots) {
        const t = d.e;
        ctx.fillStyle = t > 0.02 ? `rgba(255,${Math.round(79 + 176 * t)},${Math.round(163 + 92 * t)},1)` : "#E21880";
        ctx.beginPath();
        ctx.arc(d.x, d.y, r0 * (1 + t * 0.9), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      let moving = false;
      const R = gap * 12;
      for (const d of dots) {
        const dx = d.x - mx;
        const dy = d.y - my;
        const dist = Math.hypot(dx, dy);
        if (dist < R) {
          const f = (1 - dist / R) * 2.2;
          d.vx += (dx / (dist || 1)) * f;
          d.vy += (dy / (dist || 1)) * f;
          d.e = Math.max(d.e, 1 - dist / R);
        }
        d.vx += (d.ox - d.x) * 0.08;
        d.vy += (d.oy - d.y) * 0.08;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;
        d.e *= 0.95;
        if (Math.abs(d.vx) + Math.abs(d.vy) > 0.05 || d.e > 0.02) moving = true;
      }
      draw();
      if (moving) raf = requestAnimationFrame(step);
      else running = false;
    };

    const move = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      mx = e.clientX - b.left;
      my = e.clientY - b.top;
      if (!running) {
        running = true;
        raf = requestAnimationFrame(step);
      }
    };
    const leave = () => {
      mx = -9999;
      my = -9999;
    };

    build();
    document.fonts?.ready.then(build).catch(() => {});
    const ro = new ResizeObserver(build);
    ro.observe(wrap);
    if (!reduce) {
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [text]);

  return (
    <div ref={box} aria-hidden className="relative w-full select-none">
      <canvas ref={ref} className="block" />
    </div>
  );
}
