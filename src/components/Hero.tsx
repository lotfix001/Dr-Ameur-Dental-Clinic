import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarCheck, Languages, MapPin, Phone, Sparkles } from "lucide-react";
import { useLanguage } from "../lib/i18n";
import { useSiteData } from "../lib/site-data";
import { scrollToId, telHref, prettyPhone } from "../lib/format";
import { RevealImage } from "./Reveal";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { t } = useLanguage();
  const { settings } = useSiteData();
  const reduce = useReducedMotion();

  const trust = [
    { icon: CalendarCheck, label: t.hero.trust[0] },
    { icon: MapPin, label: t.hero.trust[1] },
    { icon: Languages, label: t.hero.trust[2] },
  ];

  return (
    <section id="accueil" className="relative overflow-hidden bg-surface">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 start-[-12%] size-[38rem] rounded-full bg-aqua/15 blur-3xl" />
        <div className="absolute -bottom-24 end-[-10%] size-[32rem] rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute inset-0 bg-dots opacity-50 [mask-image:radial-gradient(55%_45%_at_50%_35%,black,transparent)]" />
        <img
          src="/brand/logo-watermark-1024.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-x-0 top-4 mx-auto w-[44rem] max-w-none select-none opacity-[0.06] sm:w-[58rem] lg:w-[70rem]"
          draggable={false}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-36">
        <div className="lg:col-span-6">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-brand/15 bg-white/80 px-4 py-2 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-brand shadow-sm backdrop-blur"
          >
            <Sparkles className="size-3.5" aria-hidden="true" />
            {t.hero.eyebrow}
          </motion.p>

          <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.03em] text-navy sm:text-6xl lg:text-[4.1rem] xl:text-[4.5rem]">
            <motion.span
              className="block"
              initial={reduce ? false : { opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: EASE }}
            >
              {t.hero.titleLead}
            </motion.span>
            <motion.span
              className="text-gradient-brand mt-1 block pb-2"
              initial={reduce ? false : { opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            >
              {t.hero.titleHighlight}
            </motion.span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.32, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44, ease: EASE }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button type="button" onClick={() => scrollToId("contact")} className="btn btn-primary">
              {t.hero.primary}
              <ArrowRight className="size-4 arrow-flip" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => scrollToId("apropos")} className="btn btn-outline">
              {t.hero.secondary}
            </button>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {trust.map((item) => (
              <li key={item.label} className="flex items-center gap-2 text-[0.82rem] font-medium text-navy/70">
                <item.icon className="size-4 text-brand" aria-hidden="true" />
                {item.label}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="relative lg:col-span-6">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease: EASE }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-aqua/25 via-transparent to-brand/15 blur-2xl"
            />
            <RevealImage
              src="/images/hero-room.jpg"
              alt={t.hero.imageAlt}
              priority
              className="relative aspect-[4/5] rounded-[2rem] shadow-soft sm:aspect-[16/11] lg:aspect-[5/5.2] xl:aspect-[5/5]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 rounded-b-[2rem] bg-gradient-to-t from-navy/55 to-transparent"
            />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-white sm:inset-x-7 sm:bottom-7">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-white/80">
                Dr Ameur Dental Clinic
              </p>
              <p className="rounded-full bg-white/15 px-3 py-1.5 text-[0.7rem] font-semibold backdrop-blur">
                Blida · Algérie
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
            className="absolute -start-4 top-8 hidden sm:block lg:-start-10"
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -9, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="card flex w-[15.5rem] items-start gap-3 !rounded-2xl !p-4"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-aqua-soft text-brand">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">
                  {t.hero.cardLocationTitle}
                </span>
                <span className="mt-1 block text-sm font-semibold leading-snug text-navy">
                  {t.hero.cardLocation}
                </span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
            className="absolute -bottom-7 end-4 hidden sm:block lg:-end-8"
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="card flex w-[16.5rem] items-center gap-3 !rounded-2xl !p-4"
            >
              <a
                href={telHref(settings.phone)}
                className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-white transition-transform hover:scale-105"
                aria-label={t.appointment.call}
              >
                <Phone className="size-5" aria-hidden="true" />
              </a>
              <span>
                <span className="block text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">
                  {t.hero.cardBookingTitle}
                </span>
                <span className="mt-1 block text-sm font-semibold text-navy" dir="ltr">
                  {prettyPhone(settings.phone)}
                </span>
                <span className="block text-xs text-muted">{t.hero.cardBooking}</span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
            className="absolute -end-3 -top-8 hidden size-28 place-items-center rounded-full bg-white shadow-float sm:grid lg:-end-8"
            aria-hidden="true"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow [direction:ltr]">
              <defs>
                <path id="hero-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <text className="fill-navy text-[8px] font-semibold uppercase tracking-[0.2em]">
                <textPath href="#hero-circle">Dr Ameur · Dental Clinic · Blida ·</textPath>
              </text>
            </svg>
            <img src="/brand/logo-mark.png" alt="" aria-hidden="true" className="absolute size-12 object-contain" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
