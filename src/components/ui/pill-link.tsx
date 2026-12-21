// Переливающаяся кнопка-таблетка, как «Apply» на bluehour.vip: светлая, по рамке бежит малиновый блик,
// при наведении блик растягивается и снизу проступает свечение. Стили .shiny-cta в index.css.
import { cn } from "@/lib/utils";

export function PillLink({ href, children, small, className }: { href: string; children: React.ReactNode; small?: boolean; className?: string }) {
  return (
    <a href={href} className={cn("shiny-cta", small && "shiny-cta-sm", className)}>
      <span>{children}</span>
    </a>
  );
}
