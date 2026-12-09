import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { useLanguage } from "../lib/i18n";
import { useSiteData } from "../lib/site-data";
import {
  DAY_ORDER,
  getScheduleStatus,
  parseSchedule,
  rangeIsActive,
  rangeIsPast,
  type TimeRange,
} from "../lib/schedule";
import { cn } from "../lib/cn";

export function LiveStatusPill({ dark = false, className }: { dark?: boolean; className?: string }) {
  const { t } = useLanguage();
  const { settings } = useSiteData();
  const [, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((value) => value + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const status = getScheduleStatus(parseSchedule(settings.schedule));
  const label = status.isOpen
    ? `${t.hours.open} · ${t.hours.closesAt.replace("{time}", status.closesAt ?? "")}`
    : status.nextOpen
      ? status.nextDayOffset === 0
        ? `${t.hours.closed} · ${t.hours.opensAt.replace("{time}", status.nextOpen)}`
        : `${t.hours.closed} · ${t.hours.opensTomorrow.replace("{time}", status.nextOpen)}`
      : t.hours.closed;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.72rem] font-semibold",
        dark ? "border border-white/15 bg-white/10 text-white" : "border border-line bg-white text-navy",
        className
      )}
      role="status"
    >
      <span className="relative flex size-2">
        <span
          className={cn(
            "absolute inline-flex size-full rounded-full opacity-60 animate-pulse-ring",
            status.isOpen ? "bg-[#25D366]" : "bg-[#E2564F]"
          )}
        />
        <span
          className={cn(
            "relative inline-flex size-2 rounded-full",
            status.isOpen ? "bg-[#25D366]" : "bg-[#E2564F]"
          )}
        />
      </span>
      {label}
    </span>
  );
}

export default function OpeningHours() {
  const { t, lang } = useLanguage();
  const { settings } = useSiteData();
  const [, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((value) => value + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const schedule = parseSchedule(settings.schedule);
  const status = getScheduleStatus(schedule);

  const rows = DAY_ORDER.map((day) => ({
    day,
    ranges: schedule[day] ?? [],
    isToday: day === status.today,
  }));

  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm font-semibold text-navy">
          <Clock className="size-4 text-brand" aria-hidden="true" />
          {t.hours.title}
        </p>
        <LiveStatusPill />
      </div>

      <ul className="mt-3 space-y-1">
        {rows.map((row) => (
          <li
            key={row.day}
            className={cn(
              "flex items-center justify-between gap-3 rounded-xl px-2.5 py-1.5 text-sm",
              row.isToday && "bg-brand-50/80"
            )}
          >
            <span className={cn("capitalize", row.isToday ? "font-semibold text-brand" : "text-navy/75")}>
              {t.hours.days[row.day]}
              {row.isToday && (
                <span className="ms-2 rounded-full bg-brand px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-white">
                  {t.hours.todayLabel}
                </span>
              )}
            </span>

            {row.ranges.length === 0 ? (
              <span className="rounded-full bg-[#fdf0ef] px-2.5 py-0.5 text-xs font-semibold text-[#c9463f]">
                {t.hours.closed}
              </span>
            ) : (
              <span className="flex flex-wrap items-center justify-end gap-x-2 gap-y-1" dir="ltr">
                {row.ranges.map((range: TimeRange) => {
                  const active = row.isToday && rangeIsActive(range, status.minutes);
                  const past = row.isToday && rangeIsPast(range, status.minutes);
                  return (
                    <span
                      key={`${range[0]}-${range[1]}`}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg px-2 py-0.5 text-xs font-medium",
                        active
                          ? "bg-[#25D366]/15 text-[#157a45]"
                          : past
                            ? "text-navy/35 line-through"
                            : "text-navy/80"
                      )}
                    >
                      {active && <span className="size-1.5 rounded-full bg-[#25D366]" aria-hidden="true" />}
                      {range[0]}–{range[1]}
                    </span>
                  );
                })}
              </span>
            )}
          </li>
        ))}
      </ul>

      <p className="mt-3 text-[0.7rem] leading-relaxed text-muted">
        {lang === "ar" ? "التوقيت المحلي للبليدة، الجزائر." : "Heure locale de Blida, Algérie."}
      </p>
    </div>
  );
}
