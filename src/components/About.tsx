import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import { useLanguage } from "../lib/i18n";
import { useSiteData } from "../lib/site-data";
import { scrollToId, telHref } from "../lib/format";
import { BrandMark } from "./Brand";
import { Reveal, RevealImage } from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  const { t } = useLanguage();
  const { settings } = useSiteData();

  return (
    <section id="apropos" className="section relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-32 top-24 size-[30rem] rounded-full bg-aqua/10 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2.6rem] border border-brand/15 transition-colors"
          />
          <RevealImage
            src="/images/clinic-wall.jpg"
            alt={t.about.imageAlt}
            className="aspect-[2/3] rounded-[2rem] shadow-soft"
          />
          <div className="card absolute -bottom-8 -start-3 w-[15rem] !rounded-2xl !p-4 sm:-start-8 sm:!p-5">
            <BrandMark className="h-7 w-auto" />
            <p className="mt-3 text-sm font-semibold leading-snug text-navy">{t.about.badgeTitle}</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
              <MapPin className="size-3.5 text-brand" aria-hidden="true" />
              {t.about.badgeText}
            </p>
          </div>
          <div
            aria-hidden="true"
            className="absolute -top-5 end-4 rounded-full bg-brand px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white shadow-float sm:-end-6"
          >
            {t.about.badgeText}
          </div>
        </Reveal>

        <div>
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{t.about.p1}</p>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{t.about.p2}</p>
          </Reveal>

          <Reveal delay={0.16}>
            <ul className="mt-7 space-y-3.5">
              {t.about.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-aqua-soft text-brand">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-[0.95rem] font-medium text-navy/85">{bullet}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="button" onClick={() => scrollToId("services")} className="btn btn-primary">
                {t.about.cta}
                <ArrowRight className="size-4 arrow-flip" aria-hidden="true" />
              </button>
              <a href={telHref(settings.phone)} className="btn btn-outline">
                <Phone className="size-4" aria-hidden="true" />
                {t.about.ctaSecondary}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
