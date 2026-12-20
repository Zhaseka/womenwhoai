// Wireframe Dotted Globe из 21st.dev: https://21st.dev/@moazamtrade/components/wireframe-dotted-globe
// Взято из оригинала: ортографическая проекция d3, сетка меридианов, контуры суши, точечная заливка
// суши (проверка точки в полигоне), автоповорот, вращение мышью. Изменения:
//  - карта из пакета world-atlas, без запроса на GitHub; страны отделений WWAI залиты точками бренда;
//  - отметки столиц, клик по отметке, плавный перелёт к выбранной стране (интерполяция поворота);
//  - появление: точки проявляются волной с востока на запад, когда глобус входит в экран;
//  - цвета через пропсы (светлая и тёмная версии), без масштаба колесом, чтобы не мешать прокрутке;
//  - prefers-reduced-motion: без вращения и волны, перелёт сразу.
import { useEffect, useRef } from "react";
import { geoBounds, geoGraticule10, geoOrthographic, geoPath, geoDistance } from "d3-geo";
import type { GeoPermissibleObjects } from "d3-geo";
import { feature, mesh } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import { cn } from "@/lib/utils";

export type GlobeMarker = { id: string; lat: number; lng: number; label: string };
export type GlobeTheme = { sphere: string; line: string; grid: string; dot: string; brand: string; label: string; labelText: string };

type Ring = number[][];
type Poly = Ring[];

const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
const countries = feature(topo, topo.objects.countries) as unknown as GeoJSON.FeatureCollection<GeoJSON.Polygon | GeoJSON.MultiPolygon>;
const coast = mesh(topo, topo.objects.countries, (a, b) => a === b);
const borders = mesh(topo, topo.objects.countries, (a, b) => a !== b);
const graticule = geoGraticule10();

