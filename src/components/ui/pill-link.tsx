// Белая кнопка-таблетка, как «Apply» на bluehour.vip: светлый верх, чуть розовый низ, тонкий блик сверху.
// На тёмной странице это главная кнопка; малиновый остаётся только для акцентов.
import { cn } from "@/lib/utils";

export function PillLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full bg-[linear-gradient(180deg,#FFFFFF_0%,#F6E9F0_100%)] px-8 text-[15px] font-medium text-[#111113]",
        "shadow-[inset_0_1px_0_#fff,0_0_0_1px_rgb(255_255_255/.2),0_8px_30px_rgb(226_24_128/.18)] transition-[transform,box-shadow] duration-200 ease-out",
        "hover:shadow-[inset_0_1px_0_#fff,0_0_0_1px_rgb(255_255_255/.35),0_10px_36px_rgb(226_24_128/.3)] active:scale-[0.97]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        className,
      )}
    >
      {children}
    </a>
  );
}
