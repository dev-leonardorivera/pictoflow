import BrandMark from "../atoms/BrandMark.jsx";
import LanguageSwitcher from "../molecules/LanguageSwitcher.jsx";
import { useTranslation } from "../../i18n/LanguageContext.jsx";

export default function SiteHeader() {
  const { t } = useTranslation();
  return (
    <header className="mb-8 flex items-center justify-between gap-3 border-b border-line pb-5">
      <div className="flex items-center gap-3">
        <BrandMark />
        <div>
          <p className="font-mono text-lg font-bold tracking-tight">PictoFlow</p>
          <p className="text-sm text-muted">{t("header.tagline")}</p>
        </div>
      </div>
      <LanguageSwitcher className="shrink-0" />
    </header>
  );
}
