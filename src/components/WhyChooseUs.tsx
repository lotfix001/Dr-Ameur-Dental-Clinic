import { Armchair, HeartHandshake, HeartPulse, MapPin, MessagesSquare, PhoneCall } from "lucide-react";
import { useLanguage } from "../lib/i18n";
import { Reveal } from "./Reveal";
import SectionHeading from "./SectionHeading";
import { BrandMark } from "./Brand";

const ICONS = [HeartHandshake, Armchair, HeartPulse, MapPin, PhoneCall];

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section id="pourquoi" className="section relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} subtitle={t.why.subtitle} align="center" />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <Reveal className="lg:row-span-3">
            <div className="relative h-full min-h-[26rem] overflow-hidden rounded-[2rem] bg-navy shadow-soft">
              <img
                src="/images/clinic-reception.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy/80 to-navy/40" />
              <BrandMark variant="light" className="absolute -bottom-6 -start-6 w-[24rem] max-w-none opacity-15" />
              <div className="relative flex h-full flex-col justify-end p-8 sm:p-10">
                <div className="mb-auto flex items-center gap-3">
                  <BrandMark variant="light" className="h-8 w-auto opacity-90" />
                  <span className="text-[0.62rem] font-bold uppercase tracking-[0.24em] text-white/60">
                    Dr Ameur Dental Clinic
                  </span>
                </div>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-aqua backdrop-blur">
                  <MessagesSquare className="size-3.5" aria-hidden="true" />
                  {t.why.eyebrow}
                </span>
                <h3 className="mt-5 text-2xl font-semibold leading-snug text-white sm:text-3xl">
                  {t.why.featureTitle}
                </h3>
                <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-white/75">
                  {t.why.featureText}
                </p>
              </div>
            </div>
          </Reveal>

          {t.why.items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <Reveal key={item.title} delay={index * 0.08} className={index === t.why.items.length - 1 ? "lg:col-span-2" : undefined}>
                <div className="group h-full rounded-[2rem] border border-line bg-surface p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/25 hover:bg-white hover:shadow-card">
                  <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand shadow-sm transition-all duration-500 group-hover:bg-brand group-hover:text-white">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold leading-snug text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
