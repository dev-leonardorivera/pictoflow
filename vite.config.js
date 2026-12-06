import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { getRouteInfo, getSeoHead, getRobotsTxt, getSitemapXml } from "./src/seo.js";

function getOrigin(request) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, "");
  const protocol = request.headers["x-forwarded-proto"]?.split(",")[0] || "http";
  const host = request.headers.host || "localhost";
  return `${protocol}://${host}`;
}

function ssrDevMiddleware() {
  return {
    name: "pictoflow-ssr-dev",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (request.method !== "GET") return next();

        const requestUrl = new URL(request.url || "/", "http://localhost");
        const origin = getOrigin(request);
        if (requestUrl.pathname === "/robots.txt") {
          response.setHeader("Content-Type", "text/plain; charset=utf-8");
          response.end(getRobotsTxt(origin));
          return;
        }
        if (requestUrl.pathname === "/sitemap.xml") {
          response.setHeader("Content-Type", "application/xml; charset=utf-8");
          response.end(getSitemapXml(origin));
          return;
        }
        if (
          requestUrl.pathname.startsWith("/@") ||
          requestUrl.pathname.startsWith("/src/") ||
          requestUrl.pathname.startsWith("/node_modules/") ||
          requestUrl.pathname.startsWith("/favicon.svg") ||
          /\.[a-z0-9]+$/i.test(requestUrl.pathname)
        ) {
          return next();
        }

        try {
          const route = getRouteInfo(requestUrl.pathname);
          const template = await readFile(resolve(process.cwd(), "index.html"), "utf8");
          const transformedTemplate = await server.transformIndexHtml(request.url || "/", template);
          const { render } = await server.ssrLoadModule("/src/entry-server.jsx");
          const appHtml = render(request.url || "/", route.language);
          const seo = getSeoHead({ pathname: requestUrl.pathname, origin });
          const html = transformedTemplate
            .replace(/<meta[^>]+name=["']ssr-head-slot["'][^>]*>/i, seo.html)
            .replace("__SSR_TITLE__", seo.title)
            .replace("__SSR_DESCRIPTION__", seo.description)
            .replace("__SSR_ROBOTS__", seo.robots)
            .replace("__SSR_LANGUAGE__", route.language)
            .replace("__SSR_OUTLET__", appHtml)
            .replace(/<html\b[^>]*>/i, `<html lang="${route.language}">`);

          response.statusCode = seo.status;
          response.setHeader("Content-Type", "text/html; charset=utf-8");
          response.end(html);
        } catch (error) {
          server.ssrFixStacktrace(error);
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), ssrDevMiddleware()],
  ssr: {
    resolve: {
      externalConditions: ["node", "module-sync"],
    },
  },
  build: {
    outDir: "dist/client",
  },
});
