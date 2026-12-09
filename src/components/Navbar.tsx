import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";
import { LiveStatusPill } from "./OpeningHours";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { BrandLockup } from "./Brand";
import { useLanguage } from "../lib/i18n";
import { scrollToId, telHref, prettyPhone } from "../lib/format";
import { useSiteData } from "../lib/site-data";
import { useLockBody } from "../lib/use-lock-body";
import { cn } from "../lib/cn";

const SECTIONS = ["apropos", "services", "clinique", "contact"] as const;

export default function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const { settings } = useSiteData();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useLockBody(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const links = [
    { id: "apropos", label: t.nav.about },
    { id: "services", label: t.nav.services },
    { id: "clinique", label: t.nav.clinic },
    { id: "contact", label: t.nav.contact },
  ];

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(id), open ? 340 : 0);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-line/80 bg-white/85 shadow-[0_10px_40px_-26px_rgba(18,48,71,0.55)] backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <div
          className={cn(
            "hidden overflow-hidden border-b border-navy/10 bg-navy text-white transition-all duration-500 lg:block",
            scrolled ? "max-h-0 opacity-0" : "max-h-11 opacity-100"
          )}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 text-[0.78rem]">
            <div className="flex items-center gap-6">
              <a
                href={telHref(settings.phone)}
                className="inline-flex items-center gap-2 py-2.5 text-white/85 transition-colors hover:text-aqua"
              >
                <Phone className="size-3.5" aria-hidden="true" />
                <span className="font-medium tracking-wide" dir="ltr">
                  {prettyPhone(settings.phone)}
                </span>
              </a>
              <span className="hidden h-3.5 w-px bg-white/20 xl:block" />
              <span className="hidden items-center gap-2 py-2.5 text-white/70 xl:inline-flex">
                {t.topbar.address}
              </span>
            </div>
            <div className="flex items-center gap-5">
              <LiveStatusPill dark />
              <span className="h-3.5 w-px bg-white/20" />
              <a
                href={settings.instagram}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Instagram"
                className="transition-transform duration-300 hover:scale-110"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href={settings.facebook}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Facebook"
                className="transition-transform duration-300 hover:scale-110"
              >
                <FacebookIcon className="size-4" />
              </a>
              <a
                href={`https://wa.me/${settings.whatsapp_digits || "213559163476"}`}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="WhatsApp"
                className="transition-transform duration-300 hover:scale-110"
              >
                <WhatsAppIcon className="size-4 text-[#25D366]" />
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <BrandLockup onClick={() => go("accueil")} />

          <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                className={cn(
                  "relative py-2 text-[0.9rem] font-medium transition-colors duration-300",
                  active === link.id ? "text-brand" : "text-navy/75 hover:text-navy"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-aqua to-brand transition-all duration-300",
                    active === link.id ? "opacity-100" : "opacity-0"
                  )}
                />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div
              className="hidden items-center rounded-full border border-navy/15 bg-white/70 p-1 text-[0.72rem] font-bold sm:flex"
              role="group"
              aria-label="Choisir la langue"
            >
              <button
                type="button"
                onClick={() => setLang("fr")}
                aria-pressed={lang === "fr"}
                className={cn(
                  "rounded-full px-3 py-1.5 transition-all duration-300",
                  lang === "fr" ? "bg-brand text-white shadow-sm" : "text-navy/70 hover:text-navy"
                )}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("ar")}
                aria-pressed={lang === "ar"}
                className={cn(
                  "rounded-full px-3 py-1.5 transition-all duration-300",
                  lang === "ar" ? "bg-brand text-white shadow-sm" : "text-navy/70 hover:text-navy"
                )}
              >
                AR
              </button>
            </div>

            <button
              type="button"
              onClick={() => go("contact")}
              className="btn btn-primary hidden !px-5 !py-2.5 text-[0.85rem] md:inline-flex"
            >
              {t.nav.book}
            </button>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.nav.menu}
              aria-expanded={open}
              className="inline-flex size-11 items-center justify-center rounded-full border border-navy/15 bg-white/70 text-navy transition-colors hover:border-brand hover:text-brand lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
          >
            <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: lang === "ar" ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: lang === "ar" ? "-100%" : "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 end-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-5">
                <BrandLockup onClick={() => go("accueil")} />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t.nav.close}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-navy/15 text-navy transition-colors hover:border-brand hover:text-brand"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Navigation mobile" className="flex-1 px-6 py-4">
                <ul className="space-y-1">
                  {links.map((link, index) => (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, x: lang === "ar" ? -20 : 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + index * 0.06 }}
                    >
                      <button
                        type="button"
                        onClick={() => go(link.id)}
                        className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left text-lg font-semibold text-navy transition-colors hover:bg-surface hover:text-brand"
                      >
                        {link.label}
                        <span className="text-brand/50" aria-hidden="true">
                          ↗
                        </span>
                      </button>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between rounded-2xl bg-surface px-4 py-3">
                  <span className="text-sm font-medium text-muted">Langue</span>
                  <div className="flex rounded-full bg-white p-1 text-xs font-bold" role="group">
                    {(["fr", "ar"] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        aria-pressed={lang === code}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 uppercase transition-all",
                          lang === code ? "bg-brand text-white" : "text-navy/70"
                        )}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
              </nav>

              <div className="space-y-3 border-t border-line px-6 py-6">
                <a href={telHref(settings.phone)} className="btn btn-primary w-full">
                  <Phone className="size-4" aria-hidden="true" />
                  <span dir="ltr">{prettyPhone(settings.phone)}</span>
                </a>
                <button type="button" onClick={() => go("contact")} className="btn btn-outline w-full">
                  {t.nav.book}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
