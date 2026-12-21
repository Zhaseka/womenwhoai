// Фон из символов, как на bluehour.vip: та же WebGL-жидкость (ascii-fluid-core.ts), только чернила малиновые.
// Курсор толкает жидкость, символы появляются там, где она течёт, и медленно гаснут.
// Когда курсора на странице нет, жидкость сама еле-еле шевелится, как у них.
// Лежит фиксированным слоем под всем сайтом и не ловит клики. При prefers-reduced-motion стоит на месте.
import { useEffect, useRef } from "react";
import { createAsciiFluid } from "./ascii-fluid-core";

const INK = "#ff4fa3";
const PAPER_DARK = "#0A0A0C";
const PAPER_LIGHT = "#FFFFFF";
const INK_LIGHT = "#E21880";

export function AsciiFluid() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const isDark = () => document.documentElement.classList.contains("dark");
    const opts = () => ({
      color: isDark() ? INK : INK_LIGHT,
      backgroundColor: isDark() ? PAPER_DARK : PAPER_LIGHT,
    });
    const fluid = createAsciiFluid(el, { cellSize: 12, force: 1, dissipation: 0.05, brush: 0.55, ...opts() });
    if (!fluid) return;
    const mo = new MutationObserver(() => fluid.setOptions(opts()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      mo.disconnect();
      fluid.destroy();
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <canvas ref={canvas} className="absolute inset-0 size-full" />
    </div>
  );
}
