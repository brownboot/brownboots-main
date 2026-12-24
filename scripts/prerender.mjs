import { mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const distDir = path.resolve("dist");
const ssrDir = path.resolve(".ssr");
const template = readFileSync(path.join(distDir, "index.html"), "utf8");

const PUBLIC_ROUTES = [
  "/",
  "/services",
  "/services/kitchen-remodeling",
  "/services/bathroom-remodeling",
  "/services/basement-remodeling",
  "/services/trim-carpentry",
  "/services/water-damage-restoration",
  "/services/tile-installation",
  "/services/flooring-installation",
  "/services/handyman-services",
  "/services/drywall-repair",
  "/locations",
  "/locations/manor",
  "/locations/irwin",
  "/locations/greensburg",
  "/locations/murrysville",
  "/locations/export",
  "/locations/jeannette",
  "/locations/north-huntingdon",
  "/gallery",
  "/process",
  "/about",
  "/partnerships",
  "/referrals",
  "/contact",
  "/quote",
];

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

function applyHtml(appHtml, headTags) {
  let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  html = html.replace(/<title>[\s\S]*?<\/title>\s*/i, "");
  html = html.replace(/<meta name="description"[^>]*>\s*/gi, "");
  html = html.replace(/<link rel="canonical"[^>]*>\s*/gi, "");
  html = html.replace(/<meta property="og:[^"]+"[^>]*>\s*/gi, "");
  html = html.replace(/<meta name="twitter:[^"]+"[^>]*>\s*/gi, "");
  html = html.replace(
    "</head>",
    `    ${headTags}\n    <style id="prerender-visible">@media (scripting: none){#root [style*="opacity"]{opacity:1!important;transform:none!important}}</style>\n  </head>`,
  );
  return html;
}

function outputPathFor(route) {
  if (route === "/") {
    return path.join(distDir, "index.html");
  }
  return path.join(distDir, route.replace(/^\//, ""), "index.html");
}

for (const route of PUBLIC_ROUTES) {
  const { html, head } = await render(route);
  const page = applyHtml(html, head);
  const outFile = outputPathFor(route);
  mkdirSync(path.dirname(outFile), { recursive: true });
  writeFileSync(outFile, page);
  const mainHtml = page.split("<main>")[1]?.split("</main>")[0] ?? "";
  if (!mainHtml.includes("<h1") && !mainHtml.includes("<h2")) {
    throw new Error(`Prerendered ${route} is missing visible heading content in <main>`);
  }
  if (page.includes('id="S:0"') || page.includes("hidden id=\"S:0\"")) {
    throw new Error(`Prerendered ${route} still hides content behind a streaming placeholder`);
  }
  if (!page.includes('rel="canonical"') || !page.includes("https://www.brownbootrr.com")) {
    throw new Error(`Prerendered ${route} is missing a www canonical`);
  }
  console.log(`prerendered ${route} -> ${path.relative(distDir, outFile)} (${page.length} bytes)`);
}

const notFound = await render("/this-route-does-not-exist");
writeFileSync(path.join(distDir, "404.html"), applyHtml(notFound.html, notFound.head));
console.log("prerendered 404.html");

rmSync(ssrDir, { recursive: true, force: true });
