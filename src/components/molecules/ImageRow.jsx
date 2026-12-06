import { useState } from "react";
import { FORMATS } from "../../constants/formats.js";
import Button from "../atoms/Button.jsx";
import Spinner from "../atoms/Spinner.jsx";
import { useTranslation } from "../../i18n/LanguageContext.jsx";

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageRow({ item, format, converting, onDownload, onRemove }) {
  const [dimensions, setDimensions] = useState(null);
  const { t } = useTranslation();
  const outputInfo = FORMATS[format];
  const sourceFormat = (item.file.type.split("/")[1] || "image")
    .replace("jpeg", "jpg")
    .toUpperCase();
  return (
    <li className="flex items-center gap-3 px-3 py-3 sm:gap-4 sm:px-4">
      <img
        src={item.preview}
        alt=""
        onLoad={(event) => {
          const { naturalWidth, naturalHeight } = event.currentTarget;
          setDimensions(`${naturalWidth}×${naturalHeight}`);
        }}
        className="h-12 w-12 shrink-0 rounded-lg border border-line bg-raised object-cover"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{item.file.name}</p>
        <p className="mt-1 font-mono text-xs tabular-nums text-muted">
          {sourceFormat} → {outputInfo.label} · {formatSize(item.file.size)}
          {item.blob && ` → ${formatSize(item.blob.size)}`}
          {dimensions && ` · ${dimensions}`}
        </p>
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
        ) : converting ? (
          <Spinner className="text-accent" />
        ) : (
          <span className="rounded-md border border-line bg-raised px-2.5 py-1 font-mono text-[11px] font-medium text-muted">
            {t("queue.pending")}
          </span>
        )}
        <button
          type="button"
          disabled={converting}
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
}
