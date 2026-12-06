import { useTranslation } from "../../i18n/LanguageContext.jsx";

export default function LanguageSwitcher({ className = "", id = "language-switcher" }) {
  const { language, setLanguage, t } = useTranslation();

  return (
    <label className={`inline-flex items-center gap-2 text-sm ${className}`} htmlFor={id}>
      <span className="font-medium">{t("language.label")}</span>
      <select
        id={id}
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        aria-label={t("a11y.languageSelector")}
        className="rounded-lg border border-line bg-raised px-2.5 py-2 text-sm font-medium text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25"
      >
        <option value="es">{t("language.spanish")}</option>
        <option value="en">{t("language.english")}</option>
      </select>
    </label>
  );
}
