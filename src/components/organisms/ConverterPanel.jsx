import Button from "../atoms/Button.jsx";
import Dropzone from "../molecules/Dropzone.jsx";
import FormatSelector from "../molecules/FormatSelector.jsx";
import ImageQueue from "./ImageQueue.jsx";
import { useTranslation } from "../../i18n/LanguageContext.jsx";

export default function ConverterPanel({
  converter,
  onFiles,
  onNotify,
}) {
  const { t } = useTranslation();
  const { items, format, isConverting } = converter;

  function handleAddFiles(files) {
    const { addedCount, rejectedCount } = onFiles(files);
    if (rejectedCount) onNotify(t("toast.rejectedImages"));
    else if (!addedCount && files.length) onNotify(t("toast.duplicateImages"));
  }

  return (
    <section
      id="panel-convert"
      role="tabpanel"
      aria-labelledby="tab-convert"
      className="overflow-hidden rounded-xl border border-line bg-panel"
    >
      <div className="grid gap-5 border-b border-line p-5 sm:grid-cols-[1fr_auto] sm:items-end sm:p-6">
        <FormatSelector
          value={format}
          disabled={isConverting}
          onChange={converter.changeFormat}
        />
        {items.length > 0 && (
          <Button
            type="button"
            variant="outline"
            className="hidden sm:inline-flex"
            disabled={isConverting}
            onClick={() => document.getElementById("image-picker")?.click()}
          >
            <span className="text-lg leading-none">+</span> {t("button.addImages")}
          </Button>
        )}
      </div>
      <div className="p-5 sm:p-6">
        <Dropzone onFiles={handleAddFiles} disabled={isConverting} />
        {items.length > 0 && (
          <ImageQueue
            items={items}
            format={format}
            isConverting={isConverting}
            onRemove={converter.removeItem}
            onClear={converter.clearItems}
            onConvert={async () => {
              const result = await converter.convertAll();
              onNotify(
                result.converted
                  ? t(result.converted === 1 ? "toast.convertedOne" : "toast.convertedMany", { count: result.converted })
                  : t("toast.nothingConverted"),
              );
            }}
            onDownload={converter.downloadOne}
            onDownloadZip={async () => {
              try {
                await converter.downloadZip();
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
