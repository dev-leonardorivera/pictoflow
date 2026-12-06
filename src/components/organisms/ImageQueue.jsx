import { FORMATS } from "../../constants/formats.js";
import Button from "../atoms/Button.jsx";
import Spinner from "../atoms/Spinner.jsx";
import ImageRow from "../molecules/ImageRow.jsx";
import { useTranslation } from "../../i18n/LanguageContext.jsx";

export default function ImageQueue({
  items,
  format,
  isConverting,
  onRemove,
  onClear,
  onConvert,
  onDownload,
  onDownloadZip,
}) {
  const { t } = useTranslation();
  const convertedCount = items.filter((item) => item.blob).length;
  const failedCount = items.filter((item) => item.error).length;
  const status = isConverting
    ? t("queue.processing", { completed: convertedCount + failedCount, total: items.length })
    : convertedCount
      ? `${t(convertedCount === 1 ? "queue.convertedOne" : "queue.convertedMany", { count: convertedCount })}${failedCount ? ` · ${t("queue.withErrors", { count: failedCount })}` : ""}`
      : t("queue.readyToConvert");

  return (
    <section className="mt-7" aria-label={t("queue.imageList")}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold">
            {t("queue.yourImages")}{" "}
            <span className="ml-1 rounded-md border border-line bg-raised px-2 py-0.5 font-mono text-xs font-medium text-muted">
              {items.length}
            </span>
          </h2>
          <p aria-live="polite" className="mt-1 text-xs text-muted">
            {status}
          </p>
        </div>
        <Button
          type="button"
          variant="subtle"
          className="px-3 py-2 text-xs"
          disabled={isConverting}
          onClick={onClear}
        >
          {t("queue.removeAll")}
        </Button>
      </div>
      <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-panel">
        {items.map((item) => (
          <ImageRow
            key={item.id}
            item={item}
            format={format}
            converting={isConverting}
            onDownload={onDownload}
            onRemove={onRemove}
          />
        ))}
      </ul>
      <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-muted">
          {t("queue.conversionPrivacy")}
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            type="button"
            variant="dark"
            disabled={!convertedCount || isConverting}
            onClick={onDownloadZip}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
              <path
                d="M5 8.5h14A1.5 1.5 0 0 1 20.5 10v9a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19v-9A1.5 1.5 0 0 1 5 8.5Z"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="M8 8.5V6A1.5 1.5 0 0 1 9.5 4.5h5A1.5 1.5 0 0 1 16 6v2.5M12 11v6m0 0 2.5-2.5M12 17l-2.5-2.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {t("queue.downloadAll")}
          </Button>
          <Button
            type="button"
            disabled={!items.length || isConverting}
            onClick={onConvert}
          >
            {isConverting ? (
              <>
                <Spinner /> {t("queue.converting")}
              </>
            ) : (
              <>
                {t("queue.convertButton", { format: FORMATS[format].label })}
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                  <path
                    d="M4 10h12m0 0-5-5m5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </>
            )}
          </Button>
        </div>
      </div>
    </section>
  );
}
