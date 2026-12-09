import { ArrowLeft } from "lucide-react";
import { useLanguage } from "../lib/i18n";
import { BrandLockup } from "../components/Brand";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import { Reveal } from "../components/Reveal";

export default function Legal() {
  const { t } = useLanguage();

  return (
    <>
      <header className="border-b border-line bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
          <BrandLockup href="/#accueil" />
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-brand hover:text-brand"
          >
            <ArrowLeft className="size-3.5 rotate-flip" aria-hidden="true" />
            {t.notFound.back}
          </a>
        </div>
      </header>

      <main className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">Dr Ameur Dental Clinic</p>
            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-navy sm:text-4xl">{t.legal.title}</h1>
            <p className="mt-3 text-sm text-muted">{t.legal.updated}</p>
          </Reveal>

          <div className="mt-10 space-y-6">
            {t.legal.sections.map((section, index) => (
              <Reveal key={section.title} delay={index * 0.05}>
                <section className="card !rounded-3xl !p-6 sm:!p-8">
                  <h2 className="text-lg font-semibold text-navy">{section.title}</h2>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{section.text}</p>
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
