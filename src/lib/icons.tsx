import { Activity, AlignCenter, CalendarCheck, HeartPulse, ShieldPlus, Smile, Sparkles, Stethoscope, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  "calendar-check": CalendarCheck,
  sparkles: Sparkles,
  smile: Smile,
  "shield-plus": ShieldPlus,
  "heart-pulse": HeartPulse,
  "align-center": AlignCenter,
  sun: Sun,
  activity: Activity,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[String(name || "").toLowerCase()] ?? Activity;
  return <Icon className={className} aria-hidden="true" />;
}

export { Activity, CalendarCheck, HeartPulse, ShieldPlus, Smile, Sparkles, Stethoscope };
