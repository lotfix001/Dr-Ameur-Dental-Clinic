import { Reveal } from "./Reveal";
import { cn } from "../lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  className?: string;
  dark?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
  className,
  dark = false,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto max-w-3xl text-center", className)}>
      {eyebrow && (
        <p className={cn("eyebrow", align === "center" && "justify-center", dark && "text-aqua")}>{eyebrow}</p>
      )}
      <h2
        className={
          "mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem] " +
          (dark ? "text-white" : "text-navy")
        }
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", dark ? "text-white/70" : "text-muted")}>{subtitle}</p>
      )}
    </Reveal>
  );
}
