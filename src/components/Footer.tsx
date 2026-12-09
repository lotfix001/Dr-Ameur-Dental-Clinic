import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "../lib/i18n";
import { useSiteData } from "../lib/site-data";
import { prettyPhone, scrollToId, telHref } from "../lib/format";
import { BrandLockup } from "./Brand";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";

export default function Footer() {
  const { t, lang } = useLanguage();
  const { settings } = useSiteData();
  const digits = settings.whatsapp_digits || "213559163476";
  const address = lang === "ar" ? settings.address_ar : settings.address_fr;
  const hours = lang === "ar" ? settings.hours_ar : settings.hours_fr;

  const links = [
    { id: "accueil", label: t.nav.home },
    { id: "apropos", label: t.nav.about },
    { id: "services", label: t.nav.services },
    { id: "clinique", label: t.nav.clinic },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <footer className="relative overflow-hidden bg-navy-900 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_0%,rgba(57,198,197,0.18),transparent)]"
      />
      <img
        src="/brand/tooth-neon.png"
        alt=""
        aria-hidden="true"
        className="watermark absolute -bottom-16 start-[-6%] w-[46rem] max-w-none opacity-[0.10]"
        draggable={false}
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLockup
              variant="light"
              href="/#accueil"
              onClick={() => {
                if (window.location.pathname === "/") {
                  scrollToId("accueil");
                } else {
                  window.location.href = "/#accueil";
                }
              }}
            />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">{t.footer.description}</p>
            <div className="mt-6 flex gap-3">
              <a
                href={settings.instagram}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Instagram"
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all hover:-translate-y-0.5 hover:border-aqua hover:text-aqua"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href={settings.facebook}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Facebook"
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all hover:-translate-y-0.5 hover:border-aqua hover:text-aqua"
              >
                <FacebookIcon className="size-4" />
              </a>
              <a
                href={`https://wa.me/${digits}`}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="WhatsApp"
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all hover:-translate-y-0.5 hover:border-aqua hover:text-aqua"
              >
                <WhatsAppIcon className="size-4 text-[#25D366]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-aqua">{t.footer.navigation}</h3>
            <ul className="mt-5 space-y-2.5">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(link.id)}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-aqua">{t.footer.contact}</h3>
            <ul className="mt-5 space-y-3.5 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-aqua/80" aria-hidden="true" />
                <span>{address}</span>
              </li>
              <li>
                <a href={telHref(settings.phone)} className="flex items-center gap-2.5 transition-colors hover:text-white">
                  <Phone className="size-4 shrink-0 text-aqua/80" aria-hidden="true" />
                  <span dir="ltr">{prettyPhone(settings.phone)}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${digits}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="size-4 shrink-0 text-aqua/80" />
                  <span dir="ltr">{prettyPhone(settings.whatsapp)}</span>
                </a>
              </li>
              {settings.email && (
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <Mail className="size-4 shrink-0 text-aqua/80" aria-hidden="true" />
                    <span dir="ltr">{settings.email}</span>
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-aqua/80" aria-hidden="true" />
                <span>{hours}</span>
              </li>
              <li>
                <a
                  href={settings.maps_link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-aqua transition-colors hover:text-white"
                >
                  {t.location.directions}
                  <ArrowUp className="size-3.5 rotate-45" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-aqua">{t.footer.hours}</h3>
            <p className="mt-5 text-sm text-white/70">{hours}</p>
            <p className="mt-3 text-xs leading-relaxed text-white/45">{t.footer.illustration}</p>
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-white/45">
                Dr Ameur Dental Clinic
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/70">
                {(lang === "ar" ? settings.tagline_ar : settings.tagline_fr)
                  .split("·")
                  .map((part) => (
                    <span key={part} className="block">{part.trim()}</span>
                  ))}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/50">{t.footer.copyright}</p>
          <a href="/mentions-legales" className="text-xs text-white/60 underline-offset-4 transition-colors hover:text-aqua hover:underline">
            {t.footer.legal}
          </a>
        </div>
      </div>
    </footer>
  );
}
