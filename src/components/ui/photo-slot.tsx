// Место под фото. Картинка берётся из public/women/<slug>.jpg: положи файл с таким именем, и он появится.
// Пока файла нет, вместо пустоты показывается тёмная плашка с инициалами, в тон сайту.
import { useState } from "react";
import { cn } from "@/lib/utils";

export const initials = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

export function PhotoSlot({ slug, label, className, gray = true, position }: { slug: string; label: string; className?: string; gray?: boolean; position?: string }) {
  const [ok, setOk] = useState(true);
  return (
    <div className={cn("relative overflow-hidden bg-[#141416]", className)}>
      {ok ? (
        <img
          src={`/women/${slug}.jpg`}
          alt={label}
          loading="lazy"
          onError={() => setOk(false)}
          style={position ? { objectPosition: position } : undefined}
          className={cn("h-full w-full object-cover", gray && "grayscale")}
        />
      ) : (
        <div aria-label={label} role="img" className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,#26161F,#111113_70%)]">
          <span className="font-wide text-[clamp(2rem,6vw,4rem)] font-black text-white/10 [font-stretch:125%]">{initials(label)}</span>
        </div>
      )}
    </div>
  );
}
