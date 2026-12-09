import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useLanguage } from "../lib/i18n";
import { useSiteData } from "../lib/site-data";
import { useLockBody } from "../lib/use-lock-body";
import { cn } from "../lib/cn";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./Reveal";

export default function Gallery() {
  const { t, lang } = useLanguage();
  const { gallery, loading } = useSiteData();
  const [filterIdx, setFilterIdx] = useState(-1);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const categoryOf = useCallback(
    (item: (typeof gallery)[number]) => (lang === "ar" ? item.category_ar : item.category_fr),
    [lang]
  );
  const captionOf = useCallback(
    (item: (typeof gallery)[number]) => (lang === "ar" ? item.caption_ar : item.caption_fr),
    [lang]
  );
  const altOf = useCallback(
    (item: (typeof gallery)[number]) => (lang === "ar" ? item.alt_ar : item.alt_fr),
    [lang]
  );

  const categories = useMemo(
    () => Array.from(new Set(gallery.map((item) => categoryOf(item)))),
    [gallery, categoryOf]
  );

  useEffect(() => {
    if (filterIdx >= categories.length) setFilterIdx(-1);
  }, [categories.length, filterIdx]);

  const items = filterIdx === -1 ? gallery : gallery.filter((item) => categoryOf(item) === categories[filterIdx]);

  useLockBody(lightbox !== null);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (delta: number) => {
      if (items.length === 0) return;
      setLightbox((prev) => {
        const current = prev === null ? 0 : prev;
        return (current + delta + items.length) % items.length;
      });
    },
    [items.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(lang === "ar" ? -1 : 1);
      if (event.key === "ArrowLeft") step(lang === "ar" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, close, step, lang]);

  const activeItem = lightbox !== null ? items[lightbox] : null;

  return (
    <section id="clinique" className="section relative overflow-hidden bg-surface">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} subtitle={t.gallery.subtitle} />
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t.gallery.eyebrow}>
              <button
                type="button"
                onClick={() => setFilterIdx(-1)}
                className={cn(
                  "rounded-full border px-4 py-2 text-[0.82rem] font-semibold transition-all duration-300",
                  filterIdx === -1
                    ? "border-brand bg-brand text-white shadow-sm"
                    : "border-line bg-white text-navy/75 hover:border-brand/40 hover:text-brand"
                )}
              >
                {t.gallery.all}
              </button>
              {categories.map((category, index) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilterIdx(index)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-[0.82rem] font-semibold transition-all duration-300",
                    filterIdx === index
                      ? "border-brand bg-brand text-white shadow-sm"
                      : "border-line bg-white text-navy/75 hover:border-brand/40 hover:text-brand"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {loading ? (
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className={cn("animate-pulse rounded-2xl bg-white/80", index === 0 ? "col-span-2 row-span-2" : "aspect-square")}
              />
            ))}
          </div>
        ) : gallery.length === 0 ? (
          <p className="mt-12 text-sm text-muted">{t.gallery.empty}</p>
        ) : (
          <>
            <motion.div layout className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {items.map((item, index) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35 }}
                    onClick={() => setLightbox(index)}
                    aria-label={`${t.gallery.open} — ${captionOf(item)}`}
                    className={cn(
                      "group relative overflow-hidden rounded-2xl sm:rounded-3xl",
                      index === 0 ? "col-span-2 row-span-2 aspect-auto" : "aspect-square"
                    )}
                  >
                    <img
                      src={item.image_url}
                      alt={altOf(item)}
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                    className={cn(
                      "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105",
                      item.image_url.includes("clinic-") ? "object-top" : "object-center"
                    )}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/5 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4 text-start">
                      <span>
                        <span className="block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-aqua">
                          {categoryOf(item)}
                        </span>
                        <span className="mt-1 block text-sm font-semibold text-white">{captionOf(item)}</span>
                      </span>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100">
                        <Expand className="size-4" aria-hidden="true" />
                      </span>
                    </span>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
            <p className="mt-6 text-xs text-muted">{t.gallery.note}</p>
          </>
        )}
      </div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-900/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={t.gallery.open}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label={t.gallery.close}
              className="absolute end-5 top-5 z-10 grid size-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/25"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(lang === "ar" ? 1 : -1);
              }}
              aria-label={t.gallery.previous}
              className="absolute start-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/25 sm:start-6"
            >
              <ChevronLeft className="size-5 rotate-flip" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(lang === "ar" ? -1 : 1);
              }}
              aria-label={t.gallery.next}
              className="absolute end-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/25 sm:end-6"
            >
              <ChevronRight className="size-5 rotate-flip" aria-hidden="true" />
            </button>

            <motion.figure
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[86vh] w-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={activeItem.image_url}
                alt={altOf(activeItem)}
                className="mx-auto max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-white">
                <span>
                  <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-aqua">
                    {categoryOf(activeItem)}
                  </span>
                  <span className="mt-1 block text-sm font-medium">{captionOf(activeItem)}</span>
                </span>
                <span className="text-xs text-white/60" dir="ltr">
                  {(lightbox ?? 0) + 1} / {items.length}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
