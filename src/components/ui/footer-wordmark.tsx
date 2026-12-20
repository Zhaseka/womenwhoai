// Слово во всю ширину внизу подвала, из Footer Wordmark (Prestige UI) на 21st.dev:
// https://21st.dev/@vora-aryan/components/prestige-footer-wordmark (MIT)
// Взято как есть: размер шрифта подбирается по ширине (ResizeObserver), слово поднимается при появлении,
// под курсором проступает подсвеченная копия. Цвета переведены на токены проекта, подсветка в цвет бренда.
import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function Wordmark({ text }: { text: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const measure = measureRef.current;
    if (!box || !measure) return;
    const fit = () => {
      const natural = measure.getBoundingClientRect().width + 6.5;
      if (natural <= 6.5) return;
      box.style.setProperty("--wordmark-size", `${(box.clientWidth / natural) * 100}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit).catch(() => {});
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(box);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [text]);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--wx", `${e.clientX - b.left}px`);
    e.currentTarget.style.setProperty("--wy", `${e.clientY - b.top}px`);
  };

  const letters = "block whitespace-nowrap text-center font-semibold leading-[0.8] tracking-[-0.065em] [font-size:var(--wordmark-size,14vw)]";

  return (
    <div
      ref={boxRef}
      aria-hidden
      onPointerMove={move}
      className="group/wm relative select-none overflow-hidden [--wx:50%] [--wy:0px]"
      style={{ height: "calc(var(--wordmark-size, 14vw) * 0.7)" }}
    >
      <span ref={measureRef} className="invisible absolute left-0 top-0 whitespace-nowrap font-semibold tracking-[-0.065em] [font-size:100px]">
        {text}
      </span>
      <div
        className={cn(
          "pt-[0.06em] transition-[transform,opacity] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none [font-size:var(--wordmark-size,14vw)]",
          shown ? "translate-y-0 opacity-100" : "translate-y-[18%] opacity-0",
        )}
      >
        <div className="relative">
          <span className={cn(letters, "bg-clip-text text-transparent")} style={{ backgroundImage: "linear-gradient(to bottom, rgb(255 255 255 / .13), rgb(255 255 255 / .02) 85%)" }}>
            {text}
          </span>
          <span
            className={cn(letters, "absolute inset-0 bg-clip-text text-transparent opacity-0 transition-opacity duration-500 group-hover/wm:opacity-100 motion-reduce:hidden")}
            style={{
              backgroundImage: "linear-gradient(to bottom, rgb(255 255 255 / .6), rgb(226 24 128 / .75) 90%)",
              WebkitMaskImage: "radial-gradient(240px circle at var(--wx) var(--wy), #000, transparent 70%)",
              maskImage: "radial-gradient(240px circle at var(--wx) var(--wy), #000, transparent 70%)",
            }}
          >
            {text}
          </span>
        </div>
      </div>
    </div>
  );
}
