import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import ConverterPage from "./pages/ConverterPage.jsx";
import LegalPage from "./pages/LegalPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { useTranslation } from "./i18n/LanguageContext.jsx";

export default function App() {
  const { language } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    const titles = {
      "/": language === "en" ? "PictoFlow — Image tools" : "PictoFlow — Herramientas de imagen",
      "/terminos": language === "en" ? "Terms of use — PictoFlow" : "Términos de uso — PictoFlow",
      "/aviso-legal": language === "en" ? "Terms of use — PictoFlow" : "Términos de uso — PictoFlow",
      "/privacidad": language === "en" ? "Privacy policy — PictoFlow" : "Privacidad — PictoFlow",
      "/cookies": language === "en" ? "Cookie policy — PictoFlow" : "Cookies — PictoFlow",
    };
    document.title =
      titles[location.pathname] ||
      (language === "en" ? "Page not found — PictoFlow" : "Página no encontrada — PictoFlow");
  }, [language, location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<ConverterPage />} />
      <Route path="/terminos" element={<LegalPage type="terms" />} />
      <Route path="/aviso-legal" element={<Navigate to="/terminos" replace />} />
      <Route path="/privacidad" element={<LegalPage type="privacy" />} />
      <Route path="/cookies" element={<LegalPage type="cookies" />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
