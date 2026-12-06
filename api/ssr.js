import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { getRouteInfo, getRobotsTxt, getSeoHead, getSitemapXml } from "../src/seo.js";
import { render } from "../dist/server/entry-server.js";

const root = process.cwd();
const clientDirectory = resolve(root, "dist/client");
const templatePath = resolve(root, "dist/client-template.html");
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

function getOrigin(request) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, "");
  const protocol = request.headers["x-forwarded-proto"]?.split(",")[0] || "https";
  const host = request.headers.host || "localhost";
  return `${protocol}://${host}`;
}

function requestedPath(request, origin) {
  const rewrittenPath = request.query?.path;
  if (typeof rewrittenPath === "string" && rewrittenPath.startsWith("/")) return rewrittenPath;
  return new URL(request.url || "/", origin).pathname;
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
    response.statusCode = 200;
    response.setHeader("Content-Type", contentTypes[extname(filePath)] || "application/octet-stream");
    response.setHeader(
      "Cache-Control",
      decodedPath.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "public, max-age=3600",
    );
    response.end(await readFile(filePath));
    return true;
  } catch {
    return false;
  }
}

export default async function handler(request, response) {
  const origin = getOrigin(request);
  const pathname = requestedPath(request, origin);

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method Not Allowed");
    return;
  }

  if (pathname === "/robots.txt") {
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    response.end(getRobotsTxt(origin));
    return;
  }
  if (pathname === "/sitemap.xml") {
    response.writeHead(200, { "Content-Type": "application/xml; charset=utf-8" });
    response.end(getSitemapXml(origin));
    return;
  }
  if (pathname !== "/" && (await serveStatic(pathname, response))) return;

  try {
    const [template, route] = await Promise.all([
      readFile(templatePath, "utf8"),
      Promise.resolve(getRouteInfo(pathname)),
    ]);
    const seo = getSeoHead({ pathname, origin });
    const pageHtml = render(pathname, route.language);
    const html = template
      .replace(/<meta[^>]*name=["']ssr-head-slot["'][^>]*>/i, seo.html)
      .replace("__SSR_TITLE__", seo.title)
      .replace("__SSR_DESCRIPTION__", seo.description)
      .replace("__SSR_ROBOTS__", seo.robots)
      .replace("__SSR_LANGUAGE__", route.language)
      .replace("__SSR_OUTLET__", pageHtml)
      .replace(/<html\b[^>]*>/i, `<html lang="${route.language}">`);

    response.statusCode = seo.status;
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.setHeader("Cache-Control", "no-cache");
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.end(request.method === "HEAD" ? undefined : html);
  } catch (error) {
    console.error(error);
    response.statusCode = 500;
    response.setHeader("Content-Type", "text/plain; charset=utf-8");
    response.end("Internal Server Error");
  }
}

export const config = {
  runtime: "nodejs",
  maxDuration: 30,
};
