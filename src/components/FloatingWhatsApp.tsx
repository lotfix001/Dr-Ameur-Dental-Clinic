import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../lib/i18n";
import { useSiteData } from "../lib/site-data";
import { whatsappHref } from "../lib/format";
import { WhatsAppIcon } from "./WhatsAppIcon";

export default function FloatingWhatsApp() {
  const { t, lang } = useLanguage();
  const { settings } = useSiteData();
  const reduce = useReducedMotion();
  const digits = settings.whatsapp_digits || "213559163476";
  const message =
    lang === "ar"
      ? "مرحباً، أود التواصل مع عيادة دكتور عمّور للأسنان."
      : "Bonjour, je souhaite contacter le cabinet Dr Ameur Dental Clinic.";

  return (
    <motion.a
      href={whatsappHref(digits, message)}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={t.appointment.whatsapp}
      initial={reduce ? false : { opacity: 0, scale: 0.6, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-5 end-5 z-40 sm:bottom-7 sm:end-7"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-pulse-ring"
      />
      <span className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_18px_35px_-14px_rgba(37,211,102,0.85)] transition-transform duration-300 hover:scale-110 sm:size-16">
        <WhatsAppIcon className="size-7 sm:size-8" />
      </span>
      <span className="pointer-events-none absolute end-full top-1/2 me-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-navy px-3.5 py-2 text-xs font-semibold text-white opacity-0 shadow-float transition-all duration-300 group-hover:opacity-100">
        {t.appointment.whatsapp}
      </span>
    </motion.a>
  );
}
