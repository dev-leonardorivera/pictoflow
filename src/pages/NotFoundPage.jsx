import { Link } from "react-router-dom";
import SiteLayout from "../components/templates/SiteLayout.jsx";
import { useTranslation } from "../i18n/LanguageContext.jsx";

export default function NotFoundPage() {
  const { t, language } = useTranslation();

  return (
    <SiteLayout>
      <section className="mx-auto grid min-h-[50vh] max-w-2xl content-center justify-items-center rounded-xl border border-line bg-panel px-6 py-12 text-center">
        <div className="mb-5 grid h-16 w-16 place-items-center rounded-xl border border-line bg-raised font-mono text-xl font-bold text-accent">
          404
        </div>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">404 / NOT FOUND</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground">{t("notFound.title")}</h1>
        <p className="mt-3 max-w-md leading-7 text-muted">{t("notFound.description")}</p>
        <Link
          to={language === "en" ? "/en" : "/"}
          className="mt-7 inline-flex rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-[#0B0D10] transition-colors hover:bg-accent-hover"
        >
          {t("notFound.home")}
        </Link>
      </section>
    </SiteLayout>
  );
}
