import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Gallery from "../components/Gallery";
import Reviews from "../components/Reviews";
import Location from "../components/Location";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import { useLanguage } from "../lib/i18n";
import { useSiteData } from "../lib/site-data";
import { scrollToId } from "../lib/format";

export default function Home() {
  const { t } = useLanguage();
  const { error, refresh } = useSiteData();

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const timer = window.setTimeout(() => scrollToId(hash), 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <main id="contenu">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Reviews />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />

      {error && (
        <div
          role="alert"
          className="fixed inset-x-4 bottom-24 z-50 mx-auto max-w-md rounded-2xl border border-[#f3c9c6] bg-white p-4 shadow-float sm:inset-x-auto sm:start-6 sm:bottom-6 sm:mx-0 sm:w-80"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-[#c9463f]" aria-hidden="true" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-navy">{t.common.error}</p>
              <button
                type="button"
                onClick={refresh}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                {t.common.retry}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
