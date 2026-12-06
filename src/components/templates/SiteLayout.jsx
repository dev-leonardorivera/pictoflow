import SiteHeader from "../organisms/SiteHeader.jsx";
import { Link } from "react-router-dom";
import { useTranslation } from "../../i18n/LanguageContext.jsx";

export default function SiteLayout({ children }) {
  const { t, language } = useTranslation();
  const paths =
    language === "en"
      ? { terms: "/en/terms", privacy: "/en/privacy", cookies: "/en/cookies" }
      : { terms: "/terminos", privacy: "/privacidad", cookies: "/cookies" };
  return (
    <main className="mx-auto max-w-5xl px-4 py-7 text-foreground antialiased sm:px-6 sm:py-10">
      <SiteHeader />
      {children}
      <footer className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-line pt-5 text-xs text-muted sm:flex-row">
        <span>{t("footer.tagline")}</span>
        <nav aria-label={t("navigation.terms")} className="flex flex-wrap justify-center gap-x-4 gap-y-2">
          <Link className="transition-colors hover:text-accent" to={paths.terms}>{t("footer.terms")}</Link>
          <Link className="transition-colors hover:text-accent" to={paths.privacy}>{t("footer.privacy")}</Link>
          <Link className="transition-colors hover:text-accent" to={paths.cookies}>{t("footer.cookies")}</Link>
        </nav>
        <span>PNG · JPG · WEBP</span>
      </footer>
    </main>
  );
}
