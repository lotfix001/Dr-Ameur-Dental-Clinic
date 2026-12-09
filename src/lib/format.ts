export function todayISO(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60000).toISOString().slice(0, 10);
}

export function formatDisplayDate(value: string, lang: "fr" | "ar"): string {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  const locale = lang === "ar" ? "ar-DZ" : "fr-FR";
  try {
    return new Intl.DateTimeFormat(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch {
    return value;
  }
}

export function scrollToTop(): void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
  window.scrollTo({ top: 0, behavior });
  window.setTimeout(() => {
    if (window.scrollY > 2) window.scrollTo({ top: 0, behavior: "auto" });
  }, 500);
  try {
    window.history.replaceState(null, "", "#accueil");
  } catch {
    /* ignore */
  }
}

export function scrollToId(id: string): void {
  if (id === "accueil") {
    scrollToTop();
    return;
  }
  const el = document.getElementById(id);
  if (!el) {
    scrollToTop();
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^0-9+]/g, "")}`;
}

export function whatsappHref(digits: string, message?: string): string {
  const base = `https://wa.me/${digits.replace(/[^0-9]/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function prettyPhone(value: string): string {
  const digits = value.replace(/[^0-9]/g, "");
  if (digits.length === 10 && digits.startsWith("0")) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)} ${digits.slice(8)}`;
  }
  if (digits.length === 9) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`;
  }
  return value;
}
