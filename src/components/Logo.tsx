import Link from "next/link";

export function Logo({
  inverted = false,
  className = "",
  onClick,
}: {
  inverted?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Стоматология «32» — на главную"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-[22px] font-bold leading-none transition-transform duration-300 group-hover:-rotate-6 ${
          inverted ? "bg-cream text-pine" : "bg-pine text-cream"
        }`}
      >
        32
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[24px] font-semibold leading-none ${
            inverted ? "text-cream" : "text-pine"
          }`}
        >
          Клиника 32
        </span>
        <span
          className={`mt-1.5 text-[9px] font-bold uppercase tracking-[0.34em] ${
            inverted ? "text-cream/55" : "text-pine/55"
          }`}
        >
          стоматология
        </span>
      </span>
    </Link>
  );
}
