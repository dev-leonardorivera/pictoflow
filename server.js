import { createServer } from "node:http";
import { access, readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { getRouteInfo, getRobotsTxt, getSeoHead, getSitemapXml } from "./src/seo.js";

const root = process.cwd();
const clientDirectory = resolve(root, "dist/client");
const templatePath = resolve(root, "dist/client-template.html");
const serverEntry = resolve(root, "dist/server/entry-server.js");
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8",
};

try {
  await Promise.all([access(templatePath), access(serverEntry)]);
} catch {
  console.error("Production build not found. Run `npm run build` first.");
  process.exit(1);
}

const template = await readFile(templatePath, "utf8");
const { render } = await import(pathToFileURL(serverEntry).href);

function getOrigin(request) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, "");
  const protocol =
    request.headers["x-forwarded-proto"]?.split(",")[0] ||
    (request.socket.encrypted ? "https" : "http");
  return `${protocol}://${request.headers.host || "localhost"}`;
}

async function serveStatic(pathname, response) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    return false;
  }
  const filePath = resolve(clientDirectory, `.${decodedPath}`);
  if (!filePath.startsWith(`${clientDirectory}${sep}`)) return false;

  try {
    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) return false;
    const body = await readFile(filePath);
    response.statusCode = 200;
    response.setHeader("Content-Type", contentTypes[extname(filePath)] || "application/octet-stream");
    response.setHeader(
      "Cache-Control",
      decodedPath.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "public, max-age=3600",
    );
    response.end(body);
    return true;
  } catch {
    return false;
  }
}

function renderDocument(pathname, search, origin) {
  const route = getRouteInfo(pathname);
  const seo = getSeoHead({ pathname, origin });
  const appHtml = render(`${pathname}${search}`, route.language);
  const html = template
    .replace(/<meta[^>]*name=["']ssr-head-slot["'][^>]*>/i, seo.html)
    .replace("__SSR_TITLE__", seo.title)
    .replace("__SSR_DESCRIPTION__", seo.description)
    .replace("__SSR_ROBOTS__", seo.robots)
    .replace("__SSR_LANGUAGE__", route.language)
    .replace("__SSR_OUTLET__", appHtml)
    .replace(/<html\b[^>]*>/i, `<html lang="${route.language}">`);
  return { html, status: seo.status };
}

const server = createServer(async (request, response) => {
  const requestUrl = new URL(request.url || "/", "http://localhost");
  const origin = getOrigin(request);

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method Not Allowed");
    return;
  }

  if (requestUrl.pathname === "/robots.txt") {
    response.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    });
    response.end(getRobotsTxt(origin));
    return;
  }

  if (requestUrl.pathname === "/sitemap.xml") {
    response.writeHead(200, {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    });
    response.end(getSitemapXml(origin));
    return;
  }

  if (requestUrl.pathname !== "/" && (await serveStatic(requestUrl.pathname, response))) return;

  try {
    const { html, status } = renderDocument(requestUrl.pathname, requestUrl.search, origin);
    response.writeHead(status, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(request.method === "HEAD" ? undefined : html);
  } catch (error) {
    console.error(error);
    response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Internal Server Error");
  }
});

const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "0.0.0.0";
server.listen(port, host, () => {
  console.log(`PictoFlow SSR listening on http://${host}:${port}`);
});
