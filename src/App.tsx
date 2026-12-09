import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider, useLanguage } from "./lib/i18n";
import Home from "./pages/Home";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";

function DocumentMeta() {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title =
      lang === "ar"
        ? "عيادة دكتور عمّور للأسنان — البليدة"
        : "Dr Ameur Dental Clinic — Cabinet dentaire à Blida";
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        "content",
        lang === "ar"
          ? "عيادة دكتور عمّور للأسنان في قلب البليدة، شارع عشرين متراً. رعاية أسنان احترافية في بيئة عصرية. احجزوا موعدكم على 028840863 أو واتساب."
          : "Dr Ameur Dental Clinic, cabinet dentaire au cœur de Blida, boulevard des 20 mètres. Rendez-vous au 028 840 863 ou sur WhatsApp."
      );
    }
  }, [lang]);

  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <DocumentMeta />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mentions-legales" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
