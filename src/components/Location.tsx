import { ExternalLink, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import OpeningHours from "./OpeningHours";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";
import { useLanguage } from "../lib/i18n";
import { useSiteData } from "../lib/site-data";
import { prettyPhone, telHref, whatsappHref } from "../lib/format";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

export default function Location() {
  const { t, lang } = useLanguage();
  const { settings } = useSiteData();
  const digits = settings.whatsapp_digits || "213559163476";
  const address = lang === "ar" ? settings.address_ar : settings.address_fr;

  const rows = [
    { icon: MapPin, label: t.location.address, value: address, dir: undefined as string | undefined, href: undefined },
    { icon: Phone, label: t.location.phone, value: prettyPhone(settings.phone), dir: "ltr", href: undefined },
    { icon: MessageCircle, label: t.location.whatsapp, value: prettyPhone(settings.whatsapp), dir: "ltr", href: undefined },
    {
      icon: Mail,
      label: t.location.email,
      value: settings.email,
      dir: "ltr",
      href: settings.email ? `mailto:${settings.email}` : undefined,
    },
  ];

  return (
    <section id="contact" className="section relative overflow-hidden bg-surface">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.location.eyebrow} title={t.location.title} subtitle={t.location.subtitle} />

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <Reveal delay={0.05} className="lg:col-span-3">
            <div className="overflow-hidden rounded-[2rem] border border-line bg-white shadow-card">
              <div className="relative h-[20rem] sm:h-[26rem] lg:h-full lg:min-h-[30rem]">
                <div className="absolute inset-0 grid place-items-center bg-surface p-8 text-center">
                  <div>
                    <MapPin className="mx-auto size-8 text-brand/40" aria-hidden="true" />
                    <p className="mt-3 text-sm font-semibold text-navy">Dr Ameur Dental Clinic</p>
                    <p className="mt-1 text-xs text-muted">{address}</p>
                  </div>
                </div>
                <iframe
                  title={t.location.mapTitle}
                  src={settings.maps_embed}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-2">
            <div className="flex h-full flex-col rounded-[2rem] border border-line bg-white p-6 shadow-card sm:p-8">
              <h3 className="text-xl font-semibold text-navy">Dr Ameur Dental Clinic</h3>
              <p className="mt-1 text-sm text-muted">{lang === "ar" ? settings.city_ar : settings.city_fr}</p>

              <dl className="mt-6 space-y-4">
                {rows.map((row) => (
                  <div key={row.label} className="flex items-start gap-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-aqua-soft text-brand">
                      <row.icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">{row.label}</dt>
                      <dd className="mt-0.5 text-sm font-medium text-navy" dir={row.dir}>
                        {row.href ? (
                          <a href={row.href} className="transition-colors hover:text-brand hover:underline">
                            {row.value}
                          </a>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-5">
                <OpeningHours />
              </div>

              <div className="mt-7 grid gap-3">
                <a href={telHref(settings.phone)} className="btn btn-primary w-full">
                  <Phone className="size-4" aria-hidden="true" />
                  {t.location.call}
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={whatsappHref(digits)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-whatsapp !px-3 text-[0.82rem]"
                  >
                    <WhatsAppIcon className="size-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a
                    href={settings.maps_link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-outline !px-3 text-[0.82rem]"
                  >
                    <Navigation className="size-4" aria-hidden="true" />
                    {t.location.directions}
                  </a>
                </div>
              </div>

              <div className="mt-auto border-t border-line pt-6">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">{t.location.social}</p>
                <div className="mt-3 flex gap-3">
                  <a
                    href={settings.instagram}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Instagram — Dr Ameur Dental Clinic"
                    className="group flex flex-1 items-center justify-center gap-2 rounded-2xl border border-line px-3 py-3 text-xs font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand"
                  >
                    <InstagramIcon className="size-4" />
                    Instagram
                    <ExternalLink className="size-3 text-muted/60 transition-colors group-hover:text-brand" aria-hidden="true" />
                  </a>
                  <a
                    href={settings.facebook}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Facebook — Dr Ameur Dental Clinic"
                    className="group flex flex-1 items-center justify-center gap-2 rounded-2xl border border-line px-3 py-3 text-xs font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand"
                  >
                    <FacebookIcon className="size-4" />
                    Facebook
                    <ExternalLink className="size-3 text-muted/60 transition-colors group-hover:text-brand" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
