import { useLanguage } from "../lib/i18n";
import { BrandLockup } from "../components/Brand";
import { scrollToId } from "../lib/format";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="border-b border-line bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center px-5 sm:px-8">
          <BrandLockup href="/#accueil" />
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-5 py-20 text-center">
        <div>
          <p className="font-display text-7xl text-brand/25 sm:text-8xl">404</p>
          <h1 className="mt-2 text-2xl font-semibold text-navy sm:text-3xl">{t.notFound.title}</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">{t.notFound.text}</p>
          <button type="button" onClick={() => scrollToId("accueil")} className="btn btn-primary mt-8">
            {t.notFound.back}
          </button>
        </div>
      </main>
    </div>
  );
}
