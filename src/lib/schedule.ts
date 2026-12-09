export const DAY_ORDER = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export type DayKey = (typeof DAY_ORDER)[number];
export type TimeRange = [string, string];
export type Schedule = Partial<Record<DayKey, TimeRange[]>>;

export function parseSchedule(raw: string | undefined | null): Schedule {
  try {
    const parsed = JSON.parse(raw || "{}");
    return parsed && typeof parsed === "object" ? (parsed as Schedule) : {};
  } catch {
    return {};
  }
}

const WEEKDAY_KEYS: Record<string, DayKey> = {
  Mon: "monday",
  Tue: "tuesday",
  Wed: "wednesday",
  Thu: "thursday",
  Fri: "friday",
  Sat: "saturday",
  Sun: "sunday",
};

const TZ = "Africa/Algiers";

function toMinutes(value: string): number {
  const [hours, minutes] = value.split(":").map(Number);
  return (hours || 0) * 60 + (minutes || 0);
}

/** Current clinic-local day + minutes since midnight (Blida, Algeria). */
export function nowInAlgiers(): { day: DayKey; minutes: number } {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: TZ,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(new Date());
    const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
    const day = WEEKDAY_KEYS[get("weekday")] ?? "monday";
    const minutes = ((Number(get("hour")) % 24) || 0) * 60 + (Number(get("minute")) || 0);
    return { day, minutes };
  } catch {
    const fallback = new Date();
    const day = DAY_ORDER[(fallback.getDay() + 6) % 7];
    return { day, minutes: fallback.getHours() * 60 + fallback.getMinutes() };
  }
}

export interface ScheduleStatus {
  isOpen: boolean;
  closesAt: string | null;
  nextOpen: string | null;
  nextDayOffset: number | null;
  today: DayKey;
  minutes: number;
  activeRange: TimeRange | null;
}

export function getScheduleStatus(schedule: Schedule): ScheduleStatus {
  const { day, minutes } = nowInAlgiers();
  const today = schedule[day] ?? [];

  let isOpen = false;
  let closesAt: string | null = null;
  let nextOpen: string | null = null;
  let activeRange: TimeRange | null = null;

  for (const range of today) {
    const start = toMinutes(range[0]);
    const end = toMinutes(range[1]);
    if (minutes >= start && minutes < end) {
      isOpen = true;
      closesAt = range[1];
      activeRange = range;
      break;
    }
    if (minutes < start) {
      nextOpen = range[0];
      break;
    }
  }

  let nextDayOffset: number | null = nextOpen ? 0 : null;

  if (!isOpen && !nextOpen) {
    for (let offset = 1; offset <= 7; offset += 1) {
      const key = DAY_ORDER[(DAY_ORDER.indexOf(day) + offset) % 7];
      const ranges = schedule[key] ?? [];
      if (ranges.length > 0) {
        nextOpen = ranges[0][0];
        nextDayOffset = offset;
        break;
      }
    }
  }

  return { isOpen, closesAt, nextOpen, nextDayOffset, today: day, minutes, activeRange };
}

export function rangeIsActive(range: TimeRange, minutes: number): boolean {
  return minutes >= toMinutes(range[0]) && minutes < toMinutes(range[1]);
}

export function rangeIsPast(range: TimeRange, minutes: number): boolean {
  return minutes >= toMinutes(range[1]);
}
