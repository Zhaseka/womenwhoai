// Надпись в подвале из символов, как «blue hour» внизу bluehour.vip, только розовая.
// Текст рисуется в скрытом холсте и раскладывается по сетке ячеек: где буква, там символ «+».
// У каждой ячейки есть смещение на пружине. Курсор толкает смещения по ходу движения и чуть закручивает их,
// поэтому буквы под мышью плывут, как жидкость, и пружиной собираются обратно. Там, где прошёл курсор,
// символы становятся плотнее и загораются малиновым, потом гаснут. Без мыши или при prefers-reduced-motion надпись стоит.
import { useEffect, useRef } from "react";

const RAMP = "+xX*#%@";
const PINK = [255, 79, 163];
const PINK_LIGHT = [226, 24, 128];

export function AsciiWordmark({ text }: { text: string }) {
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

    let w = 0;
    let h = 0;
    let cell = 9;
    let cols = 0;
    let rows = 0;
    let mask = new Uint8Array(0);
    let dx = new Float32Array(0);
    let dy = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let ink = new Float32Array(0);
    let mx = -1;
    let my = -1;
    let raf = 0;
    let running = false;

    const build = () => {
      w = wrap.clientWidth;
      if (!(w > 0)) return;
      cell = w < 640 ? 5 : w < 1024 ? 7 : 9;
      const off = document.createElement("canvas");
      const octx = off.getContext("2d")!;
      const font = (size: number) => `600 ${size}px Geist, system-ui, sans-serif`;
      octx.font = font(100);
      const size = (w / octx.measureText(text).width) * 100 * 0.98;
      h = Math.ceil(size * 0.92);
      cols = Math.floor(w / cell);
      rows = Math.floor(h / cell);
      if (!(cols > 0 && rows > 0)) return;
      off.width = w;
      off.height = h;
      octx.font = font(size);
      octx.letterSpacing = `${-size * 0.04}px`;
      octx.textAlign = "center";
      octx.textBaseline = "alphabetic";
      octx.fillText(text, w / 2, size * 0.76);
      const data = octx.getImageData(0, 0, w, h).data;
      mask = new Uint8Array(cols * rows);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = Math.floor((c + 0.5) * cell);
          const y = Math.floor((r + 0.5) * cell);
          mask[r * cols + c] = data[(y * w + x) * 4 + 3] > 110 ? 1 : 0;
        }
      }
      const n = cols * rows;
      dx = new Float32Array(n);
      dy = new Float32Array(n);
      vx = new Float32Array(n);
      vy = new Float32Array(n);
      ink = new Float32Array(n);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      wrap.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      const dark = document.documentElement.classList.contains("dark");
      const base = dark ? [236, 236, 240] : [17, 17, 19];
      const pink = dark ? PINK : PINK_LIGHT;
      ctx.clearRect(0, 0, w, h);
      ctx.font = `700 ${cell * 1.35}px "Geist Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          // Берём букву из той ячейки, откуда её «принесло» течением
          const sc = Math.round(c - dx[i]);
          const sr = Math.round(r - dy[i]);
          if (sc < 0 || sr < 0 || sc >= cols || sr >= rows || !mask[sr * cols + sc]) continue;
          const t = Math.min(1, ink[i]);
          const k = t * t * (3 - 2 * t);
          const R = Math.round(base[0] + (pink[0] - base[0]) * k);
          const G = Math.round(base[1] + (pink[1] - base[1]) * k);
          const B = Math.round(base[2] + (pink[2] - base[2]) * k);
          ctx.fillStyle = `rgba(${R},${G},${B},${0.78 + 0.22 * k})`;
          ctx.fillText(RAMP[Math.min(RAMP.length - 1, Math.floor(t * RAMP.length))], (c + 0.5) * cell, (r + 0.5) * cell);
        }
      }
    };

    let px = -1;
    let py = -1;
    const step = () => {
      let moving = false;
      if (mx >= 0 && px >= 0) {
        const mvx = (mx - px) / cell;
        const mvy = (my - py) / cell;
        const cx = mx / cell;
        const cy = my / cell;
        const rad = 9;
        const c0 = Math.max(0, Math.floor(cx - rad));
        const c1 = Math.min(cols - 1, Math.ceil(cx + rad));
        const r0 = Math.max(0, Math.floor(cy - rad));
        const r1 = Math.min(rows - 1, Math.ceil(cy + rad));
        const speed = Math.min(1, Math.hypot(mvx, mvy) / 3);
        for (let r = r0; r <= r1; r++) {
          for (let c = c0; c <= c1; c++) {
            const ox = c - cx;
            const oy = r - cy;
            const d = Math.hypot(ox, oy);
            if (d > rad) continue;
            const f = 1 - d / rad;
            const i = r * cols + c;
            // Толчок по ходу курсора плюс лёгкий вихрь вокруг него
            vx[i] += mvx * f * 0.22 - (oy / (d || 1)) * f * speed * 0.35;
            vy[i] += mvy * f * 0.22 + (ox / (d || 1)) * f * speed * 0.35;
            ink[i] = Math.min(1.2, ink[i] + f * (0.12 + speed * 0.3));
          }
        }
      }
      px = mx;
      py = my;
      for (let i = 0; i < dx.length; i++) {
        vx[i] = (vx[i] - dx[i] * 0.06) * 0.86;
        vy[i] = (vy[i] - dy[i] * 0.06) * 0.86;
        dx[i] += vx[i];
        dy[i] += vy[i];
        ink[i] *= 0.955;
        if (ink[i] > 0.01 || Math.abs(dx[i]) + Math.abs(dy[i]) > 0.02 || Math.abs(vx[i]) + Math.abs(vy[i]) > 0.01) moving = true;
        else ink[i] = dx[i] = dy[i] = vx[i] = vy[i] = 0;
      }
      draw();
      if (moving || mx >= 0) raf = requestAnimationFrame(step);
      else running = false;
    };

    const move = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      mx = e.clientX - b.left;
      my = e.clientY - b.top;
      if (!running) {
        running = true;
        px = mx;
        py = my;
        raf = requestAnimationFrame(step);
      }
    };
    const leave = () => {
      mx = -1;
      my = -1;
      px = -1;
    };

    build();
    document.fonts?.ready.then(build).catch(() => {});
    const ro = new ResizeObserver(build);
    ro.observe(wrap);
    // Тема переключилась: перерисовать цвета
    const mo = new MutationObserver(() => draw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    if (!reduce) {
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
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
