import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import ConverterPage from "./pages/ConverterPage.jsx";
import LegalPage from "./pages/LegalPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { useTranslation } from "./i18n/LanguageContext.jsx";

export default function App() {
  const { language, setLanguage } = useTranslation();
  const location = useLocation();
  const routeLanguage =
    location.pathname === "/en" || location.pathname.startsWith("/en/") ? "en" : "es";

  useEffect(() => {
    if (language !== routeLanguage) setLanguage(routeLanguage);
  }, [language, routeLanguage, setLanguage]);

  useEffect(() => {
    const titles = {
      "/": language === "en" ? "PictoFlow — Image tools" : "PictoFlow — Herramientas de imagen",
      "/en": "PictoFlow — Image tools",
      "/comprimir": language === "en" ? "Free image compressor — PictoFlow" : "Comprimir imágenes — PictoFlow",
      "/en/compress": "Free image compressor — PictoFlow",
      "/terminos": language === "en" ? "Terms of use — PictoFlow" : "Términos de uso — PictoFlow",
      "/en/terms": "Terms of use — PictoFlow",
      "/aviso-legal": language === "en" ? "Terms of use — PictoFlow" : "Términos de uso — PictoFlow",
      "/privacidad": language === "en" ? "Privacy policy — PictoFlow" : "Privacidad — PictoFlow",
      "/en/privacy": "Privacy policy — PictoFlow",
      "/cookies": language === "en" ? "Cookie policy — PictoFlow" : "Cookies — PictoFlow",
      "/en/cookies": "Cookie policy — PictoFlow",
    };
    document.title =
      titles[location.pathname] ||
      (language === "en" ? "Page not found — PictoFlow" : "Página no encontrada — PictoFlow");
  }, [language, location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<ConverterPage />} />
      <Route path="/en" element={<ConverterPage />} />
      <Route path="/comprimir" element={<ConverterPage initialTab="compress" />} />
      <Route path="/en/compress" element={<ConverterPage initialTab="compress" />} />
      <Route path="/terminos" element={<LegalPage type="terms" />} />
      <Route path="/aviso-legal" element={<LegalPage type="terms" />} />
      <Route path="/en/terms" element={<LegalPage type="terms" />} />
      <Route path="/privacidad" element={<LegalPage type="privacy" />} />
      <Route path="/en/privacy" element={<LegalPage type="privacy" />} />
      <Route path="/cookies" element={<LegalPage type="cookies" />} />
      <Route path="/en/cookies" element={<LegalPage type="cookies" />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
