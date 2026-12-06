const routes = {
  es: {
    home: "/",
    compress: "/comprimir",
    terms: "/terminos",
    privacy: "/privacidad",
    cookies: "/cookies",
  },
  en: {
    home: "/en",
    compress: "/en/compress",
    terms: "/en/terms",
    privacy: "/en/privacy",
    cookies: "/en/cookies",
  },
};

const pageCopy = {
  es: {
    home: {
      title: "PictoFlow — Convertir y comprimir imágenes gratis",
      description:
        "Convierte imágenes a PNG, JPG y WEBP y comprímelas en tu navegador. Procesamiento local, sin subir tus fotos.",
    },
    compress: {
      title: "Comprimir imágenes online gratis — PictoFlow",
      description:
        "Reduce el peso de imágenes PNG, JPG y WEBP sin cambiar sus dimensiones. Compresión local y descarga por lotes en ZIP.",
    },
    terms: {
      title: "Términos de uso — PictoFlow",
      description: "Condiciones de uso de las herramientas gratuitas de imagen de PictoFlow.",
    },
    privacy: {
      title: "Política de privacidad — PictoFlow",
      description: "Cómo PictoFlow procesa imágenes localmente y qué datos técnicos podría tratar el alojamiento.",
    },
    cookies: {
      title: "Política de cookies — PictoFlow",
      description: "Información sobre cookies y almacenamiento local en PictoFlow.",
    },
    notFound: {
      title: "Página no encontrada — PictoFlow",
      description: "La página que buscas no existe o se ha movido.",
    },
  },
  en: {
    home: {
      title: "PictoFlow — Free Image Converter and Compressor",
      description:
        "Convert images to PNG, JPG, and WEBP and compress them in your browser. Local processing, no image uploads.",
    },
    compress: {
      title: "Free Online Image Compressor — PictoFlow",
      description:
        "Reduce PNG, JPG, and WEBP image sizes without changing dimensions. Compress locally and download batches as a ZIP.",
    },
    terms: {
      title: "Terms of Use — PictoFlow",
      description: "Terms for using PictoFlow's free image tools.",
    },
    privacy: {
      title: "Privacy Policy — PictoFlow",
      description: "How PictoFlow processes images locally and what technical data hosting may handle.",
    },
    cookies: {
      title: "Cookie Policy — PictoFlow",
      description: "Information about cookies and local storage on PictoFlow.",
    },
    notFound: {
      title: "Page Not Found — PictoFlow",
      description: "The page you are looking for does not exist or has moved.",
    },
  },
};

function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}

export function getRouteInfo(pathname) {
  const path = normalizePath(pathname);
  if (path === "/aviso-legal") return { language: "es", page: "terms", path: routes.es.terms };

  const englishRoute = Object.entries(routes.en).find(([, route]) => route === path);
  if (englishRoute) {
    return { language: "en", page: englishRoute[0], path };
  }
  if (path === "/en" || path.startsWith("/en/")) {
    return { language: "en", page: "notFound", path };
  }

  const spanishRoute = Object.entries(routes.es).find(([, route]) => route === path);
  if (spanishRoute) {
    return { language: "es", page: spanishRoute[0], path };
  }
  return { language: "es", page: "notFound", path };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeJsonForHtml(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

export function getSeoHead({ pathname, origin }) {
  const route = getRouteInfo(pathname);
  const copy = pageCopy[route.language][route.page];
  const canonicalPath = route.page === "notFound" ? null : routes[route.language][route.page];
  const canonical = canonicalPath ? new URL(canonicalPath, origin).href : null;
  const alternates =
    route.page === "notFound"
      ? ""
      : Object.entries(routes)
          .map(
            ([language, localizedRoutes]) =>
              `<link rel="alternate" hreflang="${language === "es" ? "es-ES" : "en"}" href="${escapeHtml(new URL(localizedRoutes[route.page], origin).href)}">`,
          )
          .join("\n") +
        `<link rel="alternate" hreflang="x-default" href="${escapeHtml(new URL(routes.es[route.page], origin).href)}">`;
  const structuredData =
    route.page === "home"
      ? `<script type="application/ld+json">${escapeJsonForHtml({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "PictoFlow",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript and a modern web browser",
          isAccessibleForFree: true,
          description: copy.description,
          url: canonical,
          offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        })}</script>`
      : "";

  return {
    language: route.language,
    status: route.page === "notFound" ? 404 : 200,
    title: escapeHtml(copy.title),
    description: escapeHtml(copy.description),
    robots: route.page === "notFound" ? "noindex,follow" : "index,follow",
    html: [
      canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}">` : "",
      alternates,
      `<meta property="og:type" content="website">`,
      `<meta property="og:site_name" content="PictoFlow">`,
      `<meta property="og:title" content="${escapeHtml(copy.title)}">`,
      `<meta property="og:description" content="${escapeHtml(copy.description)}">`,
      canonical ? `<meta property="og:url" content="${escapeHtml(canonical)}">` : "",
      `<meta property="og:locale" content="${route.language === "es" ? "es_ES" : "en_US"}">`,
      `<meta name="twitter:card" content="summary">`,
      `<meta name="twitter:title" content="${escapeHtml(copy.title)}">`,
      `<meta name="twitter:description" content="${escapeHtml(copy.description)}">`,
      structuredData,
    ]
      .filter(Boolean)
      .join("\n"),
  };
}

export function getSitemapXml(origin) {
  const urls = Object.values(routes).flatMap((localizedRoutes) => Object.values(localizedRoutes));
  const entries = urls
    .map((path) => `<url><loc>${escapeHtml(new URL(path, origin).href)}</loc></url>`)
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`;
}

export function getRobotsTxt(origin) {
  return `User-agent: *\nAllow: /\nSitemap: ${new URL("/sitemap.xml", origin).href}\n`;
}
