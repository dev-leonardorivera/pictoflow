import { FORMATS } from "../../constants/formats.js";
import { useTranslation } from "../../i18n/LanguageContext.jsx";

export default function FormatSelector({ value, onChange, disabled }) {
  const { t } = useTranslation();
  return (
    <div>
      <label htmlFor="format" className="mb-2 block text-sm font-semibold text-foreground">
        {t("format.convertTo")}
      </label>
      <div className="relative max-w-xs">
        <select
          id="format"
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none rounded-lg border border-line bg-raised px-3 py-2.5 pr-10 font-mono text-sm font-semibold text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25 disabled:opacity-60"
        >
          {Object.entries(FORMATS).map(([mimeType, details]) => (
            <option key={mimeType} value={mimeType}>
              {details.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
        >
          <path
            d="m5 7.5 5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <p className="mt-2 text-xs text-muted">
        {t("format.compatibility")}
      </p>
    </div>
  );
}
