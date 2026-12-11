import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const distDir = path.resolve("dist");
const serverEntryPath = path.join(distDir, "server", "entry-server.js");
const indexPath = path.join(distDir, "index.html");
const notFoundPath = path.join(distDir, "404.html");

const { render } = await import(pathToFileURL(serverEntryPath).href);
const template = fs.readFileSync(indexPath, "utf-8");

const homeHtml = render(false);
const prerenderedIndex = template.replace(
  '<div id="root"></div>',
  `<div id="root">${homeHtml}</div>`,
);
fs.writeFileSync(indexPath, prerenderedIndex, "utf-8");

const notFoundHtml = render(true);
const prerendered404 = template
  .replace(
    /<title>.*?<\/title>/,
    "<title>404 – Page Not Found | Deepak</title>",
  )
  .replace('<div id="root"></div>', `<div id="root">${notFoundHtml}</div>`);
fs.writeFileSync(notFoundPath, prerendered404, "utf-8");

fs.rmSync(path.join(distDir, "server"), { recursive: true, force: true });
console.log("Prerendered dist/index.html and dist/404.html");
