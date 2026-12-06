import React from "react";
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";

hydrateRoot(
  document.getElementById("root"),
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider initialLanguage={window.__PICTOFLOW_LANGUAGE__ || "es"}>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
