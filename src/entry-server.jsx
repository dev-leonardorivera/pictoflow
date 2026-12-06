import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";

export function render(url, language) {
  return renderToString(
    <StaticRouter location={url}>
      <LanguageProvider initialLanguage={language}>
        <App />
      </LanguageProvider>
    </StaticRouter>,
  );
}