const inRing = ([x, y]: [number, number], ring: Ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const inPolys = (p: [number, number], polys: Poly[]) => polys.some((poly) => inRing(p, poly[0]) && !poly.slice(1).some((h) => inRing(p, h)));

// Точки суши считаются один раз на модуль: шаг 1.6 градуса, у каждой точки id страны
type Dot = { lng: number; lat: number; id: string; seed: number };
let DOTS: Dot[] | null = null;
function dots() {
  if (DOTS) return DOTS;
  const out: Dot[] = [];
  const step = 1.6;
  for (const f of countries.features) {
    if (f.id === "010") continue; // Антарктида не нужна
    const polys = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates) as Poly[];
    const [[x0, y0], [x1, y1]] = geoBounds(f as GeoPermissibleObjects);
    const xa = Math.ceil(x0 / step) * step;
    const xb = x1 < x0 ? x1 + 360 : x1;
    for (let lng = xa; lng <= xb; lng += step) {
      const L = lng > 180 ? lng - 360 : lng;
      for (let lat = Math.ceil(y0 / step) * step; lat <= y1; lat += step) {
        if (inPolys([L, lat], polys)) out.push({ lng: L, lat, id: String(f.id), seed: Math.random() });
      }
    }
  }
  DOTS = out;
  return out;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function WireGlobe({
  size,
  theme,
  markers = [],
  highlight = [],
  active = null,
  onPick,
  start = [55, 30],
  spin = 6,
  tilt = 18,
  drag = true,
  className,
}: {
  size: number;
  theme: GlobeTheme;
  markers?: GlobeMarker[];
  highlight?: string[]; // id стран (ISO numeric), залитых цветом бренда
  active?: number | null;
  onPick?: (i: number) => void;
  start?: [number, number]; // долгота и широта в центре при загрузке
  spin?: number; // градусов в секунду
  tilt?: number;
  drag?: boolean;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({
    rot: [-start[0], -tilt, 0] as [number, number, number],
    reveal: 0,
    revealing: false,
    seen: false,
    fly: null as null | { from: [number, number]; to: [number, number]; t0: number; dur: number },
    dragging: false,
    active,
    pulse: 0,
  });
  const props = useRef({ markers, highlight, theme, onPick, spin, size });
  props.current = { markers, highlight, theme, onPick, spin, size };

  // Перелёт к выбранной стране
  useEffect(() => {
    const st = state.current;
    st.active = active;
    if (active === null || !markers[active]) return;
    const m = markers[active];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const to: [number, number] = [-m.lng, -Math.max(-30, Math.min(40, m.lat * 0.7))];
    if (reduce) {
      st.rot = [to[0], to[1], 0];
      return;
    }
    st.fly = { from: [st.rot[0], st.rot[1]], to, t0: performance.now(), dur: 1400 };
  }, [active, markers]);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    el.width = size * dpr;
    el.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = state.current;
    if (reduce) st.reveal = 1;

    const r = size / 2 - 2;
    const proj = geoOrthographic().scale(r).translate([size / 2, size / 2]).clipAngle(90).precision(0.4);
    const path = geoPath(proj, ctx);
    const all = dots();
    const lngMin = -180;

    const draw = (now: number) => {
      const { theme: th, markers: mk, highlight: hl } = props.current;
      proj.rotate(st.rot);
      ctx.clearRect(0, 0, size, size);

      // шар
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2);
      ctx.fillStyle = th.sphere;
      ctx.fill();

      // сетка
      ctx.beginPath();
      path(graticule);
      ctx.strokeStyle = th.grid;
      ctx.lineWidth = 0.7;
      ctx.stroke();

      // точки суши: проявляются волной по долготе
      const front = lngMin + st.reveal * 420;
      const center: [number, number] = [-st.rot[0], -st.rot[1]];
      const ds = Math.max(0.9, size / 520);
      for (const d of all) {
        if (d.lng > front - d.seed * 60) continue;
        if (geoDistance([d.lng, d.lat], center) > Math.PI / 2 - 0.02) continue;
        const p = proj([d.lng, d.lat]);
        if (!p) continue;
        const mine = hl.includes(d.id);
        ctx.fillStyle = mine ? th.brand : th.dot;
        ctx.fillRect(p[0] - ds * (mine ? 1 : 0.75), p[1] - ds * (mine ? 1 : 0.75), ds * (mine ? 2 : 1.5), ds * (mine ? 2 : 1.5));
      }

      // контуры суши и границы стран отделений
      ctx.globalAlpha = Math.min(1, st.reveal * 1.6);
      ctx.beginPath();
      path(coast as GeoPermissibleObjects);
      ctx.strokeStyle = th.line;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      path(borders as GeoPermissibleObjects);
      ctx.strokeStyle = th.grid;
      ctx.lineWidth = 0.6;
      ctx.stroke();
      for (const f of countries.features) {
        if (!hl.includes(String(f.id))) continue;
        ctx.beginPath();
        path(f as GeoPermissibleObjects);
        ctx.strokeStyle = th.brand;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // ободок
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2);
      ctx.strokeStyle = th.line;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // столицы
      st.pulse = (now / 1600) % 1;
      mk.forEach((m, i) => {
        if (geoDistance([m.lng, m.lat], center) > Math.PI / 2 - 0.08) return;
        const p = proj([m.lng, m.lat]);
        if (!p || st.reveal < 0.6) return;
        const on = i === st.active;
        if (on && !reduce) {
          ctx.beginPath();
          ctx.arc(p[0], p[1], 6 + st.pulse * 18, 0, Math.PI * 2);
          ctx.strokeStyle = th.brand;
          ctx.globalAlpha = 1 - st.pulse;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        ctx.beginPath();
        ctx.arc(p[0], p[1], on ? 5.5 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = th.brand;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = th.sphere;
        ctx.stroke();
        if (on) {
          ctx.font = "500 13px Geist, system-ui, sans-serif";
          const w = ctx.measureText(m.label).width + 20;
          const x = Math.min(p[0] + 12, size - w - 4);
          const y = p[1] - 13;
          ctx.fillStyle = th.label;
          ctx.beginPath();
          ctx.roundRect(x, y, w, 26, 13);
          ctx.fill();
          ctx.fillStyle = th.labelText;
          ctx.fillText(m.label, x + 10, y + 17.5);
        }
      });
    };

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (st.revealing && st.reveal < 1) st.reveal = Math.min(1, st.reveal + dt / 1800);
      if (st.fly) {
        const t = Math.min(1, (now - st.fly.t0) / st.fly.dur);
        // поворот по кратчайшей дуге
        let dl = st.fly.to[0] - st.fly.from[0];
        dl = ((dl + 540) % 360) - 180;
        const k = ease(t);
        st.rot = [st.fly.from[0] + dl * k, st.fly.from[1] + (st.fly.to[1] - st.fly.from[1]) * k, 0];
        if (t === 1) st.fly = null;
      } else if (!reduce && !st.dragging && st.active === null && props.current.spin) {
        st.rot = [st.rot[0] + (props.current.spin * dt) / 1000, st.rot[1], 0];
      }
      draw(now);
      raf = requestAnimationFrame(tick);
    };

    // Рисуем только пока глобус на экране; первое появление запускает волну точек
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          st.revealing = true;
          last = performance.now();
          if (!raf) raf = requestAnimationFrame(tick);
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    draw(performance.now());

    // Вращение мышью или пальцем, клик по отметке
    let sx = 0, sy = 0, sr: [number, number, number] = [0, 0, 0], moved = false;
    const down = (e: PointerEvent) => {
      sx = e.clientX;
      sy = e.clientY;
      sr = [...st.rot] as [number, number, number];
      moved = false;
      if (drag) {
        st.dragging = true;
        st.fly = null;
        el.setPointerCapture(e.pointerId);
      }
    };
    const move = (e: PointerEvent) => {
      if (!st.dragging) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      st.rot = [sr[0] + dx * 0.35, Math.max(-60, Math.min(60, sr[1] - dy * 0.35)), 0];
    };
    const up = (e: PointerEvent) => {
      st.dragging = false;
      if (moved || !props.current.onPick) return;
      const b = el.getBoundingClientRect();
      const x = ((e.clientX - b.left) / b.width) * size;
      const y = ((e.clientY - b.top) / b.height) * size;
      let best = -1, bd = 22;
      props.current.markers.forEach((m, i) => {
        if (geoDistance([m.lng, m.lat], [-st.rot[0], -st.rot[1]]) > Math.PI / 2) return;
        const p = proj.rotate(st.rot)([m.lng, m.lat]);
        if (!p) return;
        const d = Math.hypot(p[0] - x, p[1] - y);
        if (d < bd) (bd = d), (best = i);
      });
      if (best >= 0) props.current.onPick(best);
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
    };
  }, [size, drag]);

  return (
    <canvas
      ref={canvas}
      style={{ width: size, height: size, touchAction: drag ? "pan-y" : "auto" }}
      className={cn(drag && "cursor-grab active:cursor-grabbing", className)}
      aria-label={`Globe showing Women Who AI chapters: ${markers.map((m) => m.label).join(", ")}`}
      role="img"
    />
  );
}

