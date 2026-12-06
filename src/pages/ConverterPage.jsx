import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ConverterPanel from "../components/organisms/ConverterPanel.jsx";
import CompressionPanel from "../components/organisms/CompressionPanel.jsx";
import SiteLayout from "../components/templates/SiteLayout.jsx";
import ToolTabs from "../components/molecules/ToolTabs.jsx";
import { useImageConverter } from "../hooks/useImageConverter.js";
import { useImageCompressor } from "../hooks/useImageCompressor.js";
import { useTranslation } from "../i18n/LanguageContext.jsx";

export default function ConverterPage({ initialTab = "convert" }) {
  const converter = useImageConverter();
  const compressor = useImageCompressor();
  const [toast, setToast] = useState("");
  const [activeTab, setActiveTab] = useState(initialTab);
  const toastTimer = useRef(null);
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const pathIsCompression =
      location.pathname === "/comprimir" || location.pathname === "/en/compress";
    setActiveTab(pathIsCompression ? "compress" : "convert");
  }, [location.pathname]);

  function changeTool(tab) {
    setActiveTab(tab);
    const english = location.pathname === "/en" || location.pathname.startsWith("/en/");
    navigate(tab === "compress" ? (english ? "/en/compress" : "/comprimir") : english ? "/en" : "/");
  }

  function notify(message) {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3200);
  }

  return (
    <SiteLayout>
      <section className="mb-7">
        <p className="mb-3 inline-flex items-center gap-2 rounded-md border border-line bg-panel px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {t("home.badge")}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t(activeTab === "convert" ? "home.convertTitle" : "home.compressTitle")} {t("home.titleEnding")}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
          {t(activeTab === "convert" ? "home.convertDescription" : "home.compressDescription")}
        </p>
      </section>

      <ToolTabs activeTab={activeTab} onChange={changeTool} />
      {activeTab === "convert" ? (
        <ConverterPanel converter={converter} onFiles={converter.addFiles} onNotify={notify} />
      ) : (
        <CompressionPanel compressor={compressor} onNotify={notify} />
      )}

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-lg border border-line bg-raised px-4 py-3 text-sm font-medium text-foreground transition-opacity ${
          toast ? "opacity-100" : "opacity-0"
        }`}
      >
        {toast}
      </div>
    </SiteLayout>
  );
}
