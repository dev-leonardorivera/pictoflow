import { useRef, useState } from "react";
import { useTranslation } from "../../i18n/LanguageContext.jsx";

export default function Dropzone({
  onFiles,
  disabled = false,
  inputId = "image-picker",
  accept = "image/*",
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const { t } = useTranslation();

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    onFiles(event.dataTransfer.files);
  }

  return (
    <>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        multiple
        className="hidden"
        disabled={disabled}
        onChange={(event) => {
          onFiles(event.target.files);
          event.target.value = "";
        }}
      />
      <div
        role="button"
        tabIndex={0}
        aria-label={t("dropzone.selectOrDrop")}
        aria-disabled={disabled}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(event) => {
          if (disabled) return;
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(event) => {
          event.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          if (!disabled) handleDrop(event);
        }}
        className={`group rounded-xl border border-dashed px-5 py-10 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:py-12 ${
          disabled
            ? "cursor-not-allowed border-line bg-raised opacity-55"
            : "cursor-pointer border-line bg-panel hover:border-accent/70 hover:bg-raised"
        } ${
          isDragging
            ? "drop-active border-accent"
            : ""
        }`}
      >
        <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl border border-line bg-raised text-accent">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-7 w-7">
            <path
              d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14.5v4A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-4"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="font-semibold">{t("dropzone.prompt")}</p>
        <p className="mt-1 text-sm text-muted">
          {t("dropzone.or")} <span className="font-semibold text-accent">{t("dropzone.choose")}</span>
        </p>
        <p className="mt-3 text-xs text-muted">{t("dropzone.multiple")}</p>
      </div>
    </>
  );
}
