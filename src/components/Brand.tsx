import { cn } from "../lib/cn";

export function BrandMark({ variant = "dark", className }: { variant?: "dark" | "light"; className?: string }) {
  return (
    <img
      src={variant === "light" ? "/brand/logo-mark-light.png" : "/brand/logo-mark.png"}
      alt=""
      aria-hidden="true"
      className={className}
      draggable={false}
    />
  );
}

interface BrandLockupProps {
  variant?: "dark" | "light";
  className?: string;
  href?: string;
  onClick?: () => void;
}

export function BrandLockup({ variant = "dark", className, href = "#accueil", onClick }: BrandLockupProps) {
  const dark = variant === "dark";
  return (
    <a
      href={href}
      onClick={(event) => {
        if (onClick) {
          event.preventDefault();
          onClick();
        }
      }}
      aria-label="Dr Ameur Dental Clinic — Accueil"
      className={cn("group inline-flex cursor-pointer items-center gap-2.5", className)}
    >
      <BrandMark
        variant={variant}
        className="h-5 w-auto shrink-0 transition-transform duration-500 group-hover:scale-[1.04] sm:h-6"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[0.95rem] leading-none tracking-[0.14em] sm:text-[1.05rem]",
            dark ? "text-navy" : "text-white"
          )}
        >
          DR. AMEUR
        </span>
        <span
          className={cn(
            "mt-1 text-[0.46rem] font-bold uppercase leading-none tracking-[0.3em] sm:text-[0.52rem]",
            dark ? "text-brand/80" : "text-aqua/85"
          )}
        >
          Dental Clinic
        </span>
      </span>
    </a>
  );
}
