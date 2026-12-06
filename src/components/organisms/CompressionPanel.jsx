import Button from "../atoms/Button.jsx";
import Dropzone from "../molecules/Dropzone.jsx";
import CompressionQueue from "./CompressionQueue.jsx";
import { useTranslation } from "../../i18n/LanguageContext.jsx";

export default function CompressionPanel({ compressor, onNotify }) {
  const { t } = useTranslation();
  const { items, isCompressing } = compressor;

  function handleAddFiles(files) {
    const { addedCount, rejectedCount } = compressor.addFiles(files);
    if (rejectedCount) {
      onNotify(t("toast.unsupportedCompression"));
    } else if (!addedCount && files.length) {
      onNotify(t("toast.duplicateImages"));
    }
  }

  return (
    <section
      id="panel-compress"
      role="tabpanel"
      aria-labelledby="tab-compress"
      className="overflow-hidden rounded-xl border border-line bg-panel"
    >
      <div className="border-b border-line p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">{t("compression.heading")}</h2>
            <p className="mt-1 text-sm text-muted">
              {t("compression.description")}
            </p>
            <p className="mt-2 max-w-3xl text-xs leading-5 text-muted">
              {t("compression.qualityNote")}
            </p>
            <p className="mt-3 inline-flex rounded-md border border-line bg-raised px-2.5 py-1.5 font-mono text-[11px] font-medium tabular-nums text-accent">
              {t("compression.qualitySummary")}
            </p>
          </div>
          {items.length > 0 && (
            <Button
              type="button"
              variant="outline"
              className="hidden shrink-0 sm:inline-flex"
              disabled={isCompressing}
              onClick={() => document.getElementById("compression-picker")?.click()}
            >
              <span className="text-lg leading-none">+</span> {t("button.addImages")}
            </Button>
          )}
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <Dropzone
          inputId="compression-picker"
          accept="image/png,image/jpeg,image/webp"
          onFiles={handleAddFiles}
          disabled={isCompressing}
        />
        {items.length > 0 && (
          <CompressionQueue
            items={items}
            isCompressing={isCompressing}
            onRemove={compressor.removeItem}
            onClear={compressor.clearItems}
            onCompress={async () => {
              const result = await compressor.compressAll();
              if (!result.compressed && !result.failed) {
                onNotify(t("toast.compressionUnchanged"));
              } else {
                onNotify(
                  t("toast.compressed", {
                    count: result.compressed,
                    suffix: result.compressed === 1 ? "" : "s",
                    errors: result.failed ? ` · ${t("queue.withErrors", { count: result.failed })}` : "",
                  }),
                );
              }
            }}
            onDownload={compressor.downloadOne}
            onDownloadZip={async () => {
              try {
                await compressor.downloadZip();
                onNotify(t("toast.zipReady"));
              } catch {
                onNotify(t("toast.zipError"));
              }
            }}
          />
        )}
      </div>
    </section>
  );
}
