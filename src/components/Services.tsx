import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Loader2, Phone, X } from "lucide-react";
import { useLanguage } from "../lib/i18n";
import { useSiteData } from "../lib/site-data";
import { prettyPhone, scrollToId, telHref } from "../lib/format";
import { useLockBody } from "../lib/use-lock-body";
import { ServiceIcon } from "../lib/icons";
import type { Service } from "../types";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./Reveal";

function pick(service: Service, lang: "fr" | "ar", field: "title" | "description" | "details") {
  return lang === "ar" ? service[`${field}_ar`] : service[`${field}_fr`];
}

export default function Services() {
  const { t, lang } = useLanguage();
  const { services, loading, settings } = useSiteData();
  const [active, setActive] = useState<Service | null>(null);

  useLockBody(Boolean(active));

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section id="services" className="section relative overflow-hidden bg-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-32 top-1/3 size-[28rem] rounded-full bg-brand/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} subtitle={t.services.subtitle} />
          <Reveal delay={0.1} className="shrink-0">
            <a
              href={telHref(settings.phone)}
              className="inline-flex items-center gap-3 rounded-full border border-brand/15 bg-white px-5 py-3 text-sm font-semibold text-navy shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand/40"
            >
              <span className="grid size-7 place-items-center rounded-full bg-brand text-white">
                <Phone className="size-3.5" aria-hidden="true" />
              </span>
              <span dir="ltr">{prettyPhone(settings.phone)}</span>
            </a>
          </Reveal>
        </div>

        {loading ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="card h-64 animate-pulse !rounded-3xl bg-white/70 p-6">
                <div className="size-12 rounded-2xl bg-brand-50" />
                <div className="mt-6 h-4 w-2/3 rounded-full bg-brand-50" />
                <div className="mt-3 h-3 w-full rounded-full bg-surface" />
                <div className="mt-2 h-3 w-5/6 rounded-full bg-surface" />
              </div>
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="card mt-12 !rounded-3xl p-10 text-center">
            <p className="text-sm text-muted">{t.services.empty}</p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={(index % 4) * 0.07}>
                <button
                  type="button"
                  onClick={() => setActive(service)}
                  className="group card flex h-full w-full flex-col !rounded-3xl !p-6 text-start transition-all duration-500 hover:-translate-y-1.5 hover:shadow-float"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand transition-all duration-500 group-hover:bg-brand group-hover:text-white">
                    <ServiceIcon name={service.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold leading-snug text-navy">{pick(service, lang, "title")}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                    {pick(service, lang, "description")}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    {t.services.learnMore}
                    <ArrowRight className="size-4 arrow-flip transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={pick(active, lang, "title")}
          >
            <div className="absolute inset-0 bg-navy/50 backdrop-blur-sm" onClick={() => setActive(null)} />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-t-[2rem] bg-white p-6 shadow-soft sm:rounded-[2rem] sm:p-9"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label={t.services.close}
                className="absolute end-4 top-4 grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-brand hover:text-brand"
              >
                <X className="size-4" aria-hidden="true" />
              </button>

              <span className="grid size-14 place-items-center rounded-2xl bg-brand text-white shadow-float">
                <ServiceIcon name={active.icon} className="size-7" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-navy sm:text-3xl">
                {pick(active, lang, "title")}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {pick(active, lang, "description")}
              </p>
              <div className="hairline my-6" />
              <p className="text-[0.95rem] leading-relaxed text-navy/80">{pick(active, lang, "details")}</p>
              <p className="mt-5 rounded-2xl bg-surface p-4 text-xs leading-relaxed text-muted">
                {t.services.modalNote}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setActive(null);
                    window.setTimeout(() => scrollToId("contact"), 220);
                  }}
                  className="btn btn-primary flex-1"
                >
                  <CalendarCheck className="size-4" aria-hidden="true" />
                  {t.services.book}
                </button>
                <button type="button" onClick={() => setActive(null)} className="btn btn-outline">
                  {t.services.close}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {loading && (
        <p className="sr-only" role="status">
          <Loader2 className="inline size-4 animate-spin" aria-hidden="true" />
          {t.services.loading}
        </p>
      )}
    </section>
  );
}
