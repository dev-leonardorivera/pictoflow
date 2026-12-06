import Button from "../atoms/Button.jsx";
import Spinner from "../atoms/Spinner.jsx";
import { useTranslation } from "../../i18n/LanguageContext.jsx";

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getSavings(item, t) {
  if (!item.result || !item.result.reduced) return t("queue.noFurtherReduction");
  const saved = item.result.originalSize - item.result.compressedSize;
  const percentage = Math.round((saved / item.result.originalSize) * 100);
  return `−${formatSize(saved)} (${percentage}%)`;
}

export default function CompressionQueue({
  items,
  isCompressing,
  onRemove,
  onClear,
  onCompress,
  onDownload,
  onDownloadZip,
}) {
  const { t } = useTranslation();
  const readyCount = items.filter((item) => item.blob).length;
  const completedCount = items.filter((item) => item.result || item.error).length;

  return (
    <section className="mt-7" aria-label={t("queue.compression")}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold">
            {t("queue.yourImages")}{" "}
            <span className="ml-1 rounded-md border border-line bg-raised px-2 py-0.5 font-mono text-xs font-medium text-muted">
              {items.length}
            </span>
          </h2>
          <p aria-live="polite" className="mt-1 text-xs text-muted">
            {isCompressing
              ? t("queue.processing", { completed: completedCount, total: items.length })
              : readyCount
                ? t(readyCount === 1 ? "queue.compressedOne" : "queue.compressedMany", { count: readyCount })
                : t("queue.readyToCompress")}
          </p>
        </div>
        <Button
          type="button"
          variant="subtle"
          className="px-3 py-2 text-xs"
          disabled={isCompressing}
          onClick={onClear}
        >
          {t("queue.removeAll")}
        </Button>
      </div>

      <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-panel">
        {items.map((item) => {
          const format = (item.file.type.split("/")[1] || "image")
            .replace("jpeg", "jpg")
            .toUpperCase();
          return (
            <li key={item.id} className="flex items-center gap-3 px-3 py-3 sm:gap-4 sm:px-4">
              <img
                src={item.preview}
                alt=""
                className="h-12 w-12 shrink-0 rounded-lg border border-line bg-raised object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">{item.file.name}</p>
                <p className="mt-1 font-mono text-xs tabular-nums text-muted">
                  {format} → {format} · {formatSize(item.file.size)}
                  {item.result && ` → ${formatSize(item.result.compressedSize)}`}
                  {item.result && ` · ${item.result.width}×${item.result.height}`}
                </p>
                {item.result && (
                  <p className={`mt-1 font-mono text-xs font-semibold tabular-nums ${item.result.reduced ? "text-success" : "text-muted"}`}>
                    {getSavings(item, t)}
                  </p>
                )}
                {item.error && <p className="mt-1 text-xs font-medium text-danger">{item.error}</p>}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {item.error ? null : item.blob ? (
                  <Button
                    type="button"
                    variant="subtle"
                    className="px-3 py-2 text-xs text-accent"
                    onClick={() => onDownload(item)}
                    aria-label={t("queue.downloadFile", { name: item.outputName })}
                  >
                    {t("queue.download")}
                  </Button>
                ) : isCompressing ? (
                  <Spinner className="text-accent" />
                ) : (
                  <span className="rounded-md border border-line bg-raised px-2.5 py-1 font-mono text-[11px] font-medium text-muted">
                    {t("queue.pending")}
                  </span>
                )}
                <button
                  type="button"
                  disabled={isCompressing}
                  onClick={() => onRemove(item.id)}
                  aria-label={t("queue.removeFile", { name: item.file.name })}
                  className="grid h-8 w-8 place-items-center rounded-lg text-muted transition-colors hover:bg-danger/10 hover:text-danger disabled:opacity-40"
                >
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                    <path
                      d="m6 6 8 8m0-8-8 8"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-muted">
          {t("queue.compressionNote")}
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            type="button"
            variant="dark"
            disabled={!readyCount || isCompressing}
            onClick={onDownloadZip}
          >
            {t("queue.downloadAll")}
          </Button>
          <Button
            type="button"
            disabled={!items.length || isCompressing}
            onClick={onCompress}
          >
            {isCompressing ? (
              <>
                <Spinner /> {t("queue.compressing")}
              </>
            ) : (
              <>
                {t("queue.compressButton")}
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
