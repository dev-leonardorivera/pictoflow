import { useTranslation } from "../../i18n/LanguageContext.jsx";

const tabs = [
  { id: "convert", key: "tabs.convert" },
  { id: "compress", key: "tabs.compress" },
];

export default function ToolTabs({ activeTab, onChange }) {
  const { t } = useTranslation();
  return (
    <div
      role="tablist"
      aria-label={t("a11y.imageTools")}
      className="mb-4 inline-flex rounded-lg border border-line bg-panel p-1"
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          id={`tab-${tab.id}`}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls={`panel-${tab.id}`}
          onClick={() => onChange(tab.id)}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition sm:px-4 ${
            activeTab === tab.id
              ? "bg-accent text-[#0B0D10]"
              : "text-muted hover:bg-raised hover:text-foreground"
          }`}
        >
          {t(tab.key)}
        </button>
      ))}
    </div>
  );
}
